# Y a-t-il un « z » de liaison entre deux mots ? On regarde la part d'aigus (4 à 9 kHz) dans le son autour de la jonction.
# usage : python3 liaison.py prise.wav prise.json  -> pour « as|une » et « mille|euros » : part d'aigus maximale tenue 30 ms
import sys, json, re, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
def norm(s): return re.sub(r"[^a-zàâçéèêëîïôöùûü0-9]", "", s.lower())
def mesure(path, jpath):
    sr, x = wf.read(path); x = x.astype(np.float64) / 32768
    if x.ndim > 1: x = x[:, 0]
    w = [dict(t, n=norm(t['w'])) for t in json.load(open(jpath))]; w = [t for t in w if t['n']]
    f, tt, S = sg.spectrogram(x, sr, nperseg=int(sr * 0.02), noverlap=int(sr * 0.015)); 
    hf = S[(f >= 4000) & (f <= 9000)].sum(axis=0); tot = S[(f >= 80)].sum(axis=0) + 1e-14
    lvl = 10 * np.log10(tot + 1e-14); ratio = hf / tot
    out = {}
    for nom, a, b in [('as|une', 'as', 'une'), ('mille|euros', '000', 'euros'), ('dix|euros', '70', 'euros'), ('c est|un autre (liaison normale en t)', 'est', 'un')]:
        for i in range(len(w) - 1):
            if w[i]['n'] == a and w[i + 1]['n'].startswith(b):
                t0, t1 = w[i]['b'] - 0.12, w[i + 1]['a'] + 0.14
                m = (tt >= t0) & (tt <= t1) & (lvl > lvl.max() - 35)
                r = ratio[m]; k = 6   # 6 trames de 5 ms = 30 ms
                best = max((r[j:j + k].min() for j in range(max(1, len(r) - k))), default=0)
                out[nom] = (round(float(best), 3), round(w[i]['b'], 2)); break
    return out
for p in sys.argv[1:]:
    print(p.split('/')[-1], mesure(p, p.replace('.wav', '.json')))
