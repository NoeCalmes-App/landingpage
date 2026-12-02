// ACTE 1 (blanc) : si tu es là, tu as une idée d'application ; et pour toi, la suite, c'est de trouver un bon développeur.
// Script v5 (02/12, 17 h 30) : la croyance est posée en deux phrases, puis « Ce qu'on ne te dit pas » seul à l'écran ; la vague violette l'emporte.
const Q1 = 'trouver un ', Q2 = 'bon développeur';
DOM('cP', `
  <div class="t ctr s" id="a0" data-w style="top:296px;font-size:92px">Si tu es là,</div>
  <div class="t ctr" id="a1" data-w style="top:406px;font-size:146px">tu as une <span class="ser">idée</span></div>
  <div class="t ctr" id="a2" data-w style="top:568px;font-size:146px"><span style="color:#665dff">d'application.</span></div>
  <div class="t ctr s" id="a3" data-w style="top:354px;font-size:88px">Pour toi, la suite&#160;:</div>
  <div class="t ctr" id="a6" data-w style="top:462px;font-size:132px">Ce qu'on <span style="color:#665dff">te dit pas</span></div>
  <div class="o3" id="sbw" style="transform-style:flat;perspective:2400px;perspective-origin:960px 497px;width:1920px;height:1080px"><div class="glassW" id="sbar" style="width:1150px;height:164px;border-radius:82px;border-width:3px"><div style="position:absolute;left:54px;top:48px;color:#665dff">${ico('search', 'width:68px;height:68px;stroke-width:2.4')}</div>
    <div style="position:absolute;left:152px;top:36px;font-size:72px;font-weight:700;letter-spacing:-0.03em;word-spacing:0.16em;white-space:pre"><span id="sq"></span><span id="sq2" style="color:#665dff"></span><span id="scar" style="display:inline-block;width:5px;height:70px;margin-left:5px;background:#665dff;vertical-align:-12px;border-radius:3px"></span></div></div></div>`);
// la demande se tape au rythme de la voix : chaque mot est fini d'écrire quand il est fini de dire
const TYP = [[vx(3, 0.3), 0], [vx(3, 0.7), 8], [vx(3, 0.95), 11], [vx(3, 1.2), 15], [vx(3, 1.2) + 0.44, 26]];
const typed = (t) => { let i = 1; while (i < TYP.length - 1 && t > TYP[i][0]) i++; const [t0, n0] = TYP[i - 1], [t1, n1] = TYP[i]; return Math.floor(L(n0, n1, C((t - t0) / (t1 - t0))) + 1e-6); };
{
  const s = Q;
  line('a0', Math.max(0.08, s.s1 - 0.16), s.s2 - 0.34, { st: 0.06, quiet: 1 });
  line('a1', vx(1, 1.05), s.s2 - 0.32, { quiet: 1, at: [vx(1, 1.05), vx(1, 1.2), vx(1, 1.4), vx(1, 1.6)] });
  line('a2', vx(1, 1.85), s.s2 - 0.30, { quiet: 1 });
  sfx('card', s.s2 - 0.12); sfx('typing', TYP[0][0], { d: TYP[4][0] - TYP[0][0] });
  line('a3', s.s2 - 0.1, s.s4 - 0.14, { quiet: 1, st: 0.05 });   // toute la ligne est là quand la voix la dit (retour de Noé : elle arrivait après)
  line('a6', s.s4 - 0.03, s.s5 - 0.14, { quiet: 1, at: [s.s4 - 0.03, vx(4, 0.14), vx(4, 0.3), vx(4, 0.55), vx(4, 0.75)] });   // « Ce qu'on te dit pas » : Noé a enlevé le « ne » (18 h 05), la voix le disait « onnn »
}
SC.push((t) => {
  const s = Q; if (t > s.tA + 0.9) return;
  show($('sbw'), t >= s.s2 - 0.14 && t < s.s4 + 0.3);
  // la barre de recherche arrive sur « la suite » ; à « Ce qu'on ne te dit pas », elle recule et s'efface : la phrase reste seule
  const far = cIO(P(t, s.s4 - 0.14, 0.36)), out = P(t, s.s4 - 0.1, 0.26), dof = far * 6, fop = L(1, 0.38, far) * (1 - out), fz = -560 * far;
  const sb = spring(t - (s.s2 - 0.12), 12, 0.72), tEnd = TYP[4][0], ok = t >= tEnd && far < 0.2;
  at3($('sbar'), 385, 512 + (1 - sb) * 90, fz, (1 - sb) * -40, 0, 0, 1 + 0.022 * bump(t, tEnd, 0.3), t >= s.s2 - 0.12 ? C(sb * 2) * fop : 0, dof);
  const n = typed(TQ(t)); $('sq').textContent = Q1.slice(0, n); $('sq2').textContent = Q2.slice(0, Math.max(0, n - Q1.length));
  S($('scar'), 'opacity', n < 26 || Math.floor(t * 2.2) % 2 ? 1 : 0);
  S($('sbar'), 'borderColor', ok ? '#665dff' : '#fff');
});
