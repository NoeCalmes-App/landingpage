// S6 (violet) : 30 minutes offertes, tes mots, ses conseils et une fourchette de prix, 1 seul projet par mois, l'appel.
const CKB = (id) => `<i style="width:104px;height:104px"><svg width="58" height="58" viewBox="0 0 24 24" stroke-width="3.2"><path id="${id}p" d="M5 12.5 10 17 19 7" pathLength="1" stroke-dasharray="1 1"/></svg></i>`;
DOM('cV2', `
  <div class="abs" id="dial" style="width:440px;height:440px;margin:-220px 0 0 -220px">
    <svg class="abs" width="440" height="440" viewBox="0 0 440 440"><circle cx="220" cy="220" r="204" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="16"/>
      <circle id="dialA" cx="220" cy="220" r="204" fill="none" stroke="#fffefc" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="0 1" transform="rotate(-90 220 220)"/></svg>
    <img src="assets/avatar.png" alt="" style="position:absolute;left:44px;top:44px;width:352px;height:352px;border-radius:50%"></div>
  <div class="t s" id="x1" data-w style="left:880px;top:276px;font-size:76px">Tu veux son avis ?</div>
  <div class="t" id="x2" data-w style="left:872px;top:368px;font-size:156px"><span id="x2n" style="display:inline-block;min-width:1.14em;text-align:right;font-variant-numeric:tabular-nums">30</span> minutes</div>
  <div class="t ser" id="x3" data-w style="left:872px;top:540px;font-size:156px">offertes</div>
  <div class="t s" id="x4" data-w style="left:880px;top:262px;font-size:76px">Tu expliques ton idée</div>
  <div class="t" id="x5" data-w style="left:872px;top:350px;font-size:128px"><span class="hl">avec tes mots</span>.</div>
  <div class="abs" id="bub" style="width:590px;height:160px;border-radius:52px;background:#fffefc;box-shadow:0 22px 50px rgba(26,14,130,.30);transform-origin:0% 50%">
    <div style="position:absolute;left:-16px;top:58px;width:44px;height:44px;background:#fffefc;transform:rotate(45deg);border-radius:8px"></div>
    <div style="position:absolute;left:30px;top:30px;width:100px;height:100px;border-radius:28px;background:linear-gradient(140deg,#8f88ff,#665dff);color:#fff;display:grid;place-items:center">${ico('bulb', 'width:52px;height:52px')}</div>
    <div id="wave" style="position:absolute;left:166px;top:0;height:160px;display:flex;align-items:center;gap:13px"></div></div>
  <div class="t ctr s" id="x6" data-w style="top:262px;font-size:80px">Tu repars avec</div>
  <div class="ck" id="ck3" style="left:346px;top:420px;font-size:100px">${CKB('ck3')}Ses conseils</div>
  <div class="ck" id="ck4" style="left:346px;top:584px;font-size:100px">${CKB('ck4')}Une fourchette de prix</div>
  <div class="abs" id="slots6"></div>
  <div class="t ctr" id="x9" data-w style="top:392px;font-size:184px"><span class="hl">1 seul projet</span></div>
  <div class="t ctr" id="x10" data-w style="top:596px;font-size:184px">par mois.</div>
  <div class="t ctr" id="x11" data-w data-k="1" style="top:388px;font-size:104px">Réserve ton appel <span class="ser">gratuit</span></div>
  <div class="t ctr s" id="x12" data-w data-k="1" style="top:524px;font-size:58px">juste en dessous.</div>
  <div class="abs" id="arr6" style="width:76px;height:76px;margin:-38px 0 0 -38px"><div style="width:76px;height:76px;border-radius:50%;background:#fffefc;color:#5146e6;display:grid;place-items:center;overflow:hidden;box-shadow:0 16px 36px rgba(26,14,130,.30)">${ico('down', 'width:42px;height:42px;stroke-width:2.8')}</div></div>
  <div id="glint6" style="position:absolute;top:-200px;left:0;width:300px;height:1480px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.2),rgba(255,255,255,0))"></div>`);
