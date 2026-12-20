// Photographie des pages (20/12/2026), lancée après `npm run build`.
//
// Le problème : le site est une application React. Le HTML envoyé contient le texte pour Google
// (bloc `data-seo-prerender`, caché hors de l'écran) et un `<div id="root">` vide. Le visiteur ne
// voit donc rien tant que le code n'est pas téléchargé et exécuté : sur un téléphone, 3,9 à 6,2 s
// avant le contenu principal sur l'article prix (Lighthouse, 20/12/2026 ; Google veut moins de 2,5 s).
//
// La solution : ouvrir chaque page construite dans un navigateur sans écran, attendre qu'elle soit
// dessinée, et recopier ce rendu dans `#root`. Le visiteur voit la page tout de suite ; quand le code
// arrive, `src/main.jsx` remplace la photo par la vraie page, au même endroit, sans saut. Le bloc
// caché pour Google est retiré de ces pages : la photo porte déjà tout le texte, et un seul H1 reste.
//
// Pages photographiées : celles du sitemap, sauf l'accueil (son film et ses variantes téléphone ou
// ordinateur sont choisis par le code au chargement, la photo ne peut pas savoir laquelle montrer).
// Une page qui échoue garde son HTML d'avant : rien ne casse, elle est seulement moins rapide.
// Les scripts de mesure (Google, Meta) sont bloqués pendant la photo : aucune fausse visite.
//
// Local : `npm run build && node scripts/photographier-pages.mjs`. En ligne : étape du déploiement
// (.github/workflows/deploy.yml). Doc : documentation/architecture/landing-page.md, « La photo des pages ».

import { createServer } from 'node:http'
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const racine = fileURLToPath(new URL('..', import.meta.url))
const dist = join(racine, 'dist')
const PORT = 4789

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.json': 'application/json', '.mp4': 'video/mp4',
  '.webm': 'video/webm', '.xml': 'application/xml', '.txt': 'text/plain', '.ico': 'image/x-icon',
}

// Sert dist/ comme GitHub Pages : /chemin/ → /chemin/index.html.
function serveur() {
  return createServer((req, res) => {
    let chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    let fichier = join(dist, chemin)
    if (existsSync(fichier) && statSync(fichier).isDirectory()) fichier = join(fichier, 'index.html')
    if (!existsSync(fichier)) { res.writeHead(404); res.end(); return }
    res.writeHead(200, { 'Content-Type': TYPES[extname(fichier)] || 'application/octet-stream' })
    res.end(readFileSync(fichier))
  }).listen(PORT, '127.0.0.1')
}

function cheminsDuSitemap() {
  const xml = readFileSync(join(dist, 'sitemap.xml'), 'utf-8')
  return [...xml.matchAll(/<loc>https:\/\/noecalmes\.fr([^<]*)<\/loc>/g)].map((m) => m[1]).filter((c) => c !== '/' && c !== '')
}

// Retire le bloc `<div data-seo-prerender …>…</div>` en comptant les div imbriquées.
function retirerBlocCache(html) {
  const debut = html.indexOf('<div data-seo-prerender')
  if (debut < 0) return html
  const balise = /<div\b|<\/div>/g
  balise.lastIndex = debut
  let profondeur = 0
  let m
  while ((m = balise.exec(html))) {
    profondeur += m[0] === '</div>' ? -1 : 1
    if (profondeur === 0) return html.slice(0, debut) + html.slice(m.index + 6)
  }
  return html
}

const BLOQUES = /googletagmanager\.com|google-analytics\.com|facebook\.net|facebook\.com|doubleclick\.net|cloudfunctions\.net|run\.app|cal\.com/

async function principal() {
  let chromium
  try {
    ;({ chromium } = await import('playwright'))
  } catch {
    console.warn('⚠ Photo des pages sautée : Playwright absent. Les pages restent valides, seulement plus lentes à afficher.')
    return
  }
  const srv = serveur()
  const navigateur = await chromium.launch()
  const contexte = await navigateur.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 })
  await contexte.route('**/*', (route) => (BLOQUES.test(route.request().url()) ? route.abort() : route.continue()))

  const chemins = cheminsDuSitemap()
  let ok = 0
  const echecs = []
  for (const chemin of chemins) {
    const fichier = join(dist, chemin, 'index.html')
    if (!existsSync(fichier)) { echecs.push(`${chemin} : fichier absent`); continue }
    const page = await contexte.newPage()
    try {
      await page.goto(`http://127.0.0.1:${PORT}${chemin}`, { waitUntil: 'networkidle', timeout: 30000 })
      await page.waitForFunction(() => document.querySelector('#root h1'), null, { timeout: 15000 })
      await page.waitForTimeout(400)
      const rendu = await page.evaluate(() => document.getElementById('root').innerHTML)
      // Les feuilles de style et le code chargés en cours de route (le morceau de la page, ex. Blog-*.js et
      // Blog-*.css) : sans eux, la photo s'affiche d'abord sans ses styles et saute quand ils arrivent.
      const charges = await page.evaluate(() => ({
        css: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => new URL(l.href).pathname).filter((h) => h.startsWith('/assets/')),
        js: performance.getEntriesByType('resource').map((r) => new URL(r.name).pathname).filter((h) => h.startsWith('/assets/') && h.endsWith('.js')),
      }))
      if (!rendu || rendu.length < 500) throw new Error('rendu vide')
      let html = readFileSync(fichier, 'utf-8')
      if (!html.includes('<div id="root"></div>')) throw new Error('#root introuvable ou déjà rempli')
      html = html.replace('<div id="root"></div>', `<div id="root" data-photo>${rendu}</div>`)
      const enTete = [
        ...charges.css.filter((h) => !html.includes(h)).map((h) => `<link rel="stylesheet" crossorigin href="${h}">`),
        ...charges.js.filter((h) => !html.includes(h)).map((h) => `<link rel="modulepreload" crossorigin href="${h}">`),
      ].join('')
      if (enTete) html = html.replace('</head>', `${enTete}</head>`)
      // Le bloc caché pour Google fait doublon avec la photo (deux H1) : on le retire ici.
      html = retirerBlocCache(html)
      writeFileSync(fichier, html)
      ok++
    } catch (e) {
      echecs.push(`${chemin} : ${e.message.split('\n')[0]}`)
    } finally {
      await page.close()
    }
  }
  await navigateur.close()
  srv.close()
  console.log(`✓ Photo des pages : ${ok} sur ${chemins.length} (accueil exclu)`)
  if (echecs.length) {
    console.warn('⚠ Pages gardées sans photo :')
    for (const e of echecs) console.warn(`  - ${e}`)
  }
}

await principal()
