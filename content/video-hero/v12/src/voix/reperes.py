# Repères du film à partir de la voix : début et fin de chacun des 27 temps du film, et chaque mot avec son heure.
# Script v5 (02/12, 17 h 30 : 4 « Ce qu'on ne te dit pas, c'est qu' », 6 « Pourtant, quasiment toutes… ») ; avant, script v4 (16 h 43) : 1 « Si tu es là… », 2 « Et pour toi, la suite, », 3 « c'est de trouver un bon développeur. », 4 « Pourtant, »,
# 8 « Le problème, ce n'est pas le code. Et souvent, ce n'est même pas l'idée. » ; le reste comme avant (ancienne liste : reperes-v13.py).
# usage : python3 reperes.py voix.wav voix.json sortie.json
import sys, json, re, warnings
import numpy as np, scipy.io.wavfile as wf
warnings.simplefilter('ignore')
DEBUTS = [['si', 'tu'], ['et', 'pour', 'toi'], ['c', 'est', 'de', 'trouver'], ['ce', 'qu', 'on'],
          ['une', 'application', 'sur'], ['pourtant'], ['aucun', 'bug'], ['le', 'problème'], ['c', 'est', 'que'], ['et', 'un', 'utilisateur'],
          ['un', 'développeur', 'tu'], ['c', 'est', 'son'], ['mais', 'des'], ['c', 'est', 'un', 'autre'], ['c', 'est', 'celui'],
          ['il', 'a', 'créé'], ['l', 'une', 'd'], ['et', 'rapporte'],
          ['et', 'si', 'ton'], ['tu', 'as', 'sûrement'], ['il', 'ne', 'te'],
          ['tu', 'veux'], ['il', 't', 'offre'], ['tu', 'lui', 'expliques'], ['et', 'tu', 'repars'], ['il', 'ne', 'prend'], ['réserve', 'ton']]
def norm(s): return re.sub(r"[^a-zàâçéèêëîïôöùûü0-9]", "", s.lower())

sr, x = wf.read(sys.argv[1]); x = x.astype(np.float64) / 32768
if x.ndim > 1: x = x[:, 0]
H = int(sr * 0.005); n = len(x) // H
db = 10 * np.log10((x[:n * H].reshape(n, H) ** 2).mean(axis=1) + 1e-12)
sil = db < -42
def muet(t): i = int(t / 0.005); return i >= n or sil[i]
def avance(t, lim):   # premier instant sonore à partir de t
    while t < lim and muet(t): t += 0.005
    return t
def recule(t, lim):   # dernier instant sonore avant t
    while t > lim and muet(t - 0.005): t -= 0.005
    return t

w = [dict(t, n=norm(t['w'])) for t in json.load(open(sys.argv[2]))]
w = [t for t in w if t['n']]
# début réel de chaque mot : jamais dans un silence
# et si un vrai silence (>= 0,10 s) est pris dans le mot, le mot commence après ce silence (la reconnaissance colle souvent le mot à la fin du précédent)
def silence_interne(a, b):
    i, j = int(a / 0.005), min(n, int(b / 0.005)); fin = None; k = i
    while k < j:
        if sil[k]:
            m = k
            while m < j and sil[m]: m += 1
            if (m - k) * 0.005 >= 0.10 and m < j: fin = m * 0.005
            k = m
        else: k += 1
    return fin
for t in w:
    t['a'] = avance(t['a'], t['b']); f = silence_interne(t['a'], t['b'])
    if f: t['a'] = f
    t['a'] = round(t['a'], 3); t['b'] = round(max(t['a'] + 0.02, recule(t['b'], t['a'])), 3)
idx = []; pos = 0
for seq in DEBUTS:
    for i in range(pos, len(w) - len(seq) + 1):
        if all(w[i + k]['n'].startswith(norm(seq[k])) for k in range(len(seq))): idx.append(i); pos = i + 1; break
    else: raise SystemExit(f'phrase introuvable : {seq}')
idx.append(len(w))
out = {'s': {}, 'e': {}, 'mots': {}}
for k in range(27):
    ws = w[idx[k]:idx[k + 1]]
    # le début d'une phrase : si un silence la précède, c'est la fin de ce silence
    a = ws[0]['a']
    out['s'][k + 1] = round(a, 3); out['e'][k + 1] = round(ws[-1]['b'], 3)
    out['mots'][k + 1] = [[t['n'], t['a'], t['b']] for t in ws]
out['fin'] = round(w[-1]['b'], 3)
json.dump(out, open(sys.argv[3], 'w'), ensure_ascii=False)
for k in range(27):
    m = out['mots'][k + 1]
    print(f"s{k + 1:<2} {out['s'][k + 1]:6.2f} -> {out['e'][k + 1]:6.2f} ({out['e'][k + 1] - out['s'][k + 1]:.2f} s) | " + ' '.join(f"{a[0]}@{a[1] - out['s'][k + 1]:.2f}" for a in m))
print('fin de la voix :', out['fin'])
