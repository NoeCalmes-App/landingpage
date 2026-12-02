// node shot.cjs film.html prefix t1 t2 … : une image par instant (t en secondes, ou « s5+0.4 » relatif à un repère)
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const [html, prefix, ...ts] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.log('pageerror', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('console', m.text()); });
  await p.goto('file://' + require('path').resolve(html));
  await p.evaluate(() => window.__ready);
  const Q = await p.evaluate(() => window.__Q);
  if (!ts.length) { console.log(JSON.stringify(Q)); await b.close(); return; }
  for (const raw of ts) {
    const m = raw.match(/^([a-zA-Z]\w*)([+-][\d.]+)?$/);
    const t = m ? Q[m[1]] + (m[2] ? +m[2] : 0) : +raw;
    await p.evaluate((t) => window.__seek(t), t);
    await p.screenshot({ path: `${prefix}_${raw.replace(/[^\w.+-]/g, '')}.jpg`, type: 'jpeg', quality: 80 });
  }
  await b.close();
})();
