"""Sons du film v12 à partir du montage 8 : de vrais sons de bibliothèque (Mixkit, licence gratuite sans mention), peu nombreux.
Retour de Noé (02/12, 17 h 53) : « j'ai vraiment un problème avec le son de la vidéo ». Les sons fabriqués par calcul sont abandonnés.
Usage : python3 sons-m8.py sfx.json sortie.wav   (sfx.json : node sfx.cjs film.html sfx.json)
Chaque son est calé sur son pic d'énergie (pas sur le début du fichier), ramené au même niveau de crête, puis dosé.
"""
import sys, json, subprocess, io, os
import numpy as np, scipy.io.wavfile as wf

SFXJSON, OUT = sys.argv[1], sys.argv[2]
LIB = '/root/.claude/plugins/synced/b2ff841f-9fde-4ff3-8a2a-a876ddd0041d_9f6f197c-89d6-42a8-9f08-ac1195f3daa2/74655670-1540-4e3d-8509-c2f446898c2c/assets/audio/sfx'
SR = 48000
d = json.load(open(SFXJSON)); EV, Q, END = d['events'], d['cues'], d['end']
_cache = {}
def son(nom):
    if nom not in _cache:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{LIB}/{nom}.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, dtype=np.int16).astype(np.float64).reshape(-1, 2) / 32768
        env = np.sqrt(np.convolve((x ** 2).mean(axis=1), np.ones(480) / 480, mode='same'))
        pic = int(np.argmax(env)); seuil = env[pic] * 10 ** (-30 / 20)
        debut = int(np.argmax(env > seuil))
        x = x / (np.abs(x).max() + 1e-9)
        _cache[nom] = (x, pic, debut)
    return _cache[nom]
bus = np.zeros((int(END * SR), 2)); JOURNAL = []   # exactement la durée du film
def pose(nom, t, gain, cale='pic', dur=None, pan=0.0, vitesse=1.0):
    """t : instant visé ; cale = 'pic' (le pic du son tombe sur t) ou 'debut' ; dur : durée gardée après le calage ; vitesse : léger changement de hauteur"""
    x, pic, debut = son(nom); a0 = pic if cale == 'pic' else debut
    if vitesse != 1.0:
        idx = np.arange(0, len(x) - 1, vitesse); x = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in (0, 1)], axis=1); a0 = int(a0 / vitesse)
    lead = min(a0, int(1.2 * SR)); seg = x[a0 - lead:]
    if dur is not None: seg = seg[: lead + int(dur * SR)]
    seg = seg.copy(); n = len(seg); f_in, f_out = min(n, int(0.004 * SR)), min(n, int(0.09 * SR))
    seg[:f_in] *= np.linspace(0, 1, f_in)[:, None]; seg[-f_out:] *= np.linspace(1, 0, f_out)[:, None]
    g = 10 ** (gain / 20); l, r = g * min(1, 1 - pan), g * min(1, 1 + pan)
    i0 = int(t * SR) - lead
    if i0 < 0: seg = seg[-i0:]; i0 = 0
    seg = seg[: len(bus) - i0]
    bus[i0:i0 + len(seg), 0] += seg[:, 0] * l; bus[i0:i0 + len(seg), 1] += seg[:, 1] * r
    JOURNAL.append((round(t, 2), nom, gain))
def ev(k, cond=lambda e: True): return [e for e in EV if e['k'] == k and cond(e)]
rng = np.random.default_rng(7)

# 1. la demande qui se tape dans la barre de recherche : quelques frappes très douces
for e in ev('typing', lambda e: e['t'] < Q['s4']):
    t = e['t'] + 0.03
    while t < e['t'] + e.get('d', 1.0) - 0.05:
        pose('ui/switch-light', t, -14 + rng.uniform(-2.5, 0), 'debut', 0.12, vitesse=rng.uniform(0.92, 1.1)); t += rng.uniform(0.085, 0.14)
# 2. les quatre changements de décor : un souffle, dont le plus fort tombe quand la couleur passe au milieu de l'écran
for e in ev('wave'): pose('transition/whoosh-fast', e['t'] + 0.5, -9, 'pic', 0.9)
for e in ev('dark'): pose('transition/air-zoom-vacuum', e['t'] + 0.5, -11, 'pic', 0.8)
for e in ev('open'): pose('transition/air-woosh-deep', e['t'] + 0.45, -11, 'pic', 1.2)
for e in ev('iris'): pose('transition/air-woosh-quick', e['t'] + 0.42, -10, 'pic', 0.9)
# 3. « 1 application sur 2 » : le titre se pose, puis trois icônes s'éteignent (trois vrais interrupteurs, de plus en plus doux)
for e in ev('thock', lambda e: abs(e['t'] - Q['s5']) < 0.2): pose('impact/hit-weak', e['t'] + 0.04, -10, 'pic', 0.45)
for i, e in enumerate(ev('off')): pose('ui/switch-light', e['t'] + 0.12, -10 - 1.5 * i, 'debut', 0.16, pan=e.get('pan', 0) * 0.5)
# 4. les quatre coches (aucun bug, tout marche ; ses conseils, une fourchette de prix)
for e in ev('check', lambda e: Q['s7'] - 0.1 <= e['t'] < Q['s8'] or Q['s25'] <= e['t'] < Q['s26']):
    pose('ui/ui-select-click', e['t'] + 0.1, -11 - (1.5 if e.get('f') else 0), 'pic', 0.3, pan=e.get('pan', 0) * 0.4)
# 5. l'application s'ouvre (les sons « zoom » de la bibliothèque sont trop sifflants : un court souffle à la place)
for e in ev('opn'): pose('transition/sweep-short', e['t'] + 0.14, -13, 'pic', 0.3, pan=0.25)   # la fermeture reste muette : « et plus jamais »
# 6. ce qui se pose : l'application construite par le code, la tuile du million
for e in ev('land'): pose('impact/hit-weak', e['t'] + 0.03, -12, 'pic', 0.4)
# 6 bis. « +40 000 € chaque mois » (Noé, 03/12/2026) : un souffle léger qui suit la courbe, un petit coup quand le chiffre se pose
for e in ev('rise'): pose('transition/air-woosh-quick', e['t'] + 0.75, -14, 'pic', 1.0)
for e in ev('count', lambda e: e.get('big')): pose('impact/hit-weak', e['t'] + 0.6, -12, 'pic', 0.4)
# 7. l'idée et le métier se collent ; la case vide devient l'application
for e in ev('snap'): pose('mech/lock-quick', e['t'] + 0.02, -10, 'pic', 0.5)
for e in ev('fill'): pose('ui/switch-tap', e['t'] + 0.04, -7, 'debut', 0.45)
# 8. la fin : le reflet de lumière qui traverse « Réserve ton appel gratuit »
for e in ev('chime', lambda e: e['t'] > Q['s27']): pose('light/shimmer-sparkle-sweep', e['t'] + 0.9, -11, 'pic', 1.6)

pk = np.abs(bus).max(); print('sons posés :', len(JOURNAL), '· crête', round(20 * np.log10(pk + 1e-12), 1), 'dBFS')
for j in sorted(JOURNAL): print('  ', j)
wf.write(OUT, SR, (np.clip(bus, -1, 1) * 32767).astype(np.int16))
