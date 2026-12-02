// ACTE 2 (violet) : le problème. 1 application sur 2, bien développées, ouvertes une fois, 0 €.
// Retour de Noé (02/12, 17 h 17) : « trop de trucs dans la même page ». Six icônes au lieu de dix, une sur deux s'éteint ;
// d'abord le titre et les icônes, puis le titre sort et le chiffre arrive sous les icônes.
const GL2 = ['music', 'bag', 'home', 'cal', 'chat', 'heart'], OFF2 = [1, 3, 5];
const ARC = (i) => { const a = (i - 2.5) / 2.5; return [960 + a * 580, 12 * a * a, -150 * a * a, -a * 18]; };
const DEAL = [0, 0.14, 0.27, 0.39, 0.5, 0.6];
const CK = (id, sz) => `<i style="width:${sz}px;height:${sz}px"><svg width="${sz * 0.55}" height="${sz * 0.55}" viewBox="0 0 24 24" stroke-width="3.2"><path id="${id}p" d="M5 12.5 10 17 19 7" pathLength="1" stroke-dasharray="1 1"/></svg></i>`;
DOM('cV', `<div class="t ctr" id="b1" style="top:226px;font-size:136px;letter-spacing:-0.055em">1 application sur 2</div><div class="o3" id="arc2" style="transform-style:flat;perspective:2400px;perspective-origin:960px 497px;width:1920px;height:1080px"></div>
  <div class="t ctr s" id="b2" data-w style="top:654px;font-size:68px">1 an après sa sortie</div>
  <div class="t ctr" id="b3" data-w style="top:458px;font-size:156px">génère <span class="hl">−70&#160;€ par mois</span>.</div>`);
