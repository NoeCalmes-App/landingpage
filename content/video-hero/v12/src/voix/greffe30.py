"""Greffe « et rapporte plus de trente mille euros chaque mois à son fondateur » (prise du 03/12/2026) dans la voix du film,
à la place de « …quarante mille euros… ». Le reste de la voix n'est pas touché. Même durée : aucun repère ne bouge."""
import numpy as np, scipy.io.wavfile as wf, sys
SR = 48000
sr, v = wf.read('voix/voix-v17.wav'); v = v.astype(float) / 32768
sr2, a = wf.read('voix/el/k30/a.wav'); assert sr == sr2 == SR; a = a.astype(float) / 32768
def creux(x, t, d=0.09):   # l'instant le plus calme autour de t
    i0, i1 = int((t - d) * SR), int((t + d) * SR); w = int(0.012 * SR)
    e = np.convolve(x[i0:i1] ** 2, np.ones(w) / w, mode='same'); return i0 + int(np.argmin(e))
rms = lambda x: np.sqrt((x ** 2).mean())
v0, v1 = creux(v, 37.34), creux(v, 40.50, 0.12)      # dans le film : début de « et », silence après « fondateur. »
a0, a1 = creux(a, 5.08), min(len(a) - 1, int(8.24 * SR))
seg = a[a0:a1].copy(); seg *= rms(v[v0:int(40.36 * SR)]) / rms(seg[: int(3.04 * SR)])
L = v1 - v0
seg = seg[:L] if len(seg) >= L else np.pad(seg, (0, L - len(seg)))
f = int(0.012 * SR); out = v.copy()
r = np.linspace(0, 1, f)
seg[:f] = seg[:f] * r + v[v0:v0 + f] * (1 - r)
seg[-f:] = seg[-f:] * (1 - r) + v[v1 - f:v1] * r
out[v0:v1] = seg
wf.write('voix/voix-v18.wav', SR, (np.clip(out, -1, 1) * 32767).astype(np.int16))
print(f"greffe de {v0 / SR:.2f} s à {v1 / SR:.2f} s · longueur du film inchangée ({len(out) / SR:.2f} s) · fin de la parole greffée à {v0 / SR + (8.12 - a0 / SR):.2f} s (avant : 40.36)")
