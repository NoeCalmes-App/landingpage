"""Vérifie un mixage avec fond : le fond tient-il sans trou, et chaque son d'image reste-t-il devant lui ?
Usage : python3 verif-fond.py mix-sans-fond.wav mix-avec-fond.wav voix.wav sons.wav journal.txt
Tout est mesuré dans la bande d'un haut-parleur de téléphone (300 Hz à 6 kHz)."""
import sys, re, numpy as np, scipy.io.wavfile as wf
from scipy.signal import butter, sosfilt
SANS, AVEC, VO, SONS, JOURNAL = sys.argv[1:6]; SR = 48000
tel = lambda x: sosfilt(butter(4, [300, 6000], 'band', fs=SR, output='sos'), x)
def mono(p):
    sr, x = wf.read(p); assert sr == SR; x = x.astype(float) / 32768; return x.mean(axis=1) if x.ndim > 1 else x
b, a, v, s = mono(SANS), mono(AVEC), mono(VO), mono(SONS); n = min(len(b), len(a), len(v), len(s))
(gv, gs), *_ = np.linalg.lstsq(np.stack([v[:n], s[:n]], axis=1), b[:n], rcond=None)
k = (a[:n] * b[:n]).sum() / (b[:n] ** 2).sum(); f = tel(a[:n] / k - b[:n]); sm = tel(gs * s[:n]); vm = tel(gv * v[:n])
H = SR // 20; fen = lambda x: np.sqrt((x[: n // H * H].reshape(-1, H) ** 2).mean(axis=1)) + 1e-9
ef, es, ev = fen(f), fen(sm), fen(vm); d = lambda x: 20 * np.log10(x)
sec = d(np.sqrt((f[: n // SR * SR].reshape(-1, SR) ** 2).mean(axis=1)) + 1e-9)
print(f"fond, seconde par seconde (2 s à 56 s) : min {sec[2:56].min():.0f} · médiane {np.median(sec[2:56]):.0f} · max {sec[2:56].max():.0f} dB")
ev_ = [(float(m.group(1)), m.group(2)) for m in re.finditer(r"\(([\d.]+), '([^']+)'", open(JOURNAL).read())]
faibles = []
for t, nom in ev_:
    i0, i1 = max(0, int((t - 0.1) * 20)), min(len(es), int((t + 0.6) * 20) + 1); j = i0 + int(np.argmax(es[i0:i1]))
    m_f = d(es[j]) - d(ef[max(0, j - 3): j + 4].mean()); m_v = d(es[j]) - d(ev[j])
    faibles.append((m_f, t, nom, m_v))
mf = np.array([x[0] for x in faibles])
print(f"{len(faibles)} sons d'image : devant le fond de {np.median(mf):.0f} dB (médiane) · {int((mf < 6).sum())} à moins de 6 dB · {int((mf < 0).sum())} sous le fond")
for m_f, t, nom, m_v in sorted(faibles)[:8]: print(f"   {t:6.2f} s  {nom:32s} {m_f:+5.1f} dB face au fond, {m_v:+5.1f} dB face à la voix")