const wave6 = Array.from({ length: 15 }, () => { DOM('wave', '<div style="width:12px;border-radius:6px;background:#665dff"></div>'); return $('wave').lastChild; });
const slots6 = [tile('slots6', 'sl0', [['dw', '']]), tile('slots6', 'sl1', [['dw', ''], ['wh', 'bulb']]), tile('slots6', 'sl2', [['dw', '']])];
{
  const s = Q;
  sfx('pop', s.s22 - 0.05, { pan: -0.4 });
  line('x1', vx2(22, 0.1), s.s24 - 0.2, { pan: 0.3, quiet: 1 });
  line('x2', vx2(23, 0.02), s.s24 - 0.18, { pan: 0.3 }); sfx('count', vx2(23, 0.1), { d: 0.45 }); sfx('sweep', vx2(23, 0.1), { d: 0.45, pan: -0.4 });
  line('x3', vx2(23, 0.7), s.s24 - 0.16, { pan: 0.3, quiet: 1 });
  line('x4', vx2(24, 0.05), s.s25 - 0.22, { pan: 0.3, quiet: 1 });
  sfx('bubble', vx2(24, 0.05), { pan: 0.3 }); sfx('talk', vx2(24, 0.2), { d: 1.4, pan: 0.3 });
  line('x5', vx2(24, 0.55), s.s25 - 0.2, { pan: 0.3, hl: vx2(24, 0.85) });
  sfx('drop', s.s25 - 0.22, { pan: -0.5 });
  line('x6', vx2(25, 0.05), s.s26 - 0.2, { quiet: 1 });
  sfx('check', vx2(25, 0.75)); sfx('check', vx2(25, 1.6), { f: 1 }); sfx('out', s.s26 - 0.22);
  [0, 1, 2].forEach((i) => sfx('tick', vx2(26, 0.05) + i * 0.07, { pan: (i - 1) * 0.3, n: i }));
  sfx('pop', vx2(26, 0.72)); line('x9', vx2(26, 0.5), s.s27 - 0.2, { hl: vx2(26, 0.95), at: [vx2(26, 0.5), vx2(26, 0.62), vx2(26, 0.74)] });
  line('x10', vx2(26, 1.1), s.s27 - 0.18, { quiet: 1 });
  line('x11', vx2(27, 0.05), null, { at: [vx2(27, 0.05), vx2(27, 0.3), vx2(27, 0.45), vx2(27, 0.85)] });
  sfx('thock', vx2(27, 0.88), { soft: 1 }); sfx('chime', vx2(27, 0.95));
  line('x12', vx2(27, 1.45), null, { st: 0.06 });
  sfx('pop', vx2(27, 1.45) + 0.32);
}
SC.push((t) => {
  const s = Q; if (t < s.tD + 0.3) return;
  // la photo dans un cadran : une demi-heure se remplit
  const d = $('dial'), dOn = t < vx2(25, 0.3); show(d, dOn);
  if (dOn) {
    const ex = eIn(P(t, s.s25 - 0.22, 0.34));
    S(d, 'transform', `translate3d(${f2(520 - ex * 900)}px, ${f2(540 + Math.sin(t * 1.1) * 5)}px, 0) rotate(${f2(-ex * 14)}deg) scale(${pop(t, s.s22 - 0.05, null, { k: 10, z: 0.55 }).toFixed(4)})`);
    const p = cIO(P(t, vx2(23, 0.1), 0.45));
    S(d.firstElementChild, 'opacity', (1 - cIO(P(t, s.s24 - 0.14, 0.3))).toFixed(3));   // l'anneau s'efface : il ne reste que la photo
    $('dialA').setAttribute('stroke-dasharray', `${(0.5 * p).toFixed(4)} 1`);
    if ($('x2n')) $('x2n').textContent = Math.round(30 * cIO(P(TQ(t), vx2(23, 0.1), 0.45)));
  }
  // la bulle : ton idée, dite avec tes mots
  { const b = $('bub'), v = pop(t, vx2(24, 0.05), s.s25 - 0.24, { k: 11, z: 0.85 }); show(b, v > 0.001);
    if (v > 0.001) { S(b, 'transform', `translate3d(880px, 560px, 0) scale(${v.toFixed(4)})`);
      const pr = P(t, vx2(24, 0.2), 1.0);   // le message se lit une fois, sans gigoter
      wave6.forEach((w, i) => { S(w, 'height', f2(20 + 66 * Math.abs(Math.sin(i * 1.7 + 0.6)) * (0.55 + 0.45 * Math.abs(Math.sin(i * 0.63 + 1)))) + 'px'); S(w, 'background', i < pr * 15 ? '#665dff' : 'rgba(102,93,255,.28)'); }); } }
  // ce avec quoi tu repars
  [['ck3', vx2(25, 0.75)], ['ck4', vx2(25, 1.6)]].forEach(([id, a]) => {
    const el = $(id), v = pop(t, a, s.s26 - 0.22, { k: 13, z: 0.55 }); show(el, v > 0.001);
    S(el, 'transform', `scale(${v.toFixed(4)})`); S($(id + 'p'), 'stroke-dashoffset', (1 - cIO(P(t, a + 0.1, 0.3))).toFixed(3));
  });
  // trois places… une seule est prise
  slots6.forEach((el, i) => {
    const v = pop(t, vx2(26, 0.05) + i * 0.07, null, { k: 13, z: 0.55 }), ex = backIn(P(t, s.s27 - 0.22, 0.24), 1.5);
    const side = i === 1 ? 0 : backIn(P(t, vx2(26, 0.7) + (i ? 0.06 : 0), 0.24), 1.5);
    at(el, 960 + (i - 1) * 230 * (1 - 0.3 * C(side)), 236, 1.5 * v * (1 - side) * (1 - ex) * (i === 1 ? 1 + 0.12 * bump(t, vx2(26, 0.72), 0.3) : 1), 0, 1);
  });
  S($('sl1f1'), 'transform', `scale(${pop(t, vx2(26, 0.72), null, { k: 12, z: 0.45 }).toFixed(4)})`);
  // « Juste en dessous » et sa flèche, dans une pastille blanche : le vrai bouton est sous la vidéo
  { const a0 = vx2(27, 1.45) + 0.3, v = pop(t, a0, null, { k: 11, z: 0.55 }), el = $('arr6'), ph = Math.max(0, t - a0 - 0.4) / 0.9;
    show(el, v > 0.001); S(el, 'transform', `translate3d(960px, 672px, 0) scale(${v.toFixed(4)})`);
    el.querySelector('svg').style.transform = `translateY(${f2(-4 + 9 * Math.abs(Math.sin(Math.PI * ph)))}px)`;
    const g = $('glint6'), gp = P(t, vx2(27, 0.85) + 0.5, 0.9); show(g, gp > 0 && gp < 1); S(g, 'transform', `translateX(${f2(L(-500, 2300, sIO(gp)))}px) skewX(-18deg)`); }
});
