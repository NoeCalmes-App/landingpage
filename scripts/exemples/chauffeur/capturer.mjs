// Fabrique les deux images de la carte « Chauffeur privé » du carrousel (accueil et page Projets) à partir de
// ecrans.html. Une seule fenêtre de navigateur à la fois, l'une après l'autre.
//
//   node scripts/exemples/chauffeur/capturer.mjs            → écrit dans public/assets/images/apps/exemples/
//   node scripts/exemples/chauffeur/capturer.mjs --essai    → écrit des PNG dans le dossier donné par ESSAI (ou /tmp)
//
// Il faut le réseau : les tuiles de la carte (OpenFreeMap), les polices et MapLibre sont chargés en ligne.

import { createServer } from 'node:http'
import { readFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright'

const ici = fileURLToPath(new URL('.', import.meta.url))
const racine = join(ici, '..', '..', '..')
const essai = process.argv.includes('--essai')
const sortie = essai ? (process.env.ESSAI || '/tmp') : join(racine, 'public/assets/images/apps/exemples')
const PORT = 4791
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' }

// Mêmes dimensions que les images d'avant : rien à changer dans ExemplesMetier.jsx ni dans Projets.jsx.
const ECRANS = [
  { nom: 'chauffeur-ordinateur', ecran: 'bureau', largeur: 1112, hauteur: 635, echelle: 2 },                       // 2224 × 1270
  { nom: 'chauffeur-telephone', ecran: 'telephone', largeur: 393, hauteur: 870, echelle: 3, redimensionner: [915, 2025] },
]

const serveur = createServer((req, res) => {
  const fichier = join(ici, decodeURIComponent(new URL(req.url, 'http://x').pathname))
  if (!fichier.startsWith(ici) || !existsSync(fichier)) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'Content-Type': TYPES[extname(fichier)] || 'application/octet-stream' })
  res.end(readFileSync(fichier))
}).listen(PORT, '127.0.0.1')

mkdirSync(sortie, { recursive: true })
// La carte est dessinée par la carte graphique : sans ces options, le navigateur sans écran ne l'affiche pas.
const navigateur = await chromium.launch({ args: ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] })
try {
  for (const e of ECRANS) {
    const page = await navigateur.newPage({ viewport: { width: e.largeur, height: e.hauteur }, deviceScaleFactor: e.echelle })
    page.on('pageerror', (err) => console.error('  erreur de page :', err.message))
    await page.goto(`http://127.0.0.1:${PORT}/ecrans.html?ecran=${e.ecran}`)
    await page.waitForSelector('body[data-pret="1"]', { timeout: 90000 })
    await page.waitForTimeout(600)
    const png = join(sortie, `${e.nom}.png`)
    await page.screenshot({ path: png, clip: { x: 0, y: 0, width: e.largeur, height: e.hauteur } })
    await page.close()
    if (e.redimensionner) execFileSync('sips', ['-z', String(e.redimensionner[1]), String(e.redimensionner[0]), png], { stdio: 'ignore' })
    if (!essai) {
      execFileSync('cwebp', ['-quiet', '-q', '86', png, '-o', join(sortie, `${e.nom}.webp`)])
      execFileSync('rm', [png])
    }
    console.log('écrit :', join(sortie, `${e.nom}.${essai ? 'png' : 'webp'}`))
  }
} finally {
  await navigateur.close()
  serveur.close()
}
