// usage : node lignes.cjs film.html  -> chaque texte à l'écran : quand il entre, quand il sort, et ce que dit la voix à ce moment
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const logs = []; p.on('console', (m) => logs.push(m.type() + ' ' + m.text())); p.on('pageerror', (e) => logs.push('ERREUR ' + e.message));
  await p.goto('file://' + require('path').resolve(process.argv[2])); await p.waitForTimeout(3000);
  const r = await p.evaluate(() => ({ end: window.__END, Q: window.__Q, ln: window.__LN.map((l) => ({ id: l.id, tin: l.tin, tout: l.tout, hl: l.o.hl, at: l.o.at, txt: document.getElementById(l.id).textContent.trim() })), voix: window.__VOIX }));
  const dit = (t0, t1) => { if (!r.voix) return ''; const out = []; for (let n = 1; n <= 27; n++) for (const [m, a, e] of r.voix.mots[n]) if (e > t0 && a < t1) out.push(m); return out.join(' '); };
  console.log('fin du film :', r.end, '· tA', r.Q.tA.toFixed(2), 'tB', r.Q.tB.toFixed(2), 'tC', r.Q.tC.toFixed(2), 'tD', r.Q.tD.toFixed(2));
  for (const l of r.ln.sort((a, b) => a.tin - b.tin)) {
    const out = l.tout == null ? r.end : l.tout;
    console.log(`${l.id.padEnd(4)} ${l.tin.toFixed(2).padStart(6)} -> ${out.toFixed(2).padStart(6)} (${(out - l.tin).toFixed(2)} s)${l.hl != null ? ' surligné ' + l.hl.toFixed(2) : ''} | « ${l.txt} » | voix : ${dit(l.tin, out)}`);
  }
  if (logs.length) console.log(logs.join('\n'));
  await b.close();
})();
