// node sfx.cjs film.html sortie.json : la liste des bruitages déclarés par le film, et ses repères
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const [html, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + require('path').resolve(html)); await p.evaluate(() => window.__ready);
  const d = await p.evaluate(() => ({ end: window.__END, cues: window.__Q, events: window.__SFX }));
  require('fs').writeFileSync(out, JSON.stringify(d)); console.log(d.events.length, 'bruitages, fin', d.end);
  await b.close();
})();
