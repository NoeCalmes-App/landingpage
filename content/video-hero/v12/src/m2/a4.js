// ACTE 4 (blanc) : ses preuves. +20 applications (trois tuiles, pas vingt), 1 000 000 de téléchargements, +30 000 € chaque mois.
// (retours de Noé du 02/12, 14 h 10 : moins d'éléments, moins de textes, compteurs plus rapides)
DOM('cP2', '<div class="grp" id="g4"></div><div class="grp" id="g5"></div>');
DOM('g4', `
  <div class="t ctr" id="w1" style="top:236px;font-size:300px;letter-spacing:-0.05em"><span class="grad" id="w1n" style="padding:0 .05em">+20</span></div>
  <div class="t ctr" id="w2" data-w style="top:566px;font-size:112px">applications créées</div>
  <div class="o3" id="grid4" style="transform-style:flat;perspective:2400px;perspective-origin:960px 497px;width:1920px;height:1080px"></div><div class="abs" id="parts4"></div>
  <div class="t" id="w4" style="left:0;top:312px;font-size:236px;letter-spacing:-0.05em"><span class="grad" id="w4n" style="padding:0 .05em">1 million</span></div>
  <div class="t ctr" id="w5" data-w style="top:598px;font-size:104px">de téléchargements</div>
  <svg class="abs" id="curve4" width="1920" height="1080" viewBox="0 0 1920 1080"><defs>
    <linearGradient id="c4s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9e94ff"/><stop offset="1" stop-color="#665dff"/></linearGradient>
    <linearGradient id="c4a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#665dff" stop-opacity=".24"/><stop offset="1" stop-color="#665dff" stop-opacity="0"/></linearGradient>
    <clipPath id="c4c"><rect id="c4r" x="0" y="0" width="0" height="1080"/></clipPath></defs>
    <path d="M120 1030 C 460 1024, 700 1000, 960 940 S 1480 800, 1800 720 L 1800 1090 L 120 1090 Z" fill="url(#c4a)" clip-path="url(#c4c)"/>
    <path id="c4p" d="M120 1030 C 460 1024, 700 1000, 960 940 S 1480 800, 1800 720" fill="none" stroke="url(#c4s)" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>
    <circle id="c4d" r="21" fill="#665dff" stroke="#fffefc" stroke-width="7"/></svg>
  <div class="t ctr" id="w7" style="top:262px;font-size:250px;letter-spacing:-0.05em;font-variant-numeric:tabular-nums"><span class="grad" id="w7n" style="padding:0 .05em">+30 000 €</span></div>
  <div class="t ctr" id="w8" data-w style="top:548px;font-size:98px">chaque mois à son fondateur</div>
  <div class="av" id="av"><svg width="330" height="330" viewBox="0 0 330 330"><defs><linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9e94ff"/><stop offset="1" stop-color="#665dff"/></linearGradient></defs><circle id="avc" cx="165" cy="165" r="158" fill="none" stroke="url(#avg)" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" transform="rotate(-90 165 165)"/></svg><img id="avi" src="assets/avatar.png" alt=""></div>`);