const tiles2 = GL2.map((g, i) => tile3('arc2', 'tl' + i, [['dk', g], ['wh', g]]));
const p2 = phone3('cV', 'p2', homeScreen('p2home') + appScreen('p2app') + '<div class="sweep3" id="p2sw"></div><div class="touch3" id="p2to" style="left:145px;top:252px"></div>');
DOM('cV', `
  <div class="t s" id="b4" data-w style="left:150px;top:256px;font-size:76px">Pourtant, quasiment toutes sont</div>
  <div class="t" id="b5" data-w style="left:144px;top:346px;font-size:124px">bien <span class="hl">développées</span>.</div>
  <div class="ck" id="ck1" style="left:150px;top:570px;font-size:74px">${CK('ck1', 84)}Aucun bug</div>
  <div class="ck" id="ck2" style="left:150px;top:686px;font-size:74px">${CK('ck2', 84)}Tout marche</div>
  <div class="t s" id="b6" data-w style="left:150px;top:300px;font-size:84px">Le problème ?</div>
  <div class="t" id="b7" data-w style="left:144px;top:410px;font-size:156px">Pas <span class="hl">le code</span>.</div>
  <div class="pl" id="cdp" style="position:absolute;left:0;top:0;color:#033475;font-size:54px;padding:16px 22px 16px 18px;gap:18px"><i style="width:76px;height:76px">${ico('code')}</i>Code<i style="width:60px;height:60px;background:#665dff;color:#fff;margin-left:6px"><svg class="i" viewBox="0 0 24 24" style="width:32px;height:32px;stroke-width:3.2"><path id="cdpp" d="M5 12.5 10 17 19 7" pathLength="1" stroke-dasharray="1 1"/></svg></i></div>
  <div class="t s" id="b6b" data-w style="left:150px;top:300px;font-size:84px">Et souvent,</div>
  <div class="t" id="b7b" data-w style="left:144px;top:410px;font-size:124px">même pas <span class="hl">l'idée</span>.</div>
  <div class="pl" id="idp" style="position:absolute;left:0;top:0;color:#033475;font-size:54px;padding:16px 22px 16px 18px;gap:18px"><i style="width:76px;height:76px">${ico('bulb')}</i>Idée<i style="width:60px;height:60px;background:#665dff;color:#fff;margin-left:6px"><svg class="i" viewBox="0 0 24 24" style="width:32px;height:32px;stroke-width:3.2"><path id="idpp" d="M5 12.5 10 17 19 7" pathLength="1" stroke-dasharray="1 1"/></svg></i></div>
  <div class="t" id="b8" data-w style="left:144px;top:316px;font-size:100px">On les ouvre <span class="hl">une fois</span></div>
  <div class="t" id="b9" data-w style="left:144px;top:322px;font-size:132px">et <span class="hl">plus jamais</span>.</div>
  <div class="plv" id="b10" style="left:150px;top:552px"><i><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg></i>Dernière ouverture : il y a <b id="b10n">2</b> jours</div>
  <div class="t ctr s" id="b11" data-w style="top:150px;font-size:80px">Un utilisateur qui ne revient pas</div>
  <div class="t ctr" id="b12" data-w style="top:262px;font-size:136px"><span class="hl">ne paiera jamais</span>.</div>
  <div class="glassV" id="chart2" style="width:1160px;height:440px">
    <div style="position:absolute;left:56px;top:38px;font-size:46px;font-weight:700;letter-spacing:-0.02em;color:rgba(255,255,255,.85)">Revenus</div>
    <svg class="abs" width="1160" height="440" viewBox="0 0 1160 440"><line x1="60" y1="350" x2="1100" y2="350" stroke="rgba(255,255,255,.3)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 22"/>
      <line id="flatL" x1="60" y1="312" x2="1100" y2="312" stroke="#fffefc" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/><circle id="flatD" cx="60" cy="312" r="17" fill="#fffefc"/></svg>
    <div id="zero" style="position:absolute;right:56px;top:118px;font-size:124px;letter-spacing:-0.04em;white-space:nowrap;transform-origin:100% 100%">0&#160;€</div></div>`);
{
  const s = Q;
  sfx('thock', s.s5, { soft: 1 }); sfx('deal', s.tA + 0.45, { d: 0.5, n: 6 });
  OFF2.forEach((i, k) => sfx('off', vx(5, 0.9) + k * 0.2, { pan: (i - 2.5) / 4, n: k }));
  line('b2', vx(5, 1.15) + 0.04, vx(5, 2.6) - 0.2, { quiet: 1 });
  line('b3', vx(5, 2.6), s.s6 - 0.28, { hl: vx(5, 3.2), quiet: 1 });
  sfx('swish', s.s6 - 0.32); sfx('rise3', s.s6 - 0.15, { d: 0.9, pan: 0.4 }); sfx('scan', vx(6, 0.6), { pan: 0.4 });
  line('b4', vx(6, 0.02), s.s8 - 0.2, { pan: -0.4, quiet: 1, at: [vx(6, 0.02), vx(6, 0.3), vx(6, 0.5), vx(6, 0.62)] });
  line('b5', vx(6, 0.75), s.s8 - 0.18, { pan: -0.4, hl: vx(6, 1.25), quiet: 1 });
  sfx('check', vx(7, 0.02), { pan: -0.4 }); sfx('check', vx(7, 0.75), { pan: -0.4, f: 1 });
  line('b6', vx(8, 0.05), vx(8, 2.2) - 0.16, { pan: -0.4, quiet: 1 });
  line('b7', vx(8, 0.8), vx(8, 2.2) - 0.14, { pan: -0.4, hl: vx(8, 1.2), quiet: 1 });
  sfx('check', vx(8, 0.9), { pan: 0.3 });
  line('b6b', vx(8, 2.2), s.s9 + 0.0, { pan: -0.4, quiet: 1 });
  line('b7b', vx(8, 2.6), s.s9 + 0.02, { pan: -0.4, hl: vx(8, 3.1), quiet: 1 });
  sfx('check', vx(8, 3.1), { pan: 0.3, f: 1 });
  line('b8', vx(9, 0.05), vx(9, 2.2) - 0.16, { pan: -0.4, hl: vx(9, 1.3), quiet: 1 });
  line('b9', vx(9, 2.2), s.s10 - 0.1, { pan: -0.4, hl: vx(9, 2.2) + 0.3, quiet: 1 });
  sfx('tap', vx(9, 1.05), { pan: 0.4 }); sfx('opn', vx(9, 1.08), { pan: 0.4 }); sfx('close', vx(9, 2.0), { pan: 0.4 });
  sfx('days', vx(9, 2.2) + 0.12, { d: 0.9 });
  sfx('swish', s.s10 - 0.3, { soft: 1 });
  line('b11', vx(10, 0.05), s.tB - 0.06, { quiet: 1 });
  line('b12', vx(10, 0.95), s.tB - 0.04, { hl: vx(10, 1.45), quiet: 1 });
  sfx('flat', vx(10, 0.6), { d: 1.2 });
}
SC.push((t) => {
  const s = Q; if (t < s.tA + 0.2 || t > s.tB + 0.85) return;
  // dix applications en arc ; cinq s'éteignent et s'enfoncent
  slam($('b1'), t, s.s5, vx(5, 1.15) - 0.08, { d: 0.34 });
  const up = cIO(P(t, vx(5, 1.15) - 0.08, 0.5)), rowY = L(600, 452, up);   // le titre sorti, les icônes montent et laissent la place au chiffre
  const aOn = t < vx(5, 2.6) + 0.2; show($('arc2'), aOn);
  if (aOn) tiles2.forEach((el, i) => {
    const [x, dy, z, ry] = ARC(i), y = rowY + dy, e = 1 - Math.pow(1 - P(t, s.tA + 0.45 + DEAL[i] * 0.5, 0.42), 3), k = OFF2.indexOf(i);
    const d = k >= 0 ? cIO(P(t, vx(5, 0.9) + k * 0.2, 0.34)) : 0, ex = eIn(P(t, vx(5, 2.6) - 0.34 + Math.abs(i - 2.5) * 0.02, 0.28));
    S($('tl' + i + 'f1'), 'opacity', (1 - d).toFixed(3));
    at3(el, L(x - 360, x, e), L(y + 300, y, e) + d * 34 + Math.sin(t * 1.3 + i) * 5 * (1 - d), L(z + 600, z, e) - d * 60 - ex * 1500, d * 18 + (1 - e) * 30, L(ry - 46, ry, e), 0, 1.3, C(e * 3) * (1 - ex), Math.abs(z) / 130 + ex * 6);
  });
  // le téléphone : l'application « bien développée »
  const pOn = t >= s.s6 - 0.15 && t < vx(10, 0.3); show(p2, pOn);
  if (pOn) {
    const e = Math.min(1.03, spring(t - (s.s6 - 0.15), 9, 0.74)), ex = eIn(P(t, s.s10 - 0.3, 0.36));
    at3(p2, 1440, L(1500, 566, e) + Math.sin(t * 1.1) * 7 + ex * 800, 0, L(16, 4, C(e)) + ex * 30, L(-50, -20, C(e)) + Math.sin(t * 0.5) * 2.5, 0, 1, 1 - ex);
    const sw = P(t, vx(6, 0.5), 0.75); S($('p2sw'), 'top', f2(L(40, 770, cIO(sw))) + 'px'); S($('p2sw'), 'opacity', sw > 0 && sw < 1 ? 1 : 0);
    // on l'ouvre une fois : retour à l'accueil, un doigt, l'application s'ouvre, se referme
    const c1 = cIO(P(t, s.s9 - 0.15, 0.36)), o = cIO(P(t, vx(9, 1.08), 0.32)), c2 = cIO(P(t, vx(9, 2.0), 0.34)), open = (1 - c1) + o - c2;
    const ap = $('p2app'); show(ap, open > 0.004);
    S(ap, 'transform', `translate(${f2(L(111, 0, open))}px, ${f2(L(218, 0, open))}px) scale(${L(0.183, 1, open).toFixed(4)}, ${L(0.0848, 1, open).toFixed(4)})`);
    S(ap, 'opacity', C(open * 4).toFixed(3)); S(ap, 'borderRadius', f2(L(80, 0, open)) + 'px');
    const tp = P(t, vx(9, 0.75), 0.3), tr = P(t, vx(9, 1.05), 0.25), th = $('p2to');
    show(th, tp > 0 && tr < 1); S(th, 'transform', `scale(${(L(1.5, 1, eOut(tp)) * (1 - 0.25 * bump(t, vx(9, 1.02), 0.16))).toFixed(3)})`); S(th, 'opacity', (C(tp * 3) * (1 - tr)).toFixed(3));
    const dm = P(t, vx(9, 2.2) + 0.1, 0.8); S($('p2homegrey'), 'opacity', dm.toFixed(3)); S($('p2dark'), 'opacity', (dm * 0.5).toFixed(3));
  }
  [['ck1', vx(7, 0.02)], ['ck2', vx(7, 0.75)]].forEach(([id, a]) => { const el = $(id), v = pop(t, a, s.s8 - 0.14, { k: 12, z: 0.6 }); show(el, v > 0.001);
    S(el, 'transform', `scale(${v.toFixed(4)})`); S($(id + 'p'), 'stroke-dashoffset', (1 - cIO(P(t, a + 0.1, 0.3))).toFixed(3)); });
  { const el = $('cdp'), v = pop(t, vx(8, 0.9), s.s9 + 0.02, { k: 11, z: 0.55 }); at3(el, 1090, 232, 90, 0, -20, -5, v, 1); S($('cdpp'), 'stroke-dashoffset', (1 - cIO(P(t, vx(8, 1.05), 0.3))).toFixed(3)); }
  // « et souvent, ce n'est même pas l'idée » : la pastille « Idée » arrive sous « Code », sa coche se trace sur le mot
  { const el = $('idp'), v = pop(t, vx(8, 2.6), s.s9 + 0.05, { k: 11, z: 0.55 }); at3(el, 1112, 356, 90, 0, -20, -5, v, 1); S($('idpp'), 'stroke-dashoffset', (1 - cIO(P(t, vx(8, 3.1), 0.28))).toFixed(3)); }
  { const el = $('b10'), v = pop(t, vx(9, 2.2) + 0.06, s.s10 - 0.12, { k: 12, z: 0.62 }); show(el, v > 0.001); S(el, 'transform', `scale(${v.toFixed(4)})`);
    $('b10n').textContent = Math.round(L(2, 30, qOut(P(TQ(t), vx(9, 2.2) + 0.12, 0.9)))); }
  // la carte des revenus : la courbe reste à plat
  const ch = $('chart2'), cv = spring(t - (vx(10, 0.2)), 11, 0.75), dk = P(t, s.tB, 0.45);
  at3(ch, 380, 560 + (1 - cv) * 120, -dk * 300, (1 - cv) * -36 + 6, 0, 0, 1, t >= vx(10, 0.2) ? C(cv * 2) * (1 - dk) : 0);
  const fp = cIO(P(t, vx(10, 0.6), 1.2)); S($('flatL'), 'stroke-dashoffset', (1 - fp).toFixed(4)); $('flatD').setAttribute('cx', f2(L(60, 1100, fp)));
  S($('zero'), 'transform', `scale(${pop(t, vx(10, 1.75), null, { k: 11, z: 0.55 }).toFixed(4)})`);
});
