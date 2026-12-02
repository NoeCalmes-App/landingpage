// S5 (blanc) : ton idée + ton métier, ton réseau… il ne manque plus que l'application.
const HX = 960, HY = 660;
const NODES = [[-340, -150], [-590, -40], [-410, 170], [-680, 220], [-250, 300], [340, -150], [590, -40], [410, 170], [680, 220], [250, 300]];
DOM('g5', `
  <svg class="abs" id="net5" width="1920" height="1080" viewBox="0 0 1920 1080">${NODES.map(([dx, dy], i) => `<line id="nl${i}" x1="${HX}" y1="${HY}" x2="${HX + dx}" y2="${HY + dy}" stroke="#c9c5fb" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>`).join('')}
    <line id="cn5" x1="800" y1="430" x2="1120" y2="430" stroke="#a59fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 22"/></svg>
  <div class="abs" id="nodes5"></div><div class="abs" id="rays5"></div>
  <div class="t s" id="v1" data-w style="left:340px;width:600px;text-align:center;top:612px;font-size:72px">Ton idée</div>
  <div class="t s" id="v2" data-w style="left:980px;width:600px;text-align:center;top:612px;font-size:72px">Ton métier</div>
  <div class="t ctr" id="v3" data-w style="top:750px;font-size:100px">C'est encore mieux.</div>
  <div class="t ctr" id="v4" data-w style="top:120px;font-size:112px">Tu as déjà un <span class="grad">réseau</span>.</div>
  <div class="t ctr s" id="v5" data-w style="top:86px;font-size:76px">Il ne manque plus que</div>
  <div class="t ctr" id="v6" data-w style="top:172px;font-size:180px"><span class="grad">l'application.</span></div>`);
const nodes5 = NODES.map(() => { DOM('nodes5', `<div class="node">${ico('user')}</div>`); return $('nodes5').lastChild; });
const rays5 = Array.from({ length: 10 }, () => { DOM('rays5', '<div class="abs" style="width:9px;height:36px;margin:-18px 0 0 -4.5px;border-radius:5px;background:#8f88ff"></div>'); return $('rays5').lastChild; });
const t5a = tile('g5', 't5a', [['vi', 'bulb']]), t5b = tile('g5', 't5b', [['wl', 'brief']]), t5s = tile('g5', 't5s', [['da', 'plus']]), t5c = tile('g5', 't5c', [['vi', 'apps']]);
{
  const s = Q;
  sfx('pop', vx2(19, 0.1), { pan: -0.3 }); line('v1', vx2(19, 0.2), vx2(19, 1.05), { pan: -0.3, quiet: 1 });
  sfx('pop', vx2(19, 0.55), { pan: 0.3, f: 1 }); line('v2', vx2(19, 0.65), vx2(19, 1.05), { pan: 0.3, quiet: 1 });
  sfx('snap', vx2(19, 1.25)); line('v3', vx2(19, 1.3), s.s20 - 0.16);
  sfx('move', s.s20 - 0.15);
  line('v4', vx2(20, 0.1), s.s21 - 0.16);
  NODES.forEach((n, i) => sfx('node', vx2(20, 0.5) + i * 0.055 + 0.16, { pan: n[0] / 700, n: i }));
  line('v5', vx2(21, 0.05), s.tD + 0.1, { quiet: 1 });
  sfx('bubble', vx2(21, 0.02));
  line('v6', vx2(21, 0.95), s.tD + 0.15, { quiet: 1 });
  sfx('fill', vx2(21, 0.95));
}
SC.push((t) => {
  const s = Q, on5 = t >= s.s19 - 0.1 && t < s.tD + 0.75; show($('g5'), on5); if (!on5) return;
  // l'idée et le métier s'attirent, puis se collent
  const sn = P(t, vx2(19, 1.1), 0.3), snp = 1 - Math.pow(1 - sn, 3) + 0.12 * Math.sin(Math.PI * sn);
  const hub = cIO(P(t, s.s20 - 0.15, 0.6)), gone = backIn(P(t, s.s21 - 0.12, 0.24), 1.5);
  const half = L(L(320, 140, snp), 61, hub), py = L(430, HY, hub), psc = L(2.3, 1, hub) * (1 + 0.08 * bump(t, vx2(19, 1.25), 0.3)) * (1 - gone);
  at(t5a, 960 - half, py, psc * pop(t, vx2(19, 0.1), null, { k: 11, z: 0.5 }), 0, 1);
  at(t5b, 960 + half, py, psc * pop(t, vx2(19, 0.55), null, { k: 11, z: 0.5 }), 0, 1);
  const cn = $('cn5'), cv = C(P(t, vx2(19, 0.75), 0.2)) * (1 - P(t, vx2(19, 1.05), 0.12)); show(cn, cv > 0.01); S(cn, 'opacity', cv.toFixed(3)); S(cn, 'stroke-dashoffset', f2(-t * 60));
  rays5.forEach((r, i) => {
    const p = P(t, vx2(19, 1.28), 0.5), a = (i / 10) * Math.PI * 2, d = L(170, 290, eOut(p));
    at(r, 960 + Math.cos(a) * d * 1.5, 430 + Math.sin(a) * d * 1.0, p > 0 && p < 1 ? 1 : 0, (Math.atan2(Math.sin(a) * 1.0, Math.cos(a) * 1.5) * 180) / Math.PI + 90, Math.sin(Math.PI * p));
  });
  // le réseau : dix personnes autour
  const nOn = t >= vx2(20, 0.4); show($('net5'), t >= vx2(19, 0.6)); show($('nodes5'), nOn);
  const fillT = vx2(21, 0.95);
  NODES.forEach(([dx, dy], i) => {
    const a = vx2(20, 0.5) + i * 0.055, lp = cIO(P(t, a, 0.3)), ln = $('nl' + i);
    S(ln, 'stroke-dashoffset', (1 - lp).toFixed(4)); S(ln, 'display', lp > 0 ? '' : 'none');
    const pulse = bump(t, fillT + 0.1 + i * 0.03, 0.4);
    S(ln, 'stroke', pulse > 0.3 ? '#8f88ff' : '#c9c5fb');
    if (nOn) at(nodes5[i], HX + dx, HY + dy + Math.sin(t * 1.4 + i * 1.7) * 5, 1.2 * pop(t, a + 0.22, null, { k: 13, z: 0.5 }) * (1 + 0.16 * pulse), 0, 1);
  });
  // la case vide… puis l'application
  const ir = P(t, s.tD, 0.46);
  const sv = pop(t, vx2(21, 0.02), null, { k: 12, z: 0.55 }) * (1 - P(t, fillT, 0.12));
  at(t5s, HX, HY, 1.7 * sv * (1 + 0.04 * Math.sin(t * 7)), 0, 1);
  const av = pop(t, fillT, null, { k: 10, z: 0.42 });
  at(t5c, HX, HY, L(1.7 * av, 36, ir * ir * ir), 0, 1);
  t5c.querySelector('svg').style.opacity = (1 - P(t, s.tD, 0.12)).toFixed(3);
  // une fois l'écran rempli, l'application se fond dans le fond violet
  const cov = t > s.tD + 0.43; ['net5', 'nodes5', 'v5', 'v6'].forEach((id) => { if (cov) show($(id), false); });
  if (cov) S(t5c, 'opacity', (1 - P(t, s.tD + 0.44, 0.26)).toFixed(3));
});