const grid4 = [['li', 'music'], ['li', 'dl'], ['li', 'cal']].map(([c, g], i) => tile3('grid4', 'g4' + i, i === 1 ? [['li', 'dl'], ['vi', 'dl']] : [[c, g]]));
const parts4 = Array.from({ length: 18 }, () => { DOM('parts4', '<div class="abs" style="width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#8f88ff"></div>'); return $('parts4').lastChild; });
const c4len = $('c4p').getTotalLength();
const PARTS = [0, 1, 2, 3, 4, 5, 6, 7];   // les téléchargements qui tombent dans l'icône
const T4 = { n1: 0.1, t1: 0.35, n2: 0.55, l2: 1.25, n3: 0.35, l3: 1.05 };   // décalages dans les phrases 16, 17, 18 (à recaler sur la voix)
{
  const s = Q;
  sfx('ring', s.s15); sfx('pop', s.s15 + 0.06, { pan: -0.3 });
  sfx('count', vx2(16, T4.n1), { d: 0.6 }); [0, 1, 2].forEach((i) => sfx('pop', vx2(16, T4.t1) + i * 0.2, { pan: (i - 1) * 0.3, f: i % 2 }));
  line('w2', vx2(16, 0.6), s.s17 - 0.26, { quiet: 1 });
  sfx('swish', s.s17 - 0.26, { soft: 1 });
  sfx('land', vx2(17, T4.n2) + 0.3, { pan: -0.2 });
  line('w5', vx2(17, T4.l2), s.s18 + (VOIX ? 0.2 : -0.06), { quiet: 1 });
  sfx('rise', vx2(18, 0.2), { d: 1.0 }); sfx('count', vx2(18, T4.n3), { d: 0.6, big: 1 }); sfx('chime', vx2(18, T4.n3) + 0.62, { f: 1 });
  line('w8', vx2(18, T4.l3), s.s19 - 0.3, { quiet: 1 });
  sfx('swish', s.s19 - 0.32, { soft: 1 });
}
SC.push((t) => {
  const s = Q, on4 = t >= s.s15 - 0.05 && t < s.s19 + 0.12; show($('g4'), on4); if (!on4) return;
  // la photo : l'anneau se dessine (sur le bleu nuit), le blanc s'ouvre depuis elle, puis elle laisse la place aux chiffres
  const av = $('av'), aOn = t >= s.s15 && t < s.tC + 0.85; show(av, aOn);
  if (aOn) {
    const ex = backIn(P(t, s.tC + 0.42, 0.3), 1.5);
    S(av, 'transform', `translate3d(${AVX}px, ${AVY}px, 0) scale(${(1 - ex).toFixed(4)})`);
    S($('avc'), 'stroke-dashoffset', (1 - cIO(P(t, s.s15, 0.5))).toFixed(4));
    S($('avi'), 'transform', `scale(${pop(t, s.s15 + 0.06, null, { k: 11, z: 0.55 }).toFixed(4)})`);
  }
  // +20 applications créées : trois tuiles, une, deux, trois
  const c1 = slam($('w1'), t, vx2(16, T4.n1) - 0.05, s.s17 - 0.28, { d: 0.26 });
  if (c1 > 0) $('w1n').textContent = '+' + Math.round(L(0, 20, qOut(P(TQ(t), vx2(16, T4.n1), 0.6))));
  // la place du million : la tuile à gauche du chiffre, le tout centré (largeur du texte mesurée une fois)
  const w4 = $('w4');
  if (!w4._w) { const cs = getComputedStyle($('w4n')), m = document.createElement('span'); m.textContent = '1 million';
    m.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font-family:${cs.fontFamily};font-weight:${cs.fontWeight};font-size:${cs.fontSize};letter-spacing:${cs.letterSpacing}`;
    document.body.appendChild(m); w4._w = m.offsetWidth + parseFloat(cs.fontSize) * 0.1; m.remove(); }
  const TS = 1.3, TW = 160 * TS, GAP = 54, X0 = 960 - (TW + GAP + w4._w) / 2, TX = X0 + TW / 2, TY = 442, T2 = vx2(17, T4.n2), X18 = s.s18 + (VOIX ? 0.2 : -0.06);
  w4.style.left = f2(X0 + TW + GAP) + 'px';
  const gb = t >= s.s16 && t < s.s18 + 0.3; show($('grid4'), gb);
  if (gb) grid4.forEach((el, i) => {
    const v = pop(t, vx2(16, T4.t1) + i * 0.2, null, { k: 12, z: 0.55 });
    if (i !== 1) { const ex = eIn(P(t, s.s17 - 0.3, 0.24)); at3(el, 960 + (i - 1) * 230, 850 + ex * 40, -ex * 300, 8, (1 - i) * 14, 0, v * (1 - ex), 1); return; }
    // l'une d'elles : elle devient violette et vient se poser à gauche du chiffre
    const m = cIO(P(t, s.s17 - 0.2, 0.55)), ex = backIn(P(t, X18, 0.24), 1.5);
    const hits = PARTS.reduce((a, k) => a + bump(t, T2 + k * 0.045 + 0.36, 0.14), 0);
    at3(el, L(960, TX, m), L(850, TY, m) - 46 * Math.sin(Math.PI * m), 0, L(8, 5, m), L(0, 12, m), 0, L(1, TS, m) * v * (1 + 0.045 * Math.min(1, hits)) * (1 - ex), 1);
    S($('g41f1'), 'opacity', m.toFixed(3));
  });
  // 1 million : le chiffre se pose à côté de l'icône, quelques téléchargements tombent dedans
  slam(w4, t, T2 - 0.05, X18, { d: 0.3 });
  parts4.forEach((d, k) => {
    if (k >= PARTS.length) { at(d, 0, 0, 0, 0, 0); return; }
    const p = P(t, T2 + k * 0.045, 0.42), dx = (hash(k + 3) - 0.5) * 360, e = p * p;
    at(d, TX + dx * (1 - e), TY - 70 - (300 + 160 * hash(k * 5 + 1)) * (1 - e), p > 0 && p < 1 ? L(1.1, 0.5, p) : 0, 0, Math.min(1, p * 5) * 0.9);
  });
  // +30 000 € chaque mois : cette fois la courbe monte
  const c3 = slam($('w7'), t, vx2(18, T4.n3) - 0.05, s.s19 - 0.3, { d: 0.26 });
  if (c3 > 0) $('w7n').textContent = '+' + nb(Math.round(30000 * (1 - Math.pow(1 - P(TQ(t), vx2(18, T4.n3), 0.6), 3)))) + ' €';
  const cOn = t >= vx2(18, 0.15) && t < s.s19 + 0.05; show($('curve4'), cOn);
  if (cOn) {
    const p = cIO(P(t, vx2(18, 0.2), 1.0)), pt = $('c4p').getPointAtLength(c4len * p), ex = P(t, s.s19 - 0.3, 0.26);
    S($('c4p'), 'stroke-dashoffset', (1 - p).toFixed(4)); $('c4r').setAttribute('width', f2(pt.x));
    $('c4d').setAttribute('cx', f2(pt.x)); $('c4d').setAttribute('cy', f2(pt.y));
    S($('curve4'), 'opacity', (1 - ex).toFixed(3)); S($('curve4'), 'transform', `translate3d(0, ${f2(ex * 60)}px, 0)`);
  }
});
