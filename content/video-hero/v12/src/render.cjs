// node render.cjs film.html outDir fps sub shutter workerIndex workerCount   (env F0, F1 : plage d'images)
// Écrit outDir/FFFFF_JJ.jpg (image, sous-image). Les sous-images sont moyennées ensuite (flou de mouvement).
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs');
(async () => {
  const [html, outDir, fps, sub, shutter, wi, wc] = process.argv.slice(2);
  const F = +fps, SUB = +sub, SH = +shutter, W = +wi, WC = +wc;
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.log('pageerror', e.message));
  await p.goto('file://' + require('path').resolve(html));
  await p.evaluate(() => window.__ready);
  const total = Math.round((await p.evaluate(() => window.__END)) * F);
  const F0 = process.env.F0 ? +process.env.F0 : 0, F1 = process.env.F1 ? +process.env.F1 : total;
  let done = 0; const t0 = Date.now();
  for (let f = W; f < total; f += WC) {
    if (f < F0 || f >= F1) continue;
    for (let j = 0; j < SUB; j++) {
      await p.evaluate((t) => window.__seek(t), (f + (j * SH) / SUB) / F);
      await p.screenshot({ path: `${outDir}/${String(f).padStart(5, '0')}_${String(j).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 93 });
    }
    if (++done % 150 === 0) console.log(`w${W}: ${done} images, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  await b.close();
  console.log(`w${W} : ${done} images en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
})();
