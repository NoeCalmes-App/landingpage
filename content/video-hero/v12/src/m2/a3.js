// ACTE 3 (bleu nuit) : un développeur code. Des utilisateurs qui reviennent et qui paient : un autre métier. Celui de Noé.
const BARS = [[0, 300, 1], [44, 440, 0], [44, 350, 1], [88, 260, 0], [88, 400, 1], [44, 220, 0], [0, 160, 1]];
const PX = 1450, PY = 590, SX = PX - 186, SY = PY - 401;   // écran du téléphone qui reçoit le code
const SLOT = [[24, 84, 324, 100, 26], [24, 204, 324, 86, 22], [24, 304, 324, 86, 22], [24, 404, 324, 86, 22], [24, 504, 324, 86, 22], [24, 604, 206, 86, 22], [24, 708, 324, 70, 35]];
DOM('cN', `<div class="t" id="n1" data-w style="left:146px;top:116px;font-size:104px">Un développeur <span class="gradl">code</span>.</div>
  <div class="glassN" id="win3" style="width:840px;height:540px"><i style="position:absolute;left:36px;top:32px;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.34);box-shadow:34px 0 0 rgba(255,255,255,.34), 68px 0 0 rgba(255,255,255,.34)"></i></div>`);
const p3 = phone3('cN', 'p3', `<div class="scr3" style="background:radial-gradient(circle at 50% 30%, #1a2170 0%, #0a0d35 60%, #05060d 100%)"></div>`);
DOM('cN', `<div class="abs" id="bars3"></div><div class="abs" id="caret3" style="width:15px;height:38px;border-radius:4px;background:#fffefc"></div>
  <div class="t ser" id="n2" data-w style="left:140px;width:840px;text-align:center;top:506px;font-size:96px;color:#ccd2ff">C'est son métier.</div>
  <div class="glassN" id="g31" style="width:820px;height:540px">
    <div class="t s" id="n3" data-w style="left:64px;top:56px;font-size:62px">Ils reviennent</div>
    <div class="t" id="n4" data-w style="left:60px;top:132px;font-size:124px">chaque <span class="hl">jour</span>.</div><div class="abs" id="days3"></div></div>
  <div class="glassN" id="g32" style="width:820px;height:540px">
    <div class="t s" id="n5" data-w style="left:64px;top:56px;font-size:62px">Ils paient</div>
    <div class="t" id="n6" data-w style="left:60px;top:132px;font-size:124px">chaque <span class="hl">mois</span>.</div><div class="abs" id="mons3"></div>
    </div>
  <div class="t ctr ser" id="years3" style="top:850px;font-size:104px;color:#ccd2ff">pendant des années</div>
  <div class="abs" id="spot3" style="width:1700px;height:1300px;left:110px;top:-160px;background:linear-gradient(180deg, rgba(190,186,255,.40), rgba(190,186,255,.07) 74%, rgba(190,186,255,0));clip-path:polygon(45% 0, 55% 0, 100% 100%, 0 100%);filter:blur(26px)"></div>
  <div class="abs" id="floor3" style="width:1300px;height:300px;left:310px;top:600px;border-radius:50%;background:radial-gradient(closest-side, rgba(165,159,255,.36), rgba(165,159,255,0))"></div>
  <div class="t ctr" id="n8" style="top:440px;font-size:158px">C'est un <span class="ser" style="color:#ccd2ff">autre</span> métier.</div>
  <div class="t s" id="n9" data-w style="left:880px;top:350px;font-size:80px">C'est celui de</div>
  <div class="t" id="n10" data-w style="left:868px;top:430px;font-size:230px"><span class="gradl">Noé.</span></div>`);
