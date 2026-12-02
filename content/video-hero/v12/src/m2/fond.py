"""Ajoute un fond musical léger sous le mixage voix + sons (essai demandé par Noé le 02/12/2026 à 18 h 29 : « mettre un son derrière, léger »).
Usage : python3 fond.py mixage.wav voix.wav fond.mp3 sortie.wav [écart_dB=16] [remontée_dans_les_silences_dB=3] [durée] [sons.wav]

Le niveau se règle sur ce qu'un haut-parleur de TÉLÉPHONE laisse passer (300 Hz à 6 kHz) : c'est là que les visiteurs écoutent.
« écart » = de combien le fond est sous la voix dans cette bande, quand elle parle.
Les graves du morceau (sous 200 Hz) sont retenus à part : au casque ou sur un ordinateur, le fond ne passe jamais à moins de 14 dB sous la voix.
Le fond part au début du morceau, remonte un peu entre les phrases, s'efface de 4 dB à chaque son d'image (si sons.wav est donné),\npuis s'éteint en fondu sur l'image de fin.
"""
import sys, subprocess, numpy as np, scipy.io.wavfile as wf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt, sosfiltfilt
from scipy.ndimage import maximum_filter1d

MIX, VO, FOND, OUT = sys.argv[1:5]
ECART = float(sys.argv[5]) if len(sys.argv) > 5 else 16.0
REMONTEE = float(sys.argv[6]) if len(sys.argv) > 6 else 3.0
SONS = sys.argv[8] if len(sys.argv) > 8 else None      # piste des sons d'image seule (facultatif)
CREUX = 4.0
SR = 48000
PLANCHER = 14.0


def lire(p):
    sr, x = wf.read(p)
    assert sr == SR, (p, sr)
    x = x.astype(np.float64) / 32768
    return np.stack([x, x], axis=1) if x.ndim == 1 else x


def db(x):
    return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)


def tel(x):
    return sosfilt(butter(4, [300, 6000], 'band', fs=SR, output='sos'), x, axis=0)


m, v = lire(MIX), lire(VO)
DUR = float(sys.argv[7]) if len(sys.argv) > 7 else len(m) / SR
n = int(DUR * SR)
m = np.pad(m, ((0, max(0, n - len(m))), (0, 0)))[:n]
v = np.pad(v, ((0, max(0, n - len(v))), (0, 0)))[:n]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', FOND, '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
f = np.frombuffer(raw, dtype=np.int16).astype(np.float64).reshape(-1, 2) / 32768
f = f[:n] if len(f) >= n else np.pad(f, ((0, n - len(f)), (0, 0)))
t = np.arange(n) / SR

# la voix telle qu'elle est dans le mixage, et les moments où elle parle
g = (m.mean(axis=1) * v.mean(axis=1)).sum() / (v.mean(axis=1) ** 2).sum()
vm = v * g
env = np.abs(v.mean(axis=1))
parle = np.convolve(env, np.ones(2400) / 2400, mode='same') > 0.02

# entre les phrases, le fond remonte un peu (suivi lent de la voix)
e = np.maximum(0, sosfilt(butter(2, 6, 'low', fs=SR, output='sos'), env))
lvl = np.clip(e / (np.percentile(e, 90) + 1e-9), 0, 1)
f *= (10 ** (REMONTEE * (1 - lvl) / 20))[:, None]

# le morceau : graves à part, tout réglé sur la bande du téléphone, mesuré quand la voix parle
bas = sosfiltfilt(butter(2, 200, 'low', fs=SR, output='sos'), f, axis=0)
haut = f - bas
k = 10 ** ((db(tel(vm)[parle]) - ECART - db(tel(haut + bas)[parle])) / 20)
haut *= k
bas *= k
retenue = 0.0
while db(vm[parle]) - db((haut + bas)[parle]) < PLANCHER and retenue < 24:
    bas *= 10 ** (-0.5 / 20)
    retenue += 0.5
f = haut + bas

# à chaque son d'image, le fond s'efface un peu (il s'écarte juste avant, revient juste après) : les sons restent devant
if SONS:
    sn = lire(SONS)
    sn = np.pad(sn, ((0, max(0, n - len(sn))), (0, 0)))[:n]
    pres = maximum_filter1d(np.abs(sn).max(axis=1), size=int(0.16 * SR))
    pres = np.clip(pres / 0.02, 0, 1)
    pres = np.clip(sosfiltfilt(butter(2, 9, 'low', fs=SR, output='sos'), pres), 0, 1)
    f *= (10 ** (-CREUX * pres / 20))[:, None]

# entrée douce, fondu de fin
f *= np.clip(t / 0.4, 0, 1)[:, None]
f *= (np.clip((DUR - t) / 1.6, 0, 1) ** 1.5)[:, None]

y = m + f
meter = pyln.Meter(SR)
y *= 10 ** ((-16.0 - meter.integrated_loudness(y)) / 20)
# crêtes : on arrondit seulement ce qui dépasse 0,70, sans toucher au reste (plafond 0,84)
SEUIL, PLAFOND = 0.70, 0.84
haut_ = np.abs(y) > SEUIL
y[haut_] = np.sign(y[haut_]) * (SEUIL + (PLAFOND - SEUIL) * np.tanh((np.abs(y[haut_]) - SEUIL) / (PLAFOND - SEUIL)))
milieu = ~parle & (t > 1) & (t < DUR - 3)
print(f"fond sous la voix : {db(tel(vm)[parle]) - db(tel(f)[parle]):.1f} dB au téléphone, {db(vm[parle]) - db(f[parle]):.1f} dB au casque"
      f" (graves retenus de {retenue:.1f} dB) ; entre les phrases il remonte de {db(tel(f)[milieu]) - db(tel(f)[parle]):.1f} dB"
      f" · mixage {meter.integrated_loudness(y):.1f} LUFS, crête {20 * np.log10(np.abs(y).max()):.1f} dBFS")
wf.write(OUT, SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
