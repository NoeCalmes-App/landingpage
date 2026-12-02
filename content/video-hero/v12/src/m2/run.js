// Montage 2 : le fond soie et ses quatre changements de couleur, la caméra, puis window.__seek(t).
silkInit($('silk'));
const AVX = 640, AVY = 540, U = (x) => (x / 1920) * 1.7778, V = (y) => y / 1080;
sfx('wave', Q.tA); sfx('dark', Q.tB); sfx('open', Q.tC); sfx('iris', Q.tD);
function bg(t) {
  const q = Q;
  if (t < q.tA) return silk(t, 'paper');
  if (t < q.tA + 1.0) { const p = cIO(P(t, q.tA, 1.0)), fr = -0.25 + 1.6 * p;        // une vague violette traverse l'écran
    return silk(t, 'paper', 'violet', (u, v) => 1 - sstep(fr - 0.16, fr + 0.02, (u / 1.7778) * 0.72 + (1 - v) * 0.28 + 0.07 * Math.sin(5 * v + t * 2.4))); }
  if (t < q.tB) return silk(t, 'violet');
  if (t < q.tB + 0.9) { const R = 2.3 * (1 - cIO(P(t, q.tB, 0.85))), cx = U(960), cy = V(540);   // la lumière se referme
    return silk(t, 'violet', 'night', (u, v) => sstep(R - 0.3, R, Math.hypot(u - cx, v - cy))); }
  if (t < q.tC) return silk(t, 'night');
  if (t < q.tC + 0.9) { const R = 2.4 * cIO(P(t, q.tC, 0.85)), cx = U(AVX), cy = V(AVY);        // le blanc s'ouvre depuis la photo
    return silk(t, 'night', 'paper', (u, v) => 1 - sstep(R - 0.22, R, Math.hypot(u - cx, v - cy))); }
  if (t < q.tD + 0.44) return silk(t, 'paper');
  return silk(t, 'violet');
}
const ACTS = [['aP', 'cP', () => [0, Q.tA + 0.9]], ['aV', 'cV', () => [Q.tA + 0.2, Q.tB + 0.85]], ['aN', 'cN', () => [Q.tB + 0.1, Q.tC + 0.85]], ['aP2', 'cP2', () => [Q.s15 - 0.05, Q.tD + 0.75]], ['aV2', 'cV2', () => [Q.tD + 0.3, 1e9]]];
function cams(t) {
  ACTS.forEach(([a, c, w], i) => {
    const [t0, t1] = w(), on = t >= t0 && t < t1; show($(a), on); if (!on) return;
    const k = P(t, t0, Math.min(t1, Q.end) - t0);     // la caméra avance très lentement et respire
    S($(c), 'transform', `translate3d(${f2(Math.sin(t * 0.23 + i) * 8)}px, ${f2(Math.cos(t * 0.19 + i * 2) * 5)}px, ${f2(50 * k)}px) rotateX(${f2(Math.sin(t * 0.27 + i) * 0.7)}deg) rotateY(${f2(Math.sin(t * 0.31 + i * 1.7) * 1.1)}deg)`);
  });
}
window.__END = Q.end; window.__Q = Q; window.__SFX = SFX;
window.__seek = (t) => { bg(t); cams(t); runLines(t); SC.forEach((f) => f(t)); };
window.__ready = document.fonts.ready.then(() => { allege(); splitWords(); fixGradients(); Object.keys(W).forEach(buildHighlight); window.__seek(0); return true; });