const bars3 = BARS.map(() => { DOM('bars3', '<div class="abs"></div>'); return $('bars3').lastChild; });
const days3 = 'LMMJVSD'.split('').map((c) => { DOM('days3', `<div class="day"><div class="f d0">${c}</div><div class="f d1">${c}</div></div>`); return $('days3').lastChild; });
const mons3 = ['Janvier', 'Février', 'Mars'].map((c) => { DOM('mons3', `<div class="monL"><div class="f d0">${c}</div><div class="f d1">${c}</div></div>`); return $('mons3').lastChild; });
const S13 = Q.s13 + (VOIX ? 0.45 : 0);   // avec la voix : « Mais » laisse « C'est son métier » à l'écran, les cartes arrivent sur « des utilisateurs »
const M3T = 2.6;   // janvier, février, mars… puis « pendant des années »
{
  const s = Q;
  sfx('swish', s.s11 - 0.05, { soft: 1 });
  line('n1', vx(11, 0.05), S13 - 0.28, { at: [vx(11, 0.05), vx(11, 0.17), vx(11, 2.1)], quiet: 1 });
  sfx('typing', vx(11, 0.55), { d: 1.4, pan: -0.4 }); sfx('fly', vx(11, 2.1), { pan: 0.2 }); sfx('land', vx(11, 2.75), { pan: 0.4 });
  line('n2', vx(12, 0.05), S13 - 0.26, { pan: -0.4, quiet: 1 });
  sfx('swish', S13 - 0.3, { soft: 1 }); sfx('card', vx(13, 0.02), { pan: -0.4 });
  line('n3', vx(13, 0.15), s.s14 - 0.3, { pan: -0.5, quiet: 1 });
  line('n4', vx(13, 0.8), s.s14 - 0.28, { pan: -0.5, hl: vx(13, 1.2), quiet: 1 });
  sfx('daysup', vx(13, 1.1), { d: 0.7, pan: -0.5 });
  sfx('card', vx(13, 1.85), { pan: 0.4, f: 1 });
  line('n5', vx(13, 2.0), s.s14 - 0.3, { pan: 0.5, quiet: 1 });
  line('n6', vx(13, 2.4), s.s14 - 0.28, { pan: 0.5, hl: vx(13, 2.75), quiet: 1 });
  [0, 1, 2].forEach((i) => sfx('check', vx(13, M3T) + i * 0.18, { pan: 0.5, f: i % 2 }));
  sfx('swish', s.s14 - 0.3, { soft: 1 }); sfx('thock', vx(14, 0.04));
  sfx('ring', s.s15);
  line('n9', vx(15, 0.1), null, { pan: 0.3, quiet: 1 });
  line('n10', vx(15, 0.7), null, { pan: 0.3 });
}
SC.push((t) => {
  const s = Q; if (t < s.tB + 0.1 || t > s.tC + 0.85) return;
  // la fenêtre de code s'écrit ; puis chaque ligne part construire l'application dans le téléphone
  const aOn = t < vx(13, 0.15), gone = cIO(P(t, S13 - 0.32, 0.4));
  show($('bars3'), aOn);
  const wv = spring(t - (vx(11, 0.1)), 11, 0.75);
  at3($('win3'), 140, 292 + (1 - wv) * 100, -gone * 500, (1 - wv) * -34, 5, 0, 1, aOn ? C(wv * 2) * (1 - gone) : 0, gone * 5);
  const pv = Math.min(1.02, spring(t - (vx(11, 1.0)), 9, 0.78));
  at3(p3, PX, L(PY + 700, PY, pv), -gone * 500, 0, 0, 0, 1, aOn && t >= vx(11, 1.0) ? 1 - gone : 0, gone * 5);
  let cx = 0, cy = 0, con = false;
  if (aOn) bars3.forEach((b, i) => {
    const [ind, w, v] = BARS[i], tp = P(t, vx(11, 0.55) + i * 0.2, 0.2), fl = cIO(P(t, vx(11, 2.1) + i * 0.05, 0.45)), [sx, sy, sw, sh, sr] = SLOT[i];
    const x0 = 140 + 62 + ind, y0 = 292 + 116 + i * 56;
    const x = L(x0, SX + sx, fl), y = L(y0, SY + sy, fl) - 110 * Math.sin(Math.PI * fl), main = i === 0 || i === 6;
    show(b, tp > 0); S(b, 'left', f2(x) + 'px'); S(b, 'top', f2(y) + 'px'); S(b, 'width', f2(L(w * tp, sw, fl)) + 'px'); S(b, 'height', f2(L(28, sh, fl)) + 'px');
    S(b, 'borderRadius', f2(L(14, sr, fl)) + 'px'); S(b, 'opacity', (1 - gone).toFixed(3));
    S(b, 'background', fl > 0.5 ? (main ? 'linear-gradient(150deg, #8f88ff, #5d53f0)' : 'rgba(204,210,255,.22)') : (v ? '#a59fff' : 'rgba(255,255,255,.40)'));
    if (tp > 0 && tp < 1) { con = true; cx = x0 + w * tp + 9; cy = y0 - 5; }
  });
  const ca = $('caret3'); show(ca, con); if (con) { S(ca, 'left', f2(cx) + 'px'); S(ca, 'top', f2(cy) + 'px'); }
  // deux cartes : ils reviennent chaque jour, ils paient chaque mois (pendant des années)
  const bOn = t >= S13 - 0.05 && t < vx(14, 0.2), bx = cIO(P(t, s.s14 - 0.32, 0.45));
  [['g31', 120, vx(13, 0.02), 8, -1], ['g32', 980, vx(13, 1.85), -8, 1]].forEach(([id, x, a, ry, side]) => {
    const v = spring(t - a, 11, 0.75);
    at3($(id), x + side * (1 - v) * 260, 190, -bx * 700 - (1 - v) * 200, 0, ry + side * (1 - v) * -30, 0, 1, bOn && t >= a ? C(v * 2) * (1 - bx) : 0, bx * 6);
  });
  if (bOn) {
    days3.forEach((d, i) => { const a = vx(13, 1.1) + i * 0.1; at(d, 108 + i * 100, 420, 1 + 0.2 * bump(t, a, 0.3), 0, 1); S(d.lastChild, 'opacity', P(t, a, 0.12).toFixed(3)); });
    mons3.forEach((m, i) => { const ta = vx(13, M3T) + i * 0.18; at(m, 160 + i * 232, 420, 1 + 0.12 * bump(t, ta, 0.24), 0, 1); S(m.lastChild, 'opacity', P(t, ta, 0.1).toFixed(3)); });
  }
  { const ye = $('years3'), yv = bOn ? pop(t, vx(13, 3.0), null, { k: 12, z: 0.7 }) : 0; show(ye, yv > 0.01);
    if (yv > 0.01) { S(ye, 'transform', `translate3d(0, ${f2(bx * 50)}px, 0) scale(${yv.toFixed(4)})`); S(ye, 'opacity', (1 - bx).toFixed(3)); } }
  // « un autre métier » : sous un projecteur ; puis la photo de Noé dans la même lumière
  const sp = C(P(t, s.s14 - 0.1, 0.5)) * (1 - P(t, s.tC, 0.3));
  show($('spot3'), sp > 0.003); S($('spot3'), 'opacity', sp.toFixed(3)); show($('floor3'), sp > 0.003); S($('floor3'), 'opacity', sp.toFixed(3));
  slam($('n8'), t, vx(14, 0.04), s.s15 - 0.22, { d: 0.34, from: 1.4 });
  const go = P(t, s.tC, 0.3); S($('n9'), 'opacity', (1 - go).toFixed(3)); S($('n10'), 'opacity', (1 - go).toFixed(3));
});
