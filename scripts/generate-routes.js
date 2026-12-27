import { readFileSync, mkdirSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
// Les adresses de l'espace documents viennent de leur source unique — jamais
// recopiees ici. `routesDocuments.js` est du JS pur, sans JSX ni image : Node
// le lit tel quel, comme le navigateur.
import { AUDIT_APP_EN_LIGNE } from '../src/audit-app/enLigne.js'
import { ROUTE_APP_WEB, ROUTES_GUIDES, ROUTES_GUIDES_WEB, ANCIENNES_ROUTES_GUIDES } from '../src/routesDocuments.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')
const baseHtml = readFileSync(join(distDir, 'index.html'), 'utf-8')

// Chemins de toutes les pages ecrites, pour le controle de liens en fin de script.
const pagesGenerees = []

// URLs indexables, pour la generation du sitemap. Une page noindex (mentions,
// maquettes, routes legacy) n'y entre jamais : declarer dans le sitemap une URL
// qu'on demande a Google d'ignorer est contradictoire, et Search Console le
// remonte en avertissement.
const urlsSitemap = []
function declarerSitemap(path, { priority, changefreq, lastmod }) {
  urlsSitemap.push({ loc: urlPublique(path), priority, changefreq, lastmod })
}

// Date du build, pour les pages dont le contenu suit le code.
const dateBuild = new Date().toISOString().slice(0, 10)

// URL publique d'un chemin — TOUJOURS avec la barre finale.
//
// POURQUOI, et c'est la correction du 8 août 2026 : ces pages sont écrites en
// `chemin/index.html`, donc GitHub Pages les sert à l'adresse `/chemin/` et
// répond à `/chemin` (sans barre) par une redirection 301. Or la canonique et
// le sitemap disaient `/chemin` : Google suivait le sitemap → redirection →
// lisait la page → la canonique le renvoyait sur `/chemin` → redirection à
// nouveau. Une canonique qui pointe sur une URL qui redirige vers la page
// elle-même = « Erreur liée à des redirections » dans Search Console. C'est ce
// qui a tenu 27 pages (dont /audit-app et tout le blog) HORS de Google de
// mars à août, pendant que le site marchait parfaitement pour les humains.
//
// La règle est donc : canonique = l'URL EXACTE que le serveur sert en 200,
// barre comprise. Toute nouvelle URL absolue écrite ici doit passer par cette
// fonction.
function urlPublique(path) {
  if (path === '/' || path === '') return 'https://noecalmes.fr/'
  return `https://noecalmes.fr${path}/`
}

// ─── Meta des pages SEO : source unique ──────────────────────────────────────
//
// Meme regle que pour les articles : les title/description de /expertise,
// /creation-application-mobile et /faq sont lus depuis `src/PagesSeo.jsx`
// (les appels a `appliquerMeta`). Les redefinir ici les ferait diverger du
// DOM rendu, qui est la version que Google indexe.
// Corps COMPLET des articles, lu depuis `src/Blog.jsx`.
//
// POURQUOI (10/09/2026) : les robots des IA generatives (GPTBot d'OpenAI,
// ClaudeBot d'Anthropic, PerplexityBot) n'executent PAS le JavaScript. Une
// etude Vercel/MERJ sur des centaines de millions de requetes n'a releve aucune
// execution de JS cote client par un seul de ces robots : ils telechargent
// parfois les fichiers .js, ils ne les lancent jamais.
//
// Consequence mesuree sur ce site avant correction : un article de 2 044 mots
// avec 12 sections n'exposait que 165 mots et ZERO <h2> dans le HTML servi.
// Google, qui rend le JavaScript, voyait l'article entier ; ChatGPT, Claude et
// Perplexity voyaient un resume de 165 mots. Un facteur 12.
//
// Le corps complet est donc desormais servi dans le <noscript>, qui est
// l'emplacement prevu pour ca et qui n'introduit aucun texte masque.
function lireContenuArticles() {
  const blog = readFileSync(join(__dirname, '..', 'src', 'Blog.jsx'), 'utf-8')
  const corps = blog.split('export const ARTICLES_LIES')[0]
  const parSlug = {}

  const positions = [...corps.matchAll(/^    slug: '([^']+)',$/gm)]
  for (let i = 0; i < positions.length; i += 1) {
    const slug = positions[i][1]
    const debut = positions[i].index
    const fin = i + 1 < positions.length ? positions[i + 1].index : corps.length
    const morceau = corps.slice(debut, fin)

    const m = morceau.match(/\n    content: `([\s\S]*?)`,\n/)
    if (m) parSlug[slug] = m[1].trim()
  }
  return parSlug
}

// FAQ propre a chaque article, lue depuis `src/Blog.jsx`.
//
// POURQUOI : une FAQ par article capte des requetes longue traine que le corps
// du texte ne couvre pas, et rend la page eligible aux resultats enrichis. Le
// balisage doit correspondre EXACTEMENT aux questions affichees, donc il est
// genere depuis la meme source que l'affichage, jamais reecrit a la main.
function lireFaqArticles() {
  const blog = readFileSync(join(__dirname, '..', 'src', 'Blog.jsx'), 'utf-8')
  const corps = blog.split('export const ARTICLES_LIES')[0]
  const parSlug = {}

  const positions = [...corps.matchAll(/^    slug: '([^']+)',$/gm)]
  for (let i = 0; i < positions.length; i += 1) {
    const slug = positions[i][1]
    const debut = positions[i].index
    const fin = i + 1 < positions.length ? positions[i + 1].index : corps.length
    const morceau = corps.slice(debut, fin)

    const blocFaq = morceau.match(/\n    faq: \[([\s\S]*?)\n    \],/)
    if (!blocFaq) continue

    const items = []
    const motif = /\{ q: "((?:[^"\\]|\\.)*)", a: "((?:[^"\\]|\\.)*)" \}/g
    for (const m of blocFaq[1].matchAll(motif)) {
      items.push({
        q: m[1].replace(/\\(["'])/g, '$1'),
        a: m[2].replace(/\\(["'])/g, '$1'),
      })
    }
    if (items.length) parSlug[slug] = items
  }
  return parSlug
}

// Fichiers qui declarent des meta de page via `appliquerMeta`. Chaque page a
// exactement un endroit ou son titre est ecrit.
const SOURCES_META = [
  ['src', 'PagesSeo.jsx'],
  ['src', 'MonHistoire.jsx'],   // /mon-histoire (16/12/2026)
  ['src', 'Projets.jsx'],
  ['src', 'audit-app', 'AuditApp.jsx'],
  ['src', 'Blog.jsx'],   // index /blog (les articles passent par lireMetaArticles)
  ['src', 'Quiz.jsx'],   // hub /quiz (les quizz ont un path en gabarit, non capte)
]

function lireMetaPagesSeo() {
  const motif = /appliquerMeta\(\{\s*path: '([^']+)',\s*title: "((?:[^"\\]|\\.)*)",\s*description: "((?:[^"\\]|\\.)*)",(?:\s*ogImage: '([^']+)',)?(?:\s*ogImageAlt: "((?:[^"\\]|\\.)*)",)?/g
  const meta = {}
  for (const parties of SOURCES_META) {
    const src = readFileSync(join(__dirname, '..', ...parties), 'utf-8')
    for (const m of src.matchAll(motif)) {
      meta[m[1]] = { title: m[2].replace(/\\(["'])/g, '$1'), description: m[3].replace(/\\(["'])/g, '$1') }
      if (m[4]) meta[m[1]].ogImage = m[4]
      if (m[5]) meta[m[1]].ogImageAlt = m[5].replace(/\\(["'])/g, '$1')
    }
  }
  if (!Object.keys(meta).length) throw new Error('Aucune meta lue depuis les sources de PagesSeo')
  return meta
}

// Profils de la page /a-propos (PROFILS de src/PagesSeo.jsx).
function lireProfils() {
  const src = readFileSync(join(__dirname, '..', 'src', 'PagesSeo.jsx'), 'utf-8')
  const bloc = src.match(/const PROFILS = \[([\s\S]*?)\n\]/)
  if (!bloc) throw new Error('PROFILS introuvable dans src/PagesSeo.jsx')
  const items = [...bloc[1].matchAll(/nom: '([^']+)',\s*url: '([^']+)'/g)].map((m) => ({ nom: m[1], url: m[2] }))
  if (!items.length) throw new Error('Aucun profil lu dans PROFILS')
  return items
}

// Annuaires de src/Projets.jsx (ANNUAIRES), pour la ligne « Référencé sur ».
function lireAnnuaires() {
  const src = readFileSync(join(__dirname, '..', 'src', 'Projets.jsx'), 'utf-8')
  const bloc = src.match(/export const ANNUAIRES = \[([\s\S]*?)\n\]/)
  if (!bloc) throw new Error('ANNUAIRES introuvable dans src/Projets.jsx')
  const items = []
  for (const m of bloc[1].matchAll(/nom: '([^']+)',\s*url: '([^']+)'/g)) items.push({ nom: m[1], url: m[2] })
  if (!items.length) throw new Error('Aucun annuaire lu dans ANNUAIRES')
  return items
}

// Questions/reponses de la page /faq, pour le balisage FAQPage.
function lireFaq() {
  const src = readFileSync(join(__dirname, '..', 'src', 'faqItems.js'), 'utf-8')
  const bloc = src.match(/export const FAQ_ITEMS = \[([\s\S]*?)\n\]/)
  if (!bloc) throw new Error('FAQ_ITEMS introuvable dans src/faqItems.js')
  const motif = /q: (?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'),\s*\n\s*a: (?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'),/g
  const items = []
  for (const m of bloc[1].matchAll(motif)) {
    items.push({
      q: (m[1] ?? m[2]).replace(/\\(["'])/g, '$1'),
      a: (m[3] ?? m[4]).replace(/\\(["'])/g, '$1'),
    })
  }
  if (!items.length) throw new Error('Aucune question lue dans FAQ_ITEMS')
  return items
}

// ─── Corps complet des pages hors blog, pour les robots sans JavaScript ──────
//
// Le correctif GEO du 10/09/2026 n'avait ete applique qu'aux articles de blog.
// L'audit du 21/09 a mesure ce que les pages commerciales servaient vraiment :
// 85 mots pour l'accueil, 94 pour /expertise/, 65 pour /faq/, la ou Google en
// voit respectivement 522, 811 et 727. Google rend le JavaScript, donc rien ne
// changeait pour lui. Les moteurs de reponse (GPTBot, ClaudeBot,
// PerplexityBot) ne le rendent pas et ne voyaient presque rien.
//
// Regle de construction : ces corps sont DERIVES des sources React, jamais
// reecrits a la main. Une divergence entre la page et son pre-rendu est donc
// impossible, contrairement aux meta qui vivaient en double et avaient diverge
// sur 6 articles sur 17 en aout.

const BALISES_BLOC = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'li', 'div', 'section', 'article', 'header', 'footer', 'ul', 'ol', 'br', 'td', 'th', 'tr', 'blockquote', 'aside', 'nav', 'button'])

// Les entites ecrites dans le JSX (&nbsp;, &apos;, &amp;...) arrivent telles quelles dans le texte extrait. Sans
// ce decodage, `echapper` les echappait une seconde fois et les robots lisaient « d'euros&nbsp;: » en toutes lettres
// (12 fois sur l'accueil, vu le 11/10/2026). &amp; en dernier, pour ne pas decoder deux fois.
const ENTITES = { nbsp: '\u00a0', apos: "'", quot: '"', lt: '<', gt: '>', rsquo: '’', lsquo: '‘', laquo: '«', raquo: '»', hellip: '…', ndash: '–', mdash: '—', eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç' }
const decoderEntites = (t) => t
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (tout, nom) => (nom !== 'amp' && ENTITES[nom] !== undefined ? ENTITES[nom] : tout))
  .replace(/&amp;/g, '&')

// Ne garde que le texte situe ENTRE deux balises. Les accolades du corps de
// fonction ne peuvent donc pas etre confondues avec des expressions JSX : un
// fragment qui en contient encore apres nettoyage est ecarte.
function texteDuComposant(source, nom) {
  const sansCommentaires = source
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/^[ \t]*\/\/.*$/gm, ' ')

  const debut = sansCommentaires.indexOf(`export function ${nom}(`) >= 0
    ? sansCommentaires.indexOf(`export function ${nom}(`)
    : sansCommentaires.indexOf(`function ${nom}(`)
  if (debut < 0) return []

  const suite = sansCommentaires.slice(debut)
  const apres = suite.slice(50).search(/\n(?:export )?function |\nexport const |\nconst [A-Z][A-Z_]/)
  const bloc = apres > 0 ? suite.slice(0, apres + 50) : suite

  const morceaux = []
  const motif = /<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g
  let pos = 0
  let m
  let premiere = true
  while ((m = motif.exec(bloc)) !== null) {
    if (!premiere) {
      const net = bloc.slice(pos, m.index).replace(/\{[^{}]*\}/g, ' ')
      if (!net.includes('{') && !net.includes('}') && net.trim()) {
        morceaux.push({ t: 'texte', v: net })
      }
    }
    premiere = false
    morceaux.push({ t: 'balise', nom: m[1].toLowerCase() })
    pos = motif.lastIndex
  }

  const paras = []
  let courant = ''
  // Un composant contient aussi du code entre ses balises : retours anticipes,
  // conditions, appels de fonction. Sans ce filtre, `if (page === 'x') return`
  // se retrouvait dans le texte servi aux robots.
  const ressembleADuCode = (p) => /\breturn\b|=>|===|!==|\bif\s*\(|\bconst\b|\blet\b|&&|\|\||\)\s*$|^\s*\)/.test(p)

  const pousser = () => {
    const p = decoderEntites(courant.replace(/\s+/g, ' ').trim())
    if (p.split(' ').length >= 5 && /[a-zàéèêîôûç]/i.test(p) && !ressembleADuCode(p)) paras.push(p)
    courant = ''
  }
  for (const x of morceaux) {
    if (x.t === 'texte') courant += x.v
    else if (BALISES_BLOC.has(x.nom)) pousser()
  }
  pousser()

  // La landing porte des variantes mobile et desktop du meme texte, et des
  // libelles de bouton repetes. Servis tels quels aux robots, ils ressemblent
  // a du bourrage de mots-cles. On ne garde que la premiere occurrence.
  const vus = new Set()
  return paras.filter((p) => {
    const cle = p.toLowerCase().replace(/[^a-zà-ÿ0-9]/g, '')
    if (vus.has(cle)) return false
    vus.add(cle)
    return true
  })
}

// Les cinq etapes de /creation-application-mobile/ sont rendues par un .map(),
// donc leur texte vit dans le tableau et non dans le JSX.
// Lignes du devis de src/PagesSeo.jsx (LIGNES_DEVIS), pour /second-avis-devis-application-mobile : le tableau est
// rendu par un .map(), que le lecteur de composant ne voit pas.
function lireLignesDevis() {
  const src = readFileSync(join(__dirname, '..', 'src', 'PagesSeo.jsx'), 'utf-8')
  const bloc = src.match(/const LIGNES_DEVIS = \[([\s\S]*?)\n\]/)
  if (!bloc) throw new Error('LIGNES_DEVIS introuvable dans src/PagesSeo.jsx')
  const motif = /ligne: '((?:[^'\\]|\\.)*)', dit: '((?:[^'\\]|\\.)*)'/g
  const lignes = [...bloc[1].matchAll(motif)].map((m) => ({ ligne: m[1].replace(/\\'/g, "'"), dit: m[2].replace(/\\'/g, "'") }))
  if (!lignes.length) throw new Error('Aucune ligne lue dans LIGNES_DEVIS')
  return lignes
}

function lireEtapes() {
  const src = readFileSync(join(__dirname, '..', 'src', 'PagesSeo.jsx'), 'utf-8')
  const bloc = src.match(/const ETAPES = \[([\s\S]*?)\n\]/)
  if (!bloc) throw new Error('ETAPES introuvable dans src/PagesSeo.jsx')
  const motif = /titre: (?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"),\s*\n\s*texte: (?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'),/g
  const etapes = []
  for (const m of bloc[1].matchAll(motif)) {
    etapes.push({
      titre: (m[1] ?? m[2]).replace(/\\(["'])/g, '$1'),
      texte: (m[3] ?? m[4]).replace(/\\(["'])/g, '$1'),
    })
  }
  if (!etapes.length) throw new Error('Aucune etape lue dans ETAPES')
  return etapes
}

const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Le premier paragraphe extrait est le <h1> de la page : il est retire ici,
// car le pre-rendu pose deja son propre <h1> a partir de `heading`. Sans ca,
// tout agent sans JavaScript verrait deux titres de niveau 1.
function corpsDepuisComposant(fichier, nom, { garderPremier = false } = {}) {
  const src = readFileSync(join(__dirname, '..', 'src', fichier), 'utf-8')
  const paras = texteDuComposant(src, nom)
  if (!paras.length) throw new Error(`Aucun texte lu dans le composant ${nom} de src/${fichier} : la lecture a probablement casse`)
  // Le titre de la nouvelle page d'accueil (27/11/2026) est coupé par des <br> en morceaux de moins de cinq mots,
  // que le lecteur écarte : son premier paragraphe n'est donc pas le <h1>, on le garde.
  return paras.slice(garderPremier ? 0 : 1).map((p) => `<p>${echapper(p)}</p>`).join('')
}

// Les avis clients sont des images (les visuels de Noé) : leur contenu est dans le texte `alt` de chacune, que ce
// lecteur sert aux robots, un paragraphe par avis. Un `alt` par image, entre guillemets doubles.
function altDesImages(fichier) {
  const src = readFileSync(join(__dirname, '..', 'src', fichier), 'utf-8')
  const alts = [...src.matchAll(/\balt="([^"]{20,})"/g)].map((m) => decoderEntites(m[1]))
  if (!alts.length) throw new Error(`Aucun texte alt lu dans src/${fichier} : la lecture a probablement casse`)
  return alts.map((a) => `<p>${echapper(a)}</p>`).join('')
}

// L'accueil : son corps vit dans le composant App de src/App.jsx, plus les avis clients, qui vivent dans
// src/AvisClients.jsx depuis le 11/10/2026 (partagés avec /projets). Ils sont ajoutés à la fin du texte : le
// lecteur ne voit pas le contenu d'une balise <AvisClients />.
// Puis les avis Trustpilot (src/avisTrustpilot.json, 11/11/2026) : un paragraphe par avis, avec le lien vers la fiche.
function avisTrustpilotHtml() {
  const { url, avis } = JSON.parse(readFileSync(join(__dirname, '..', 'src', 'avisTrustpilot.json'), 'utf-8'))
  if (!avis.length) throw new Error('Aucun avis dans src/avisTrustpilot.json')
  return `<p>Avis vérifiés sur <a href="${url}">Trustpilot</a> :</p>`
    + avis.map((a) => `<p>${echapper(a.titre)}. « ${echapper(a.extrait)} » ${echapper(a.prenom)}, ${echapper(a.role)}, 5 étoiles sur 5.</p>`).join('')
}
// L'ACCUEIL (27/11/2026) : src/Accueil.jsx. Le texte servi aux robots et la FAQ balisée viennent de ce fichier, jamais
// d'un accueil que le visiteur ne voit pas. L'ancien accueil (dans App.jsx) est supprimé.

// Une chaîne JavaScript entre guillemets simples ou doubles, lue telle qu'écrite dans le source.
const CHAINE_JS = `(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)")`
const litteralJs = (simple, double) => (simple ?? double)
  .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/\\(['"\\])/g, '$1')

// Les tableaux de la nouvelle page (étapes, engagements, questions) sont rendus par des .map() : leur texte vit
// hors du JSX, le lecteur de composant ne le voit pas. Lus ici, depuis le fichier, jamais recopiés.
function lireTableauAccueil(nomTableau, cleA, cleB) {
  const src = readFileSync(join(__dirname, '..', 'src', 'Accueil.jsx'), 'utf-8')
  const bloc = src.match(new RegExp(`const ${nomTableau} = \\[([\\s\\S]*?)\\n\\]`))
  if (!bloc) throw new Error(`${nomTableau} introuvable dans src/Accueil.jsx`)
  const motif = new RegExp(`${cleA}: ${CHAINE_JS},\\s*${cleB}: ${CHAINE_JS}`, 'g')
  const lignes = [...bloc[1].matchAll(motif)].map((m) => [litteralJs(m[1], m[2]), litteralJs(m[3], m[4])])
  if (!lignes.length) throw new Error(`Rien lu dans ${nomTableau} de src/Accueil.jsx`)
  return lignes
}
const questionsAccueil = lireTableauAccueil('QUESTIONS', 'q', 'a').map(([q, a]) => ({ q, a }))

const corpsSeoAccueil = corpsDepuisComposant('Accueil.jsx', 'Accueil', { garderPremier: true })
  + lireTableauAccueil('ETAPES', 'titre', 'texte').map(([t, x]) => `<h2>${echapper(t)}</h2><p>${echapper(x)}</p>`).join('')
  + lireTableauAccueil('ENGAGEMENTS', 'titre', 'texte').map(([t, x]) => `<p><strong>${echapper(t)}.</strong> ${echapper(x)}</p>`).join('')
  + questionsAccueil.map(({ q, a }) => `<h2>${echapper(q)}</h2><p>${echapper(a)}</p>`).join('')
  + altDesImages('AvisClients.jsx') + avisTrustpilotHtml()

const corpsSeoPages = {
  '/expertise': corpsDepuisComposant('PagesSeo.jsx', 'PageExpertise'),
  '/creation-application-mobile':
    corpsDepuisComposant('PagesSeo.jsx', 'PageMethode')
    + lireEtapes().map((e) => `<h2>${echapper(e.titre)}</h2><p>${echapper(e.texte)}</p>`).join(''),
  // /projets : les etudes de cas sont ecrites en JSX, donc derivees ici comme
  // les autres pages (les cartes du haut vivent dans un tableau JS, hors corps).
  // Les liens « Référencé sur » sont lus depuis ANNUAIRES : le robot d'un
  // annuaire qui demande un lien retour doit trouver l'URL dans le HTML servi.
  '/projets':
    corpsDepuisComposant('Projets.jsx', 'Projets')
    + avisTrustpilotHtml()
    + `<p>Référencé sur ${lireAnnuaires().map((a) => `<a href="${a.url}">${echapper(a.nom)}</a>`).join(' · ')}</p>`,
  // /mon-histoire (16/12/2026) : l'histoire de Noe est ecrite en JSX dans sa propre page, lue ici comme les autres.
  '/mon-histoire': corpsDepuisComposant('MonHistoire.jsx', 'PageMonHistoire'),
  // Les profils vivent dans le tableau PROFILS (hors corps JSX) : ajoutes ici
  // pour que les robots sans JavaScript voient aussi les liens d'identite.
  '/a-propos':
    corpsDepuisComposant('PagesSeo.jsx', 'PageAPropos')
    + `<ul>${lireProfils().map((p) => `<li><a href="${p.url}">${echapper(p.nom)}</a></li>`).join('')}</ul>`,
  '/application-mobile-sur-mesure': corpsDepuisComposant('PagesSeo.jsx', 'PageSurMesure'),
  '/application-web-sur-mesure': corpsDepuisComposant('PagesSeo.jsx', 'PageWebSurMesure'),
  '/refonte-application-mobile': corpsDepuisComposant('PagesSeo.jsx', 'PageRefonte'),
  '/refonte-application-web': corpsDepuisComposant('PagesSeo.jsx', 'PageRefonteWeb'),
  '/second-avis-devis-application-mobile':
    corpsDepuisComposant('PagesSeo.jsx', 'PageSecondAvis')
    + `<ul>${lireLignesDevis().map((l) => `<li>${echapper(l.ligne)} : ${echapper(l.dit)}</li>`).join('')}</ul>`,
  '/faq':
    corpsDepuisComposant('PagesSeo.jsx', 'PageFaq')
    + lireFaq().map((f) => `<h2>${echapper(f.q)}</h2><p>${echapper(f.a)}</p>`).join(''),
}

// ─── Meta des articles : source unique ───────────────────────────────────────
//
// Les titres et descriptions des articles vivaient en DOUBLE : dans
// `src/Blog.jsx` (applique par React a l'hydratation) et ici (ecrit dans le
// HTML servi). Les deux ont diverge sur 6 articles sur 17. Google executant le
// JavaScript, c'est la version de Blog.jsx qui gagnait, et des titres
// raccourcis exprès ici etaient re-rallonges au rendu, donc tronques dans les
// resultats de recherche.
//
// `src/Blog.jsx` est desormais la seule source de verite pour metaTitle et
// description. Ce script ne garde que la copie du pre-rendu (heading, content),
// qui n'existe nulle part ailleurs.
const LIMITE_META_TITRE = 65
const LIMITE_DESCRIPTION = 155

function lireMetaArticles() {
  const blog = readFileSync(join(__dirname, '..', 'src', 'Blog.jsx'), 'utf-8')
  const corps = blog.split('export const ARTICLES_LIES')[0]
  const chaine = "(\"(?:[^\"\\\\]|\\\\.)*\"|'(?:[^'\\\\]|\\\\.)*')"
  const motif = new RegExp(
    `slug: '([^']+)',\\s*\\n\\s*title: ${chaine},\\s*\\n\\s*metaTitle: ${chaine},\\s*\\n\\s*description: ${chaine},\\s*\\n\\s*date: '([^']+)',(?:\\s*\\n\\s*dateMaj: '([^']+)',)?`,
    'g'
  )
  const litteral = (v) => v.slice(1, -1).replace(/\\(['"])/g, '$1')

  const meta = {}
  for (const m of corps.matchAll(motif)) {
    meta[m[1]] = {
      title: litteral(m[3]),
      description: litteral(m[4]),
      heading: litteral(m[2]),
      date: m[5],
      // Date de la derniere mise a jour de fond, si l'article a ete enrichi.
      dateMaj: m[6],
    }
  }
  if (!Object.keys(meta).length) throw new Error('Aucun article lu depuis src/Blog.jsx')
  return meta
}

// Les limites ne sont pas cosmetiques : au-dela, Google tronque le titre ou la
// description dans les resultats, et le message d'accroche saute.
// `finalCta` decide vers quoi pointent les DEUX appels a l'action de l'article
// (celui du milieu et celui de fin) :
//
//   'audit'    -> /audit-app, qui demande « decris ton idee d'application »
//   'whatsapp' -> conversation directe
//
// Le champ etait facultatif, et son absence tombait silencieusement dans la
// branche WhatsApp. Six articles a forte intention d'achat y sont restes des
// mois sans que ca se voie. Il est desormais obligatoire et explicite : mieux
// vaut un build qui echoue qu'un appel a l'action qui parle d'« idee » a
// quelqu'un dont l'application est deja en ligne.
function verifierAppelsAction(slugsPublies) {
  const blog = readFileSync(join(__dirname, '..', 'src', 'Blog.jsx'), 'utf-8')
  const corps = blog.split('export const ARTICLES_LIES')[0]
  const positions = [...corps.matchAll(/^    slug: '([^']+)',$/gm)]
  const erreurs = []

  for (let i = 0; i < positions.length; i += 1) {
    const slug = positions[i][1]
    if (!slugsPublies.includes(slug)) continue
    const fin = i + 1 < positions.length ? positions[i + 1].index : corps.length
    const morceau = corps.slice(positions[i].index, fin)
    const m = morceau.match(/finalCta: '([^']+)'/)

    if (!m) {
      erreurs.push(`« ${slug} » n'a pas de champ finalCta.`)
    } else if (!['audit', 'whatsapp'].includes(m[1])) {
      erreurs.push(`« ${slug} » : finalCta vaut '${m[1]}', attendu 'audit' ou 'whatsapp'.`)
    }
  }

  if (erreurs.length) {
    console.error('\n✗ Appels a l\'action mal declares :')
    for (const e of erreurs) console.error(`  - ${e}`)
    console.error("\n'audit' si le lecteur n'a PAS encore d'application (l'audit valide une idee).")
    console.error("'whatsapp' si son application existe deja (reprise, evolution, monetisation).\n")
    process.exit(1)
  }
  console.log(`✓ Appels a l'action : ${slugsPublies.length} articles avec une cible explicite`)
}

// Un article present dans BLOG_ARTICLES mais absent de `blogRoutes` n'a PAS de
// page generee, alors que l'index du blog le liste et pointe vers son URL.
// Resultat : un lien en dur, depuis une page indexee, vers une 404.
//
// C'est le scenario « j'ai ajoute l'article et oublie la route ». Il passait au
// vert avant le 20/08/2026 : le build ne verifiait que le sens inverse (une
// route sans article), pas celui-ci, qui est pourtant le plus frequent.
function verifierArticlesPublies(meta, slugsPublies) {
  const orphelins = Object.keys(meta).filter((slug) => !slugsPublies.includes(slug))
  if (!orphelins.length) return

  console.error('\n✗ Articles presents dans BLOG_ARTICLES mais jamais publies :')
  for (const slug of orphelins) {
    console.error(`  - « ${slug} » : l'index du blog pointerait vers /blog/${slug}/, qui renverrait une 404.`)
  }
  console.error('\nAjoute la route correspondante dans le tableau `blogRoutes` de ce fichier')
  console.error('(seulement path, heading et content), ou retire l\'article de BLOG_ARTICLES.\n')
  process.exit(1)
}

function verifierLongueurs(meta, slugsPublies) {
  const erreurs = []

  for (const slug of slugsPublies) {
    const m = meta[slug]
    if (!m) {
      erreurs.push(`« ${slug} » est une route publiee mais n'existe pas dans src/Blog.jsx.`)
      continue
    }
    if (m.title.length > LIMITE_META_TITRE) {
      erreurs.push(`« ${slug} » : metaTitle de ${m.title.length} caracteres (max ${LIMITE_META_TITRE}).`)
    }
    if (m.description.length > LIMITE_DESCRIPTION) {
      erreurs.push(`« ${slug} » : description de ${m.description.length} caracteres (max ${LIMITE_DESCRIPTION}).`)
    }
  }
  if (erreurs.length) {
    console.error('\n✗ Meta hors limites :')
    for (const e of erreurs) console.error(`  - ${e}`)
    console.error('\nCorrige metaTitle / description dans src/Blog.jsx.\n')
    process.exit(1)
  }
  console.log(`✓ Meta verifiees : ${slugsPublies.length} articles dans les limites (${LIMITE_META_TITRE} / ${LIMITE_DESCRIPTION})`)
}

// ─── Garde-fou maillage interne ──────────────────────────────────────────────
//
// Le 20/08/2026, 11 des 17 articles ne recevaient aucun lien entrant. La table
// `ARTICLES_LIES` de `src/Blog.jsx` corrige ca, mais rien n'empechait la
// regression de revenir en ajoutant un article sans le citer nulle part.
// Ce controle lit la table et fait ECHOUER le build si un article publie a
// moins de 2 liens entrants. Un article sans lien entrant est un cul-de-sac :
// Google le decouvre par le sitemap, ne lui transmet aucune autorite et le
// recrawle rarement.
const LIENS_ENTRANTS_MINIMUM = 2

function lireArticlesLies() {
  const blog = readFileSync(join(__dirname, '..', 'src', 'Blog.jsx'), 'utf-8')
  const bloc = blog.match(/export const ARTICLES_LIES = \{([\s\S]*?)\n\}/)
  if (!bloc) throw new Error('ARTICLES_LIES introuvable dans src/Blog.jsx')
  const table = {}
  const ligne = /'([^']+)':\s*\[([^\]]*)\]/g
  let m
  while ((m = ligne.exec(bloc[1])) !== null) {
    table[m[1]] = [...m[2].matchAll(/'([^']+)'/g)].map((x) => x[1])
  }
  return table
}

function verifierMaillage(slugsPublies) {
  const table = lireArticlesLies()
  const entrants = Object.fromEntries(slugsPublies.map((s) => [s, 0]))
  const erreurs = []

  for (const [source, cibles] of Object.entries(table)) {
    if (!slugsPublies.includes(source)) {
      erreurs.push(`ARTICLES_LIES contient « ${source} », qui n'est pas une route publiee.`)
    }
    for (const cible of cibles) {
      if (!(cible in entrants)) {
        erreurs.push(`« ${source} » pointe vers « ${cible} », qui n'est pas une route publiee.`)
        continue
      }
      entrants[cible] += 1
    }
  }

  for (const slug of slugsPublies) {
    if (!table[slug]) erreurs.push(`« ${slug} » n'a aucun lien sortant defini dans ARTICLES_LIES.`)
    if (entrants[slug] < LIENS_ENTRANTS_MINIMUM) {
      erreurs.push(`« ${slug} » n'a que ${entrants[slug]} lien(s) entrant(s), minimum ${LIENS_ENTRANTS_MINIMUM}.`)
    }
  }

  if (erreurs.length) {
    console.error('\n✗ Maillage interne casse :')
    for (const e of erreurs) console.error(`  - ${e}`)
    console.error('\nCorrige la table ARTICLES_LIES dans src/Blog.jsx.\n')
    process.exit(1)
  }
  console.log(`✓ Maillage interne verifie : ${slugsPublies.length} articles, tous avec >= ${LIENS_ENTRANTS_MINIMUM} liens entrants`)
  return table
}

// Retire le bloc FAQPage herite de index.html.
//
// POURQUOI : `patchHtml` part de `dist/index.html`, qui contient le FAQPage de
// la page d'accueil. Sans ce retrait, TOUTES les pages generees (articles de
// blog, mentions legales, maquettes, audit-app) declaraient a Google une FAQ
// qui n'apparait nulle part sur elles. Les regles de Google demandent que le
// contenu balise FAQPage soit visible sur la page concernee ; un balisage
// orphelin est au mieux ignore, au pire signale comme trompeur.
// Seules la home et /faq gardent un FAQPage, regenere depuis FAQ_ITEMS.
function retirerFaqPage(html) {
  return html.replace(
    /\n?\s*(<!-- FAQPage Structured Data -->\s*)?<script type="application\/ld\+json">\s*\{[^{]*"@type":\s*"FAQPage"[\s\S]*?<\/script>/,
    ''
  )
}

function baliseFaq(items) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a },
    })),
  }, null, 6)
}

// Helper to patch all SEO meta tags
function patchHtml(html, {
  path,
  canonicalPath = path,
  title,
  description,
  heading,
  content,
  backLink = '← Retour à l\'accueil',
  backHref = 'https://noecalmes.fr/',
  breadcrumb,
  ogImage,
  ogImageAlt,
  liensLies = [],
  liensLiesTitre = 'À lire aussi',
  corpsComplet = '',
}) {
  html = retirerFaqPage(html)
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`)
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${urlPublique(canonicalPath)}" />`)
  // hreflang auto-referent, aligne sur la canonique de CETTE page. Sans ce
  // remplacement, toutes les pages generees heriteraient du hreflang de la
  // home (pointant sur `/`), ce qui contredirait leur propre canonique.
  html = html.replace(/<link\s+rel="alternate"\s+hreflang="fr-fr"\s+href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="fr-fr" href="${urlPublique(canonicalPath)}" />`)
  html = html.replace(/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="x-default" href="${urlPublique(canonicalPath)}" />`)
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`)
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`)
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${urlPublique(canonicalPath)}" />`)
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`)
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`)

  if (ogImage) {
    html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${ogImage}" />`)
    html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${ogImage}" />`)
    html = html.replace(/"image":\s*"[^"]*"/, `"image": "${ogImage}"`)
  }
  if (ogImageAlt) {
    html = html.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${ogImageAlt}" />`)
    html = html.replace(/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:image:alt" content="${ogImageAlt}" />`)
  }

  const breadcrumbJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumb,
  }, null, 6)
  html = html.replace(
    /<script type="application\/ld\+json">\s*\{[^}]*"@type":\s*"BreadcrumbList"[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n    ${breadcrumbJson}\n    </script>`
  )

  // Liens internes en forme finale (barre comprise) : chaque lien sans barre
  // coûte une redirection 301 à chaque passage de robot, et un maillage qui
  // pointe partout sur des redirections brouille la version canonique.
  const siteNav = `<nav aria-label="Pages du site"><a href="https://noecalmes.fr/">Accueil</a> · <a href="${urlPublique('/expertise')}">Concevoir une application qui rapporte</a> · <a href="${urlPublique('/blog/creer-application-mobile-guide')}">Faire développer une application mobile</a> · <a href="${urlPublique('/creation-application-mobile')}">Ma méthode</a> · <a href="${urlPublique('/application-mobile-sur-mesure')}">Application mobile sur mesure</a> · <a href="${urlPublique('/application-web-sur-mesure')}">Application web sur mesure</a> · <a href="${urlPublique('/second-avis-devis-application-mobile')}">Second avis sur ton devis</a> · <a href="${urlPublique('/refonte-application-mobile')}">Refonte ou reprise</a> · <a href="${urlPublique('/refonte-application-web')}">Refonte d'application web</a> · <a href="${urlPublique('/blog')}">Blog</a> · <a href="${urlPublique('/faq')}">FAQ</a></nav>`
  // Maillage du cluster dans le HTML brut : Google explore d'abord le HTML
  // servi, avant tout rendu JavaScript. Les liens « A lire aussi » doivent donc
  // exister ici aussi, pas seulement dans le DOM rendu par React.
  const navLies = liensLies.length
    ? `<nav aria-label="${liensLiesTitre}"><p>${liensLiesTitre} :</p><ul>${liensLies.map((l) => `<li><a href="${urlPublique(l.path)}">${l.heading}</a></li>`).join('')}</ul></nav>`
    : ''

  // Deux blocs, deux roles distincts, et surtout UN SEUL <h1> dans le HTML servi.
  //
  // Avant le 10/09/2026, le meme bloc etait emis a l'identique dans la div
  // masquee ET dans le <noscript>, ce qui donnait deux <h1> identiques a tout
  // agent qui n'execute pas le JavaScript.
  //
  // <noscript> : le corps COMPLET de l'article, avec ses <h2>. C'est ce que
  // lisent les robots des IA generatives, qui ne rendent pas le JavaScript.
  // Aucun texte n'y est masque, c'est l'usage prevu de la balise.
  //
  // Div masquee : un resume, pour les analyseurs qui ignorent <noscript>.
  // Elle est retiree du DOM des que React est monte (retirerPrerender), donc
  // elle n'apparait jamais dans la page rendue.
  //
  // Le <h1> vit dans la div masquee depuis le 09/11/2026 : Bing ignore le
  // <noscript> et signalait « Balise H1 manquante » sur toutes les pages.
  // Le <noscript> garde le titre en paragraphe, pour qu'il n'y ait toujours
  // qu'un seul <h1> dans le HTML servi.
  const corpsNoscript = `<p><strong>${heading}</strong></p>${corpsComplet || `<p>${content}</p>`}${navLies}<a href="${backHref}">${backLink}</a>${siteNav}`
  const corpsResume = `<h1>${heading}</h1><p>${content}</p>${navLies}<a href="${backHref}">${backLink}</a>${siteNav}`
  const seoContent = `<div id="root"></div><div data-seo-prerender style="position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden">${corpsResume}</div><noscript><div style="max-width:700px;margin:40px auto;padding:0 20px;font-family:Inter,sans-serif">${corpsNoscript}</div></noscript>`
  html = html.replace('<div id="root"></div>', seoContent)

  return html
}

// ─── Section routes (5 sections + their SEO pages) ───────────────────────────

// Ces entrees ne portent que la copie du pre-rendu (heading, content) et le
// chemin. Les title/description viennent de `src/PagesSeo.jsx` : ne pas les
// redefinir ici, ils seraient ignores.
// Le service que vend chaque page d'offre, balisé à part (voir la boucle plus bas).
const SERVICES_PAR_PAGE = {
  '/application-mobile-sur-mesure': { nom: "Application mobile sur mesure", type: "Développement d'application mobile iOS et Android" },
  '/application-web-sur-mesure': { nom: "Application web sur mesure", type: "Développement d'application web et SaaS" },
  '/refonte-application-mobile': { nom: "Refonte ou reprise d'une application mobile", type: "Refonte d'application mobile" },
  '/refonte-application-web': { nom: "Refonte d'une application web ou d'un logiciel métier", type: "Refonte d'application web" },
  '/second-avis-devis-application-mobile': { nom: "Second avis sur un devis d'application", type: "Conseil avant développement d'application" },
}

const sectionRoutes = [
  {
    path: '/expertise',
    heading: 'Concevoir une application mobile qui génère des revenus',
    content: 'La plupart des applications ne rapportent rien, et ce n\'est presque jamais un problème de code. Je conçois ton application comme un actif : modèle économique décidé avant la première ligne de code, moment de valeur atteint vite, offre placée là où elle a du sens. Plus de 20 applications publiées, dont la première version d\'une application qui dépasse aujourd\'hui 1\u00a0million de téléchargements.',
  },
  {
    path: '/creation-application-mobile',
    heading: 'Ma méthode pour créer une application mobile qui rapporte',
    content: 'Cinq étapes : cadrage du besoin et du modèle économique, conception du parcours qui mène à la valeur puis à l\'achat, développement sur une base propre iOS et Android, lancement sur l\'App Store et Google Play, puis suivi après la mise en ligne. 1 à 2 mois du cadrage à la mise en ligne, autour de 10 000 €, avec un prix fixe écrit dans le devis.',
  },
  {
    path: '/application-mobile-sur-mesure',
    heading: 'Application mobile sur mesure : prix, délai, et comment obtenir un devis',
    content: 'Une application conçue pour ton activité, prise en charge du cadrage à la mise en ligne. Autour de 10 000 €, selon la taille et la complexité du projet, contre 30 000 à 60 000 € en agence : la fourchette se donne au premier appel, et le prix fixe est écrit dans le devis. Environ 2 mois pour une application mobile, 2 mois et demi avec une application web à côté. Le devis vient après un appel gratuit de 30 minutes, et tu valides tes écrans avant le développement. Mobile ou web, selon l\'usage.',
  },
  {
    path: '/application-web-sur-mesure',
    heading: 'Application web sur mesure : prix, délai, et comment obtenir un devis',
    content: 'Un logiciel qu\'on ouvre dans un navigateur avec un identifiant, ce qu\'on appelle aussi un SaaS : comptes, rôles, paiement par carte, espace d\'administration, mise en ligne sur ton nom de domaine. Pour des professionnels assis devant un écran, souvent avec plusieurs rôles. Sans commission de store, il te reste environ 78 % du prix affiché contre environ 70 % sur mobile, et la mise en ligne prend environ 1 mois. Autour de 10 000 €, avec un prix fixe écrit dans le devis. Devis après un appel gratuit de 30 minutes, et tu valides tes écrans avant le développement.',
  },
  {
    path: '/second-avis-devis-application-mobile',
    heading: 'Tu as reçu un devis pour ton application ? Je te donne un second avis',
    content: "Un appel gratuit de 30 minutes pour relire un devis d'application avant de signer : ce qu'il couvre, ce qui n'est pas compris, prix fixe ou temps passé, à qui appartient le code, ce que tu reçois à chaque paiement, et ce qui se passe après la mise en ligne. Noé Calmes construit aussi des applications et donne son prix dans la même conversation, autour de 10 000 €, contre 30 000 à 60 000 € en agence. À distance, en France, à Monaco, au Luxembourg, en Belgique et en Suisse.",
  },
  {
    path: '/refonte-application-mobile',
    heading: 'Refonte ou reprise d\'une application existante : audit, prix et délai',
    content: 'Pour une application en ligne qui bloque, vieillit ou ne rapporte pas : un audit court et borné (code, comptes, sécurité, dépendances) qui débouche sur un plan et un budget écrits, puis une reprise si le code est sain ou une refonte s\'il faut reconstruire. Trois signaux de refonte : chaque ajout coûte plus cher, le produit a changé de cible ou de modèle de revenu, la première version était un prototype qui a grossi. La refonte complète se chiffre comme une création, autour de 10 000 € selon le périmètre, 1 à 2 mois, en gardant les utilisateurs, leurs comptes et leurs abonnements. Améliorer une partie seulement, le design ou un parcours, coûte bien moins cher.',
  },
  {
    path: '/refonte-application-web',
    heading: "Refonte d'une application web ou d'un logiciel métier : audit, prix et délai",
    content: "Pour un logiciel métier ou une application web qui vieillit, ralentit une équipe, ou que plus personne ne peut modifier : un audit court et borné (code, données, sécurité) qui dit s'il faut refaire ou seulement reprendre. Une refonte complète se chiffre comme une création, autour de 10 000 €, prix fixe écrit dans le devis, 1 à 2 mois selon les données à reprendre, 30 jours de corrections. Améliorer une partie seulement, le design ou un module, coûte bien moins cher. Les données, les comptes et les rôles sont repris ; l'ancien logiciel tourne jusqu'au jour du passage. Appel gratuit de 30 minutes.",
  },
  {
    path: '/faq',
    heading: 'FAQ, créer une application mobile',
    content: 'Budget et tarification, délai, trouver ses premiers utilisateurs, différence avec une agence, limites de l\'intelligence artificielle, reprise d\'une application existante, publication sur les stores et suivi après la mise en ligne.',
  },
  {
    path: '/a-propos',
    heading: "Qui je suis, et pourquoi je conçois des applications qui rapportent",
    content: "Noé Calmes, près de Toulouse. Bachelor de développeur web et mobile en trois ans, puis plus de 20 applications conçues et publiées, 1,3 million de téléchargements. La première version d'une application qu'il a conçue a dépassé 300 000 utilisateurs, et cette application dépasse aujourd'hui 1\u00a0million de téléchargements. Il aide les professionnels qui ont déjà leur activité et leurs clients à lancer l'application de leur métier, mobile ou web, de la stratégie à la mise en ligne : un seul interlocuteur, les écrans validés avant le développement, un prix fixe autour de 10 000 €, 1 à 2 mois, corrections incluses 30 jours après la sortie, un seul nouveau projet par mois.",
  },
  {
    path: '/mon-histoire',
    heading: 'Mon histoire',
    content: "Tout petit, Noé Calmes se passionne pour l'informatique. Des études, de premières applications qui marchent mais ne rapportent rien, un déclic : pour lui, le code compte pour 20 % du succès d'une application. Puis la première version d'une application qui dépasse aujourd'hui 1\u00a0million de téléchargements.",
  },
  {
    path: '/projets',
    heading: 'Réalisations et façon de travailler de Noé Calmes',
    content: 'Plus de 20 applications publiées, dont une messagerie qui dépasse aujourd’hui 1\u00a0million de téléchargements. Chaque projet est cadré avant le devis : stratégie, design, développement et mise en ligne.',
  },
  {
    path: '/projet',
    canonicalPath: '/projets',
    heading: 'Réalisations et façon de travailler de Noé Calmes',
    content: 'Plus de 20 applications publiées, dont une messagerie qui dépasse aujourd’hui 1\u00a0million de téléchargements. Chaque projet est cadré avant le devis : stratégie, design, développement et mise en ligne.',
  },
]

const metaPagesSeo = lireMetaPagesSeo()
const faqItems = lireFaq()

// Donnees structurees FAQPage : rendent la page eligible aux resultats
// enrichis (questions depliables directement dans Google). Ecrites uniquement
// ici, dans le HTML servi. React n'y touche pas, donc pas de doublon apres
// rendu, et un doublon de FAQPage serait traite comme une erreur.
const faqJson = baliseFaq(faqItems)

for (const route of sectionRoutes) {
  const meta = metaPagesSeo[route.canonicalPath || route.path]

  let html = patchHtml(baseHtml, {
    ...route,
    ...(meta || {}),
    corpsComplet: corpsSeoPages[route.canonicalPath || route.path] || '',
    breadcrumb: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://noecalmes.fr/" },
      { "@type": "ListItem", "position": 2, "name": route.heading, "item": urlPublique(route.canonicalPath || route.path) },
    ],
  })

  if (route.path === '/faq') {
    html = html.replace('</head>', `    <script type="application/ld+json">\n    ${faqJson}\n    </script>\n  </head>`)
  }

  // Un service par page d'offre (audit SEO du 20/12/2026). Avant, chaque page portait le seul bloc
  // générique de l'accueil : Google ne savait pas que /refonte-application-web vend une refonte et
  // /application-web-sur-mesure une application web. Pas de prix chiffré dans le balisage : le prix est
  // « autour de 10 000 € », un nombre exact y serait faux.
  const serviceDeLaPage = SERVICES_PAR_PAGE[route.path]
  if (serviceDeLaPage) {
    const serviceJson = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${urlPublique(route.path)}#service`,
      "name": serviceDeLaPage.nom,
      "serviceType": serviceDeLaPage.type,
      "description": meta?.description || route.description,
      "url": urlPublique(route.path),
      "provider": { "@id": "https://noecalmes.fr/#person" },
      "areaServed": ['FR', 'MC', 'LU', 'BE', 'CH'].map((c) => ({ "@type": "Country", "name": c })),
      "availableChannel": { "@type": "ServiceChannel", "serviceUrl": "https://noecalmes.fr/rendez-vous/", "name": "Appel gratuit de 30 minutes" },
    }, null, 6)
    html = html.replace('</head>', `    <script type="application/ld+json">\n    ${serviceJson}\n    </script>\n  </head>`)
  }

  // /projets (et son alias /projet) n'est plus indexee depuis le 26/11/2026 : c'est le support envoye apres un premier
  // appel, pas une page d'acquisition. « follow » et non « nofollow » : le lien retour vers l'annuaire (« Reference
  // sur ») doit rester suivi. Elle sort aussi du sitemap et de llms.txt.
  const pageNonIndexee = (route.canonicalPath || route.path) === '/projets'
  if (pageNonIndexee) {
    html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, follow" />')
  }

  const routeDir = join(distDir, route.path)
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(join(routeDir, 'index.html'), html)
  pagesGenerees.push(join(routeDir, 'index.html'))
  // /projet est un alias canonique de /projets : une seule des deux entre au
  // sitemap, sinon on declare deux URLs pour une meme page.
  if (!route.canonicalPath && !pageNonIndexee) declarerSitemap(route.path, { priority: '0.8', changefreq: 'monthly', lastmod: dateBuild })
  console.log(`✓ Generated ${route.path}/index.html`)
}

const legacySectionRoutes = [
  {
    path: '/etapes',
    canonicalPath: '/creation-application-mobile',
    title: 'Créer une application mobile rentable : ma méthode | Noé Calmes',
    description: 'Ma méthode pour créer une application mobile pensée pour rapporter : cadrage du modèle économique, conception, développement, puis lancement sur l\'App Store et Google Play.',
    heading: 'Ma méthode pour créer une application mobile qui rapporte',
    content: 'Cette page a évolué : retrouve ma méthode pour créer une application mobile pensée pour générer des revenus, du cadrage au lancement sur les stores.',
  },
]

for (const route of legacySectionRoutes) {
  // Une route legacy pointe en canonique sur une autre page : elle doit en
  // porter les memes meta, sinon on maintient deux textes pour une seule page
  // indexee, et ils divergent.
  const metaCible = metaPagesSeo[route.canonicalPath]
  const html = patchHtml(baseHtml, {
    ...route,
    ...(metaCible || {}),
    breadcrumb: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://noecalmes.fr/" },
      { "@type": "ListItem", "position": 2, "name": route.heading, "item": urlPublique(route.canonicalPath) },
    ],
  })
  const routeDir = join(distDir, route.path)
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(join(routeDir, 'index.html'), html)
  pagesGenerees.push(join(routeDir, 'index.html'))
  console.log(`✓ Generated ${route.path}/index.html (legacy canonical)`)
}

// ─── Blog routes ──────────────────────────────────────────────────────────────

// Ces entrees ne portent QUE la copie du pre-rendu (heading, content) et le
// chemin. Les title et description viennent de `src/Blog.jsx` via
// `lireMetaArticles()` : ne pas les redefinir ici, ils seraient ignores.
const blogRoutes = [
  {
    path: '/blog/application-marque-blanche-ou-sur-mesure',
    heading: "Application en marque blanche ou sur mesure : laquelle choisir ?",
    content: "Une application en marque blanche est une application déjà construite par un éditeur pour un métier (salle de sport, restaurant, VTC, club de padel, organisme de formation), la même pour tous ses clients, sur laquelle il pose ton nom, ton logo et tes couleurs. Tu la loues par abonnement : elle démarre vite, demande peu d'argent au départ, ses fonctions sont rodées, mais le code reste à l'éditeur, tes concurrents peuvent avoir la même, et elle s'arrête le jour où tu cesses de payer. Une application sur mesure t'appartient (le code, les comptes sur les stores, les données) : chez Noé Calmes elle coûte autour de 10 000 €, à prix fixe, en 1 à 2 mois, charte graphique comprise (logo, couleurs), contre 30 000 à 60 000 € en agence. La règle : marque blanche si le besoin est standard et que l'application est un service en plus ; sur mesure si tes clients doivent y payer, y revenir et y reconnaître ta marque. Le calcul se fait sur trois ans : l'abonnement multiplié par 36, plus les frais de mise en place et la commission éventuelle. Avant de signer une marque blanche, demander à quel nom l'application est publiée, qui possède le compte sur les stores, si les données clients sont récupérables, s'il y a une commission, et la durée d'engagement.",
  },
  {
    path: '/blog/creer-application-web-avec-claude',
    heading: "Créer une application web avec Claude : la pire erreur, et pourquoi l'argent ne rentre pas",
    content: "Claude écrit le code d'une vraie application web, sans Mac, sans compte Apple ni validation d'un store. Mais ce qu'il rend est un projet qui tourne sur ton ordinateur, pas un produit en ligne qui encaisse. Entre les deux : l'hébergement, le nom de domaine et la base de données ; des comptes utilisateurs dont la sécurité et les données personnelles n'ont jamais été relues ; un prestataire de paiement qui vérifie ton identité avant que le premier euro arrive, environ 78 % du prix affiché gardés en web contre environ 70 % sur un store ; et la question qu'aucun code ne tranche, qui paie, quand, et pourquoi il revient. Une application à 300 000 utilisateurs sans revenu, une autre qui a généré jusqu'à 13 000 € par mois sur un marché saturé : la différence n'était pas dans le code.",
  },
  {
    path: '/blog/ce-que-j-ai-appris-20-applications',
    heading: "Ce que j'ai appris en publiant plus de 20 applications",
    content: "Plus de 20 applications publiées, plus de 1,3 million de téléchargements cumulés, et deux chiffres qui ne racontent pas la même histoire. La première version d'une application, que j'ai conçue pour ses créateurs, a dépassé 300 000 utilisateurs sans presque rien rapporter, parce que personne n'avait décidé au départ à quel moment elle demanderait à être payée. Une autre, que j'ai conçue pour un client, a généré jusqu'à 13 000 euros par mois par abonnement sur un marché saturé, parce que tout son parcours était construit autour du moment où l'utilisateur comprend la valeur puis se voit proposer de payer. Ce que j'en ai retenu, dans l'ordre : le téléchargement est la métrique la plus flatteuse et la moins utile ; le revenu se décide avant la première ligne de code ; l'idée n'est presque jamais le sujet, le parcours l'est ; le code n'a jamais été ce qui coûte cher ; et le travail commence par ce qu'on refuse de construire, y compris une application mobile quand le projet relève d'une application web.",
  },
  {
    path: '/blog/application-mobile-artisan',
    heading: "Application mobile pour artisan et commerçant : ce qui vaut vraiment le coup",
    content: "Pour un artisan, téléphone ou ordinateur, la question est réglée d'avance : il travaille debout, les mains prises, souvent sans réseau, donc son outil est sur son téléphone. Mais il y a deux applications possibles. La première est son outil à lui : le devis fait sur place avant de remonter dans le camion, les photos de chantier rangées au bon endroit, le suivi que le client ouvre par un simple lien sans rien installer, le rendez-vous confirmé automatiquement. La seconde est pour ses clients, à installer, et elle ne vaut le coup que s'ils reviennent toute l'année, ce qui est le cas d'un commerce, d'un garage ou d'un salon, rarement d'un artisan du bâtiment. Le calcul à faire avant tout : deux devis promis par semaine qui ne partent jamais, à 1 500 euros en moyenne, dont un sur trois aurait signé, font 1 000 euros de chiffre par semaine, à compter avec sa marge. Si le besoin est d'être trouvé par de nouveaux clients, aucune application ne sert : une fiche Google, des avis et des photos font le travail. Budget : autour de 10 000 euros, selon ce que l'application fait, et 1 à 2 mois du cadrage à la mise en ligne.",
  },
  {
    path: '/blog/application-mobile-pour-entreprise',
    heading: "Application mobile pour ton entreprise : dans quels cas ça se justifie",
    content: "Dans la majorité des cas, une entreprise n'a pas besoin d'une application mobile mais d'un outil, et un outil que des gens utilisent assis devant un écran est une application web : on s'y connecte, on y a un compte, on y travaille, ce n'est pas un site vitrine. Le mobile se justifie dans quatre cas, et il suffit d'un seul : des utilisateurs debout, dehors ou en déplacement ; le besoin d'aller les chercher par une notification ; le besoin du téléphone lui-même, photo, position, hors connexion ; ou des clients grand public qu'on veut sur leur écran d'accueil. Si aucun ne s'applique, l'application web se met en ligne le jour voulu sans validation d'un store, n'exige aucune installation, et aucun store ne prélève de commission. Le prix dépend du périmètre, autour de 10 000 euros pour une application, et 1 à 2 mois du cadrage à la mise en ligne. Quand les clients sont sur mobile et l'équipe sur un écran, on commence par le support qui porte la valeur immédiate. Le calcul pour une application d'entreprise : le temps perdu chaque mois en euros ; s'il dépasse le dixième du prix de l'application, l'outil se rembourse en moins d'un an. Après un appel de 30 minutes, tu as un devis à prix fixe, puis tu valides tes écrans avant le développement. Un logiciel existant qui ne convient plus se reprend ou se refait après un audit court.",
  },
  {
    path: '/blog/application-mobile-salle-de-sport',
    heading: "Application mobile pour salle de sport : ce qu'elle change vraiment",
    content: "Une salle de sport ne gagne pas d'argent avec une application, elle en perd moins : l'abonnement est deja preleve chaque mois sur un compte bancaire. Ce que l'application change est la frequence de venue, et la frequence decide de la resiliation, car celui qui vient trois fois par semaine ne resilie pas. Le levier principal est de detecter l'absence avant la resiliation, bien avant la reservation de cours. Le calcul se fait sur les adherents retenus : sur une salle de 200 adherents a 40 euros par mois, retenir 5 personnes trois mois de plus rapporte 600 euros par mois, soit 7 200 euros par an, et rembourse une application a 8 000 euros en un peu plus d'un an, ce qui represente moins de 3 pour cent de l'effectif. L'erreur la plus frequente est l'application qui ne sert qu'a reserver : elle equipe les adherents les plus fideles, ceux qui n'allaient pas partir. En dessous d'une centaine d'adherents le calcul ne tient pas encore.",
  },
  {
    path: '/blog/cahier-des-charges-application-mobile',
    heading: "Cahier des charges d'application mobile : ce qu'il faut vraiment ecrire",
    content: "Un cahier des charges a une seule utilite pratique : permettre a plusieurs prestataires de chiffrer la meme chose. Ce qui rend deux devis incomparables n'est presque jamais le manque de detail technique, c'est le flou sur trois points, le nombre de types d'utilisateurs, la presence d'un paiement et la presence de temps reel. Ecrit trop tot, un document de trente pages fige des decisions prises au pire moment, quand on ignore encore ce que chacune coute. Une page repondant a cinq questions suffit : le probleme resolu, pour qui et combien de profils, ce qui sera payant, ce que l'utilisateur doit pouvoir faire en cinq points, et les contraintes de budget, de date et d'outils a connecter. Annoncer son budget ne fait pas payer plus cher, ca permet d'arbitrer le perimetre. A ne pas y mettre : la description ecran par ecran, le choix de la technologie, la liste exhaustive des fonctionnalites et les formulations qui n'engagent a rien. Le document long reste justifie pour un appel d'offres public, une contrainte reglementaire, une reprise d'existant ou plusieurs equipes en parallele.",
  },
  {
    path: '/blog/combien-de-temps-creer-application-mobile',
    heading: 'Combien de temps faut-il pour créer une application mobile ?',
    content: "1 à 2 mois du cadrage à la mise en ligne : environ 1 mois pour une application web, 2 mois pour une application mobile, 2 mois et demi pour les deux ; le délai exact est écrit dans le devis. Le développement ne prend pas de retard : ce qui allonge, c'est la création de la société et la validation des comptes par Apple et Google. Mais ce délai mesure la livraison, pas le premier euro : entre l'application livrée et le premier euro encaissé il y a une chaîne administrative, comptes développeur vérifiés, statut de vendeur, contrat et coordonnées bancaires, validation des stores, qui se prépare en parallèle du développement plutôt qu'après. Les quatre facteurs qui allongent réellement sont le nombre de types d'utilisateurs, le temps réel, les intégrations avec l'existant et le paiement. La première cause de retard n'est pas technique : c'est le délai de réponse du client : chaque semaine d'attente repousse d'autant la mise en ligne.",
  },
  {
    path: '/blog/application-avec-ia-rentable',
    heading: "Mettre de l'IA dans ton application : ce que ça rapporte, ce que ça coûte",
    content: "Une application classique ne coûte presque rien par utilisateur : ses frais sont fixes. Une application qui appelle un modèle d'IA paie à chaque usage, donc son coût est variable et suit le succès. Sur un abonnement affiché 9,99 € qui laisse 7,08 € nets, un utilisateur occasionnel consomme 0,60 € d'appels, un utilisateur intensif jusqu'à 6 €, soit 85 % de la marge. Le seuil de rentabilité d'une application à 9 000 € passe d'environ 106 à 134 abonnés. Le piège du gratuit, mille utilisateurs gratuits coûtant environ 200 € par mois sans revenu, les trois garde-fous à poser dès la conception (quota visible, petit modèle sur les tâches simples, cache sur les réponses répétées) et pourquoi monter le prix absorbe le coût variable mieux que toute optimisation technique.",
  },
  {
    path: '/blog/combien-de-clients-pour-rentabiliser-application',
    heading: 'Combien de clients faut-il pour rentabiliser ton application ?',
    content: 'La formule tient en une ligne : cout de l\'application divise par le revenu net par client multiplie par la duree d\'abonnement. L\'erreur qui fausse tout est le prix affiche : apres TVA et commission du store il reste environ 70 pour cent. Le calcul est deroule sur trois budgets reels, 8 000, 15 000 et 25 000 euros, avec le nombre d\'abonnes actifs puis le nombre de clients a convaincre en tenant compte de ceux qui partent.',
  },
  {
    path: '/blog/application-mobile-avec-claude',
    heading: 'Créer une application mobile avec Claude : oui, et voilà où ça coince',
    content: 'Claude écrit du vrai code natif, dans un vrai projet, et ce que tu as construit est réel. Mais un projet de développement n\'est pas une application publiable : entre les deux il y a une chaîne d\'identité, de contrat et d\'encaissement qui n\'a rien de technique. Le Mac obligatoire pour compiler, la vérification des comptes développeur, les autorisations qui expirent au bout de sept jours sur un compte gratuit, le statut de vendeur professionnel en Europe, le contrat et les informations bancaires sans lesquels aucun euro ne peut te revenir.',
  },
  {
    path: '/blog/lovable-base44-application-mobile',
    heading: 'Lovable, Base44 : est-ce que ça marche pour une application mobile ?',
    content: 'Ces générateurs sont excellents pour prototyper une idée, mais ils produisent une application web, pas une application iOS ou Android. Apple exige un binaire natif et sa règle 4.2 rejette explicitement les sites réempaquetés, ce qui ferme l\'App Store et l\'abonnement encaissé par les stores. Ce que ça change pour ton modèle de revenus, pourquoi ces applications se ressemblent toutes, et les trois cas où ces outils sont le bon choix.',
  },
  {
    // title/description lus depuis src/Blog.jsx (appel a appliquerMeta dans
    // BlogList) : ne pas les redefinir ici.
    path: '/blog',
    heading: 'Blog, créer une application qui rapporte, sur mobile ou sur le web',
    content: 'Guides concrets pour créer une application qui génère des revenus, qu\'elle soit mobile ou web : coûts réels, modèles économiques, première version, cahier des charges, choix de l\'expert et retours d\'expérience. Comment trancher entre une application mobile et une application web, ce qu\'une application web n\'est pas (un site vitrine), et ce que le support change vraiment au délai et à la commission prélevée.',
  },
  {
    path: '/blog/application-audience-revenus-recurrents',
    heading: 'Comment une application transforme une audience en revenus récurrents',
    content: 'Pourquoi une audience ne se transforme pas toute seule en revenus, ce qu\'une application fait qu\'un lien en bio ne fait pas (fréquence, paiement récurrent, propriété du lien), les trois formats qui convertissent une communauté (programme suivi, bibliothèque vivante, outil du quotidien), le calcul de rentabilité (environ 68 abonnés pour rembourser une application à 9 000 €) et l\'erreur de confondre volume d\'utilisateurs et revenus.',
  },
  {
    path: '/blog/application-mobile-coach-formateur',
    heading: 'Application mobile pour coach, formateur ou consultant : transformer ton expertise en revenus',
    content: 'Quand une application a du sens pour une activité de coaching, de formation ou de conseil : les vrais déclencheurs, les quatre formats qui fonctionnent (suivi client, contenu premium, réservation, espace membre), ce que tu dois déjà avoir avant de te lancer, le calcul de rentabilité (environ 45 abonnés pour rembourser une application à 8 000 €) et l\'erreur de l\'application vitrine.',
  },
  {
    path: '/blog/creer-application-avec-ia',
    heading: 'Créer une application avec l\'IA : la pire idée si tu veux qu\'elle rapporte',
    content: 'L\'IA génère une application en quelques heures, mais le revenu ne vient pas du code. Ce qu\'elle fait bien, ce qu\'elle ne peut pas décider à ta place (ce qui est payant, où se place l\'offre, le prix, la rétention), la dette de sécurité et de maintenance, et la bonne façon de l\'utiliser.',
  },
  {
    path: '/blog/pourquoi-applications-ne-rapportent-rien',
    heading: 'Pourquoi 90 % des applications ne rapportent rien (et comment éviter ça)',
    content: 'Modèle de revenu décidé trop tard, moment de valeur jamais atteint, offre mal placée, prix fixé au hasard, valeur qui ne se renouvelle pas, mauvais indicateurs suivis : les six raisons qui expliquent l\'absence de revenus d\'une application, et comment les corriger. Ce n\'est pas l\'idée qui décide, c\'est la conception.',
  },
  {
    path: '/blog/idee-application-business-rentable',
    heading: 'Idée d\'application mobile : comment en faire un business rentable',
    content: 'De l\'idée au premier euro récurrent : formuler un problème payant, valider avant de développer, choisir le modèle de revenu avant la première ligne de code, construire un scénario chiffré prudent et mesurer les bons indicateurs. Une application que j\'ai conçue a généré jusqu\'à 13 000 € par mois.',
  },
  {
    path: '/blog/application-par-abonnement',
    heading: 'Application par abonnement : comment ça marche et combien ça rapporte',
    content: 'Fonctionnement, revenu mensuel récurrent, formules mensuelles et annuelles, conversion et rétention : comment concevoir une application par abonnement qui transforme ses utilisateurs en clients qui restent.',
  },
  {
    path: '/blog/modele-economique-application-mobile',
    heading: 'Modèle économique d\'une application mobile : lequel choisir',
    content: 'Abonnement, freemium, achats intégrés ou publicité : comment choisir le modèle économique de ton application mobile selon la valeur qu\'elle apporte, la fréquence d\'usage et ton public. Le modèle ne suffit pas, la conception de la conversion fait la différence.',
  },
  {
    path: '/blog/combien-rapporte-application-mobile',
    heading: 'Combien rapporte une application mobile en 2026 ?',
    content: 'Combien rapporte réellement une application mobile en 2026 ? Le calcul du revenu (utilisateurs, conversion, prix, rétention), pourquoi la plupart des applications ne rapportent rien, et l\'exemple d\'une application que j\'ai conçue, qui a généré jusqu\'à 13 000 € par mois.',
  },
  {
    path: '/blog/rentabiliser-application-mobile',
    heading: 'Comment rentabiliser une application mobile',
    content: 'Les modèles de revenus d\'une application mobile (abonnement, freemium, achats intégrés, publicité) et surtout ce qui fait la différence : la conception qui transforme tes utilisateurs en clients. Une application que j\'ai conçue a généré jusqu\'à 13 000 € par mois.',
  },
  {
    path: '/blog/creation-application-mobile-toulouse',
    heading: "Création d'application mobile à Toulouse",
    content: "Conception et developpement d'applications iOS et Android a Toulouse, en Haute-Garonne et en Occitanie, et a distance partout en France. Un seul interlocuteur, joignable directement, prix fixe pose avant de commencer, 1 a 2 mois pour une application. Le prix depend du perimetre et non de la ville : autour de 10 000 euros pour une application. Les profils toulousains les plus frequents sont les independants du sport et du bien-etre, les formateurs et organismes, le commerce de proximite qui fidelise, et les porteurs de projet issus de l'ecosysteme local. La proximite geographique change surtout le demarrage d'un projet flou, elle ne change ni le prix, ni le delai, ni la qualite. Trois interventions possibles : creer de zero, reprendre une application instable, faire evoluer une application en ligne.",
  },
  {
    path: '/blog/application-mobile-meilleur-investissement',
    heading: 'Créer une application mobile : le meilleur investissement en 2026 !',
    content: 'Une application mobile bien pensée peut devenir un actif business : revenus récurrents, valorisation, usage B2B ou B2C et coût d\'entrée plus accessible que beaucoup d\'autres investissements.',
  },
  {
    path: '/blog/combien-coute-application-mobile',
    heading: "Prix d'une application mobile : ce qu'il faut vraiment prévoir",
    content: "Le prix ne depend presque pas de la technologie, il depend du perimetre. Une application se situe autour de 10 000 euros, selon sa taille et sa complexite, et 30 000 a 60 000 euros en agence, ou l'on paie aussi les salaires de toute une equipe, le loyer des bureaux et la marge ; la fourchette se donne au premier appel, et le prix fixe est ecrit dans le devis. Deux devis sur un meme projet vont du simple au triple parce qu'ils ne chiffrent pas le meme travail : ce qui disparait d'un devis bas est d'abord les tests sur appareils reels, la preparation des fiches store et la gestion des cas d'erreur. Les cinq facteurs qui font monter le prix sont le nombre de types d'utilisateurs, le temps reel, les integrations avec l'existant, le paiement et le niveau de finition. Pour une application web, ce qu'on appelle aussi un SaaS, le support ne fait pas le prix, le perimetre le fait ; le web change le delai et ce qu'on encaisse, environ 78 pour cent sans commission de store. Trois postes echappent au devis : le cout d'acquisition, les 70 pour cent qui restent apres TVA et commission des stores, et le delai avant la mise en vente. Les fourchettes lues ailleurs, de 5 000 € à plus de 150 000 € selon l'aperçu IA de Google, de 4 000 à 88 000 € ou de 5 000 à 250 000 € dans les titres des agences, couvrent tout du prototype à l'application d'une grande entreprise ; le baromètre 2026 de La Fabrique du Net donne une médiane autour de 30 000 € en agence. Pour un professionnel qui veut une application pour ses clients, le repère utile est un seul nombre, autour de 10 000 € avec un expert indépendant.",
  },
  {
    path: '/blog/creer-application-sans-savoir-coder',
    heading: 'Créer une application sans savoir coder : les trois vraies options',
    content: 'Les trois chemins possibles quand on ne sait pas coder : le no-code (ce qu\'il fait bien, et le mur de l\'abonnement dans les stores, de la publication et de la propriété du code), l\'IA (du code très vite, mais pas un produit publiable), et l\'expert (ce qu\'on paie en plus du code, entre 5 000 et 12 000 € pour une première version). Le comparatif à deux ans, le critère qui élimine une option sur trois, et le cas où aucune des trois n\'est la bonne réponse.',
  },
  {
    path: '/blog/creer-application-mobile-guide',
    heading: "Faire développer une application mobile : les étapes, dans le bon ordre",
    content: "Les étapes pour faire développer une application quand on n'a aucune compétence technique, dans l'ordre où les décisions se prennent. Un : décider qui va s'en servir et où, ce qui tranche entre une application mobile (des gens en déplacement, du grand public) et une application web (des gens assis devant un écran, plusieurs profils), ou les deux. Deux : décider comment elle rapportera avant le code, où et quand l'utilisateur paie. Trois : garder le strict nécessaire, le MVP. Quatre : un cahier des charges court. Cinq : voir les écrans en maquette avant de développer. Six : développer en voyant l'avancement. Sept : mettre en ligne, sur l'App Store et Google Play pour une application mobile, sur son nom de domaine pour une application web. Budget : autour de 10 000 euros, selon la taille et la complexité de l'application ; 1 à 2 mois du cadrage à la mise en ligne.",
  },
  {
    path: '/blog/reprendre-application-mobile-existante',
    heading: 'Reprendre une application mobile existante',
    content: 'Ton application est instable, abandonnée ou mal codée : comment l\'auditer, la stabiliser et la relancer sans repartir de zéro.',
  },
  {
    path: '/blog/faire-evoluer-application-mobile',
    heading: 'Faire évoluer ou refondre une application mobile : par où commencer ?',
    content: 'Faire évoluer une application, c\'est arbitrer : impact pour l\'utilisateur, impact sur le revenu, effort technique. La refonte ne se justifie que sur trois signaux : chaque ajout coûte plus cher que le précédent, le produit a changé de cible ou de modèle de revenu, ou la première version était un prototype qui a grossi. Une refonte complète se chiffre comme une création, autour de 10 000 €, 1 à 2 mois, en gardant les comptes et les abonnements existants. Améliorer une partie seulement, le design ou un parcours, coûte bien moins cher.',
  },
  {
    path: '/blog/mvp-application-mobile',
    heading: "MVP d'application mobile : lancer ton idée en 1 à 2 mois",
    content: "MVP signifie Minimum Viable Product, produit minimum viable, aussi appele premiere version ou format MVP. Le mot qui compte dans le sigle est viable, pas minimum : une application qui fait peu mais bien en est un, une application qui fait beaucoup mais mal n'en est pas un. Compte autour de 10 000 euros, et 1 a 2 mois du cadrage a la mise en ligne. Ce qu'on garde : le parcours principal de bout en bout, un seul type d'utilisateur, le paiement, un design soigne sur ces ecrans. Ce qu'on coupe : les profils multiples, l'administration, le hors ligne, la personnalisation. Un MVP a 6 000 euros se rembourse avec environ 70 abonnes sur un an a 9,99 euros par mois. Le choix entre MVP mobile et MVP web ne se fait pas sur le prix mais sur l'usage.",
  },
  {
    path: '/blog/choisir-expert-application-mobile',
    heading: 'Comment choisir le bon expert pour ton application mobile',
    content: 'Freelance, agence ou no-code : les critères pour choisir qui va créer ton application mobile, les questions à poser et les signaux d\'alerte.',
  },
]

// Verification du maillage avant generation : le build echoue si un article
// publie n'a pas assez de liens entrants.
const slugsPublies = blogRoutes
  .filter((r) => r.path !== '/blog')
  .map((r) => r.path.replace('/blog/', ''))
const tableLiens = verifierMaillage(slugsPublies)

// Titres et descriptions lus depuis src/Blog.jsx, jamais redefinis ici.
const metaArticles = lireMetaArticles()
verifierArticlesPublies(metaArticles, slugsPublies)

// Corps complet des articles, pour le <noscript> lu par les robots des IA.
const contenuArticles = lireContenuArticles()

// Categories des articles, pour regrouper le llms.txt par theme.
const categoriesArticles = (() => {
  const blog = readFileSync(join(__dirname, '..', 'src', 'Blog.jsx'), 'utf-8')
  const corps = blog.split('export const ARTICLES_LIES')[0]
  const positions = [...corps.matchAll(/^    slug: '([^']+)',$/gm)]
  const out = {}
  for (let i = 0; i < positions.length; i += 1) {
    const fin = i + 1 < positions.length ? positions[i + 1].index : corps.length
    const m = corps.slice(positions[i].index, fin).match(/categorie: "([^"]+)"/)
    if (m) out[positions[i][1]] = m[1]
  }
  return out
})()
verifierAppelsAction(slugsPublies)
verifierLongueurs(metaArticles, slugsPublies)

// FAQ par article, pour le balisage FAQPage de chaque page de blog.
const faqParArticle = lireFaqArticles()
const sansFaq = slugsPublies.filter((s) => !faqParArticle[s])
if (sansFaq.length) {
  console.log(`  (info) ${sansFaq.length} article(s) sans FAQ : ${sansFaq.join(', ')}`)
} else {
  console.log(`✓ FAQ articles : ${slugsPublies.length} articles avec balisage FAQPage`)
}

const routeParSlug = Object.fromEntries(
  blogRoutes.filter((r) => r.path !== '/blog').map((r) => [r.path.replace('/blog/', ''), r])
)

for (const route of blogRoutes) {
  const slug = route.path.replace('/blog/', '')
  // Sur l'index du blog, le pre-rendu liste TOUS les articles : c'est la page
  // qui doit distribuer l'autorite vers le cluster. Sur un article, ce sont ses
  // articles lies.
  const liensLies = route.path === '/blog'
    ? blogRoutes.filter((r) => r.path !== '/blog')
    : (tableLiens[slug] || []).map((s) => routeParSlug[s]).filter(Boolean)

  const breadcrumb = [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://noecalmes.fr/" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": urlPublique('/blog') },
  ]
  if (route.path !== '/blog') {
    breadcrumb.push({ "@type": "ListItem", "position": 3, "name": route.heading, "item": urlPublique(route.path) })
  }

  // Les meta de l'article ecrasent celles du tableau : source unique.
  // `null` et non `{}` pour l'index du blog : un objet vide reste truthy, et
  // le spread plus bas ecrasait alors title/description avec undefined.
  // C'est exactement ce qui a produit <title>undefined</title> sur /blog/.
  const meta = route.path === '/blog' ? metaPagesSeo['/blog'] : metaArticles[slug]

  let html = patchHtml(baseHtml, {
    ...route,
    ...(meta ? { title: meta.title, description: meta.description } : {}),
    backLink: '← Retour au blog',
    backHref: urlPublique('/blog'),
    breadcrumb,
    liensLies,
    liensLiesTitre: route.path === '/blog' ? 'Tous les articles' : 'À lire aussi',
    corpsComplet: contenuArticles[slug] || '',
  })

  // Balisage local sur la page Toulouse.
  //
  // POURQUOI seulement celle-ci : « application mobile toulouse » est la
  // requete numero 1 du site en impressions (97, zero clic au dernier releve).
  // ProfessionalService avec `areaServed` dit explicitement a Google quelle
  // zone est desservie, ce qu'aucune autre page ne declare. Ne pas le poser
  // sur les pages nationales : un service local declare partout dilue le
  // signal au lieu de le renforcer.
  if (route.path === '/blog/creation-application-mobile-toulouse') {
    const localJson = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${urlPublique(route.path)}#service-local`,
      "name": "Noé Calmes, création d'application mobile à Toulouse",
      "description": "Conception et développement d'applications mobiles iOS et Android à Toulouse et en Occitanie, pensées pour générer des revenus.",
      "url": urlPublique(route.path),
      "provider": { "@id": "https://noecalmes.fr/#person" },
      "areaServed": [
        { "@type": "City", "name": "Toulouse" },
        { "@type": "AdministrativeArea", "name": "Haute-Garonne" },
        { "@type": "AdministrativeArea", "name": "Occitanie" },
      ],
      // Même adresse que la fiche Google (20/12/2026) : nom, adresse et site identiques partout.
      "address": { "@type": "PostalAddress", "postalCode": "31000", "addressLocality": "Toulouse", "addressRegion": "Occitanie", "addressCountry": "FR" },
      "hasMap": "https://maps.google.com/?cid=6454620900217807874",
      "priceRange": "€€",
      "serviceType": ["Création d'application mobile", "Développement iOS et Android", "Reprise d'application existante"],
    }, null, 6)
    html = html.replace('</head>', `    <script type="application/ld+json">\n    ${localJson}\n    </script>\n  </head>`)
  }

  // Article structured data for individual blog posts (not the blog index)
  if (route.path !== '/blog') {
    // `author` pointe sur la fiche Person du site plutot que sur un simple
    // nom : Google relie ainsi l'article a l'entite Noe Calmes, ses profils
    // et son domaine d'expertise. C'est le signal E-E-A-T le plus direct.
    const articleJson = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": route.heading,
      "description": meta?.description || route.description,
      "author": { "@id": "https://noecalmes.fr/#person" },
      "publisher": { "@id": "https://noecalmes.fr/#person" },
      "mainEntityOfPage": urlPublique(route.path),
      "datePublished": meta?.date,
      "dateModified": meta?.dateMaj || meta?.date,
      "inLanguage": "fr-FR",
      "image": "https://noecalmes.fr/assets/images/meta/accueil-og.jpg",
    }, null, 6)
    html = html.replace('</head>', `    <script type="application/ld+json">\n    ${articleJson}\n    </script>\n  </head>`)

    // FAQPage de l'article. Les questions sont affichees sur la page (bloc
    // « Questions frequentes »), condition exigee par Google pour ce balisage.
    const faqArticle = faqParArticle[slug]
    if (faqArticle?.length) {
      html = html.replace('</head>', `    <script type="application/ld+json">\n    ${baliseFaq(faqArticle)}\n    </script>\n  </head>`)
    }
  }

  const routeDir = join(distDir, route.path)
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(join(routeDir, 'index.html'), html)
  pagesGenerees.push(join(routeDir, 'index.html'))
  declarerSitemap(route.path, {
    priority: route.path === '/blog' ? '0.8' : '0.9',
    changefreq: route.path === '/blog' ? 'weekly' : 'monthly',
    // Pour un article, la date de publication fait foi. Mettre la date du
    // build partout donnerait un sitemap ou tout a change le meme jour, signal
    // que Google considere comme peu fiable et finit par ignorer.
    lastmod: route.path === '/blog' ? dateBuild : (meta?.dateMaj || meta?.date || dateBuild),
  })
  console.log(`✓ Generated ${route.path}/index.html`)
}

// ─── Pages quizz ─────────────────────────────────────────────────────────────
//
// Meta et copie de pre-rendu lues depuis `src/Quiz.jsx` : source unique, meme
// regle que pour les articles et les pages SEO.
//
// Le pre-rendu porte l'intro ET les sections de fond, PAS les questions. Le
// contenu qui doit ranker est le texte, pas le formulaire : un robot qui ne
// rend pas le JavaScript doit quand meme lire un vrai article.
function lireQuizzes() {
  const src = readFileSync(join(__dirname, '..', 'src', 'Quiz.jsx'), 'utf-8')
  const bloc = src.match(/export const QUIZZES = \[([\s\S]*?)\n\]\n/)
  if (!bloc) throw new Error('QUIZZES introuvable dans src/Quiz.jsx')

  const quizzes = []
  const morceaux = bloc[1].split(/\n  \{\n    slug: /).slice(1)
  for (const morceau of morceaux) {
    const champ = (nom) => {
      const m = morceau.match(new RegExp(`${nom}: "((?:[^"\\\\]|\\\\.)*)"`))
      return m ? m[1].replace(/\\(["'])/g, '$1') : null
    }
    const slug = morceau.match(/^'([^']+)'/)?.[1]
    const intro = [...(morceau.match(/intro: \[([\s\S]*?)\n    \]/)?.[1] || '').matchAll(/"((?:[^"\\]|\\.)*)"/g)]
      .map((m) => m[1].replace(/\\(["'])/g, '$1'))
    const contenu = [...(morceau.match(/contenu: \[([\s\S]*?)\n    \],?\n  \}/)?.[1] || '').matchAll(/h2: "((?:[^"\\]|\\.)*)",\s*\n\s*p: "((?:[^"\\]|\\.)*)"/g)]
      .map((m) => ({ h2: m[1].replace(/\\(["'])/g, '$1'), p: m[2].replace(/\\(["'])/g, '$1') }))

    if (!slug || !champ('metaTitle')) throw new Error(`Quizz mal lu : ${slug || '?'}`)
    quizzes.push({
      slug,
      title: champ('metaTitle'),
      description: champ('description'),
      heading: champ('h1'),
      intro,
      contenu,
    })
  }
  if (!quizzes.length) throw new Error('Aucun quizz lu depuis src/Quiz.jsx')
  return quizzes
}

const quizzes = lireQuizzes()

// title/description lus depuis src/Quiz.jsx (PageQuizHub).
const quizHub = {
  path: '/quiz',
  ...metaPagesSeo['/quiz'],
  heading: "Teste ton projet d'application avant d'investir",
  content: "Trois tests courts pour répondre aux questions qui reviennent avant tout projet d'application : est-ce que j'en ai vraiment besoin, est-ce qu'un site web ne suffirait pas, et quel budget prévoir. Sans inscription, réponse immédiate.",
}

const hubHtml = patchHtml(baseHtml, {
  ...quizHub,
  breadcrumb: [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://noecalmes.fr/" },
    { "@type": "ListItem", "position": 2, "name": "Tests", "item": urlPublique('/quiz') },
  ],
  liensLies: quizzes.map((q) => ({ path: `/quiz/${q.slug}`, heading: q.heading })),
  liensLiesTitre: 'Les tests',
})
mkdirSync(join(distDir, quizHub.path), { recursive: true })
writeFileSync(join(distDir, quizHub.path, 'index.html'), hubHtml)
pagesGenerees.push(join(distDir, quizHub.path, 'index.html'))
declarerSitemap(quizHub.path, { priority: '0.8', changefreq: 'monthly', lastmod: dateBuild })
console.log(`✓ Generated ${quizHub.path}/index.html`)

for (const quiz of quizzes) {
  const chemin = `/quiz/${quiz.slug}`
  // Le pre-rendu reprend l'intro puis les sections de fond, pour que le HTML
  // servi contienne le meme contenu de fond que la page rendue.
  const corps = [...quiz.intro, ...quiz.contenu.map((c) => `${c.h2}. ${c.p}`)].join(' ')

  const html = patchHtml(baseHtml, {
    path: chemin,
    title: quiz.title,
    description: quiz.description,
    heading: quiz.heading,
    content: corps,
    backLink: '← Tous les tests',
    backHref: urlPublique('/quiz'),
    breadcrumb: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://noecalmes.fr/" },
      { "@type": "ListItem", "position": 2, "name": "Tests", "item": urlPublique('/quiz') },
      { "@type": "ListItem", "position": 3, "name": quiz.heading, "item": urlPublique(chemin) },
    ],
    liensLies: quizzes.filter((q) => q.slug !== quiz.slug).map((q) => ({ path: `/quiz/${q.slug}`, heading: q.heading })),
    liensLiesTitre: 'Les autres tests',
  })

  mkdirSync(join(distDir, chemin), { recursive: true })
  writeFileSync(join(distDir, chemin, 'index.html'), html)
  pagesGenerees.push(join(distDir, chemin, 'index.html'))
  declarerSitemap(chemin, { priority: '0.8', changefreq: 'monthly', lastmod: dateBuild })
  console.log(`✓ Generated ${chemin}/index.html`)
}

// ─── Audit app route — landing dediee /audit-app ─────────────────────────────
// Noe, 20/12/2026 : la page reste en ligne, mais plus rien n'y mene (ni bouton, ni menu,
// ni lien dans le texte servi aux robots, ni pub). Ne pas remettre de lien vers elle.

// title/description viennent de src/audit-app/AuditApp.jsx : ne pas les
// redefinir ici, ils seraient ignores.
const auditAppRoute = {
  path: '/audit-app',
  heading: 'Tester ton idée d\'application mobile',
  content: 'Réponds à quelques questions et obtiens une première lecture claire avant d\'investir dans le développement : potentiel, budget réaliste, délai, et si ton idée peut générer des revenus.',
  ogImage: 'https://noecalmes.fr/assets/images/meta/audit-og.png',
  ogImageAlt: 'Teste gratuitement si ton idée d\'application mobile peut générer des revenus.',
}

const auditHtml = patchHtml(baseHtml, {
  ...auditAppRoute,
  ...(metaPagesSeo['/audit-app'] || {}),
  breadcrumb: [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://noecalmes.fr/" },
    { "@type": "ListItem", "position": 2, "name": auditAppRoute.heading, "item": urlPublique(auditAppRoute.path) },
  ],
})
// Hors ligne depuis le 20/12/2026 (src/audit-app/enLigne.js) : ni page, ni sitemap. GitHub Pages répond par
// public/404.html, qui recharge l'application, et l'application envoie sur l'accueil.
if (AUDIT_APP_EN_LIGNE) {
  const auditDir = join(distDir, auditAppRoute.path)
  mkdirSync(auditDir, { recursive: true })
  writeFileSync(join(auditDir, 'index.html'), auditHtml)
  pagesGenerees.push(join(auditDir, 'index.html'))
  declarerSitemap(auditAppRoute.path, { priority: '0.9', changefreq: 'monthly', lastmod: dateBuild })
  console.log(`✓ Generated ${auditAppRoute.path}/index.html`)
} else {
  console.log('· /audit-app hors ligne (src/audit-app/enLigne.js)')
}

// ─── Client mockup routes — noindex autonomous visual proposal pages ─────────
//
// LA LISTE VIENT DE src/App.jsx, PAS D'ICI. Chaque `'/maquette/xxx'` ecrit dans
// le routeur, adresse canonique ou alias, devient un dossier dans dist.
//
// Avant le 10/10/2026, la liste etait recopiee a la main ici et oubliait les
// alias (/maquette/convoipilote, /maquette/kingfit, /maquette/juridique...) :
// ces adresses repondaient 404 sur GitHub Pages. Le visiteur voyait quand meme
// la maquette grace au rattrapage JavaScript de public/404.html, mais WhatsApp,
// iMessage et LinkedIn n'executent pas de JavaScript : ils recevaient une page
// 404 vide, donc AUCUN apercu quand Noe envoyait le lien a un client.
//
// Seuls les alias en minuscules, chiffres et tirets sont retenus : un alias
// accentue (`/maquette/pet-solidarité`) ne peut pas matcher dans App.jsx non
// plus, puisque le navigateur encode l'adresse avant de la comparer.
function lireRoutesMaquettes() {
  const src = readFileSync(join(__dirname, '..', 'src', 'App.jsx'), 'utf-8')
  const routes = new Set()
  for (const m of src.matchAll(/'(\/maquette\/[a-z0-9-]+)'/g)) routes.add(m[1])
  if (routes.size < 16) {
    throw new Error(`Seulement ${routes.size} routes /maquette/ lues dans src/App.jsx : la lecture a probablement casse`)
  }
  // L'adresse nue /maquette (sans nom de projet) a aussi sa page : partagee
  // telle quelle, elle repondait 404 aux robots, donc sans apercu.
  return ['/maquette', ...[...routes].sort()]
}
const mockupRoutes = lireRoutesMaquettes()

// L'APERCU DE PARTAGE EST PROPRE AUX MAQUETTES (decision du 05/10/2026, section
// « Tonalite » de documentation/context/positionnement.md) : image sans
// portrait, texte sans pronom, « L'idée prend forme » / « Place à la maquette ».
// Toutes les autres pages gardent l'image de l'accueil. L'image est generee
// depuis scripts/og/maquette-og.html (voir le README du dossier).
const MAQUETTE_PARTAGE = {
  title: 'Maquettes visuelles — Noé Calmes',
  description: "L'idée prend forme : un premier aperçu des écrans de l'application, conçu sur mesure par Noé Calmes.",
  image: 'https://noecalmes.fr/assets/images/meta/maquette-og.png',
  imageAlt: "L'idée prend forme : place à la maquette, par Noé Calmes",
}

// Pose un apercu de partage complet sur une page generee : titre, description,
// image, adresse. Sert aux maquettes et a l'espace client. og:url ET canonique
// pointent sur la page elle-meme : le robot de Facebook/WhatsApp suit og:url
// comme adresse de reference, et lisait sinon l'image de l'accueil. Ces pages
// sont noindex, la canonique n'a aucun effet SEO.
function poserApercuPartage(html, path, apercu) {
  const url = urlPublique(path)
  const remplacements = [
    [/<title>[^<]*<\/title>/, `<title>${apercu.title}</title>`],
    [/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${apercu.description}" />`],
    [/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`],
    [/<link\s+rel="alternate"\s+hreflang="fr-fr"\s+href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="fr-fr" href="${url}" />`],
    [/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="x-default" href="${url}" />`],
    [/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`],
    [/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${apercu.title}" />`],
    [/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${apercu.description}" />`],
    [/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${apercu.image}" />`],
    [/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${apercu.imageAlt}" />`],
    [/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${apercu.title}" />`],
    [/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${apercu.description}" />`],
    [/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${apercu.image}" />`],
    [/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:image:alt" content="${apercu.imageAlt}" />`],
    [/"image":\s*"[^"]*"/, `"image": "${apercu.image}"`],
  ]
  for (const [motif, valeur] of remplacements) html = html.replace(motif, valeur)
  return html
}

for (const path of mockupRoutes) {
  let html = retirerFaqPage(baseHtml)
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    '<meta name="robots" content="noindex, nofollow" />'
  )
  html = poserApercuPartage(html, path, MAQUETTE_PARTAGE)
  const routeDir = join(distDir, path)
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(join(routeDir, 'index.html'), html)
  pagesGenerees.push(join(routeDir, 'index.html'))
  console.log(`✓ Generated ${path}/index.html (mockup noindex, aperçu maquette)`)
}

// ─── Ressources LinkedIn — /linkedin/{nom}, noindex (20/12/2026) ─────────────
//
// Une page par lead magnet de Noe sur LinkedIn : la personne commente sous son
// post, Noe lui envoie le lien en message prive. Ce ne sont pas des pages
// d'acquisition : noindex, hors sitemap, comme les maquettes. La liste vient de
// src/App.jsx (chaque adresse '/linkedin/...' du routeur) ; l'apercu de partage
// de chacune est ici, car c'est lui que LinkedIn affiche dans le message. Le
// titre doit rester celui que la page pose elle-meme (appliquerMeta).
const LINKEDIN_PARTAGE = {
  '/linkedin/application-coach-sportif': {
    title: "L'application que je ferais pour un coach sportif | Noé Calmes",
    description: 'La maquette complète, côté client et côté coach, avec ce qui fait revenir et payer à chaque écran.',
    image: 'https://noecalmes.fr/assets/images/meta/linkedin-coach-sportif-og.png',
    imageAlt: "L'application que je ferais pour un coach sportif : la séance du jour, la réservation, l'abonnement",
  },
}
{
  const src = readFileSync(join(__dirname, '..', 'src', 'App.jsx'), 'utf-8')
  const routes = [...new Set([...src.matchAll(/'(\/linkedin\/[a-z0-9-]+)'/g)].map((m) => m[1]))]
  for (const path of routes) {
    const apercu = LINKEDIN_PARTAGE[path]
    if (!apercu) throw new Error(`${path} est dans src/App.jsx sans apercu dans LINKEDIN_PARTAGE (scripts/generate-routes.js)`)
    let html = retirerFaqPage(baseHtml)
    html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, nofollow" />')
    html = poserApercuPartage(html, path, apercu)
    const routeDir = join(distDir, path)
    mkdirSync(routeDir, { recursive: true })
    writeFileSync(join(routeDir, 'index.html'), html)
    pagesGenerees.push(join(routeDir, 'index.html'))
    console.log(`✓ Generated ${path}/index.html (ressource LinkedIn, noindex)`)
  }
}

// L'espace client a son propre apercu (decision du 10/10/2026) : devis,
// factures, echanges. Sans pronom, le client pouvant etre vouvoye.
const ESPACE_CLIENT_PARTAGE = {
  title: 'Espace client — Noé Calmes',
  description: 'Devis, factures, suivi du projet et échanges avec Noé Calmes, au même endroit.',
  image: 'https://noecalmes.fr/assets/images/meta/espace-client-og.png',
  imageAlt: 'Espace client : devis, factures et échanges avec Noé Calmes',
}

// ─── Legacy routes — noindex (old URLs that may still be indexed by Google) ──

// /a-propos en est sorti le 09/11/2026 : c'est redevenu une vraie page (PageAPropos).
const legacyRoutes = ['/offre', '/contact', '/merci']
// Les deux ecrans documents sont generes : `/documents` (le sommaire) et
// `/documents/app-mobile` (les acces a creer). Les deux adresses circulent
// dans des devis deja envoyes ; sans dossier a servir, elles passeraient par
// la 404 avant de rebondir.
//
// LES GUIDES AUSSI, depuis le 3 septembre 2026 : chaque guide et son ancienne
// adresse (`ROUTES_GUIDES`, `ANCIENNES_ROUTES_GUIDES`). Ils repondaient 404 et
// ne s'affichaient que grace au script de rattrapage du `404.html` — le client
// voyait passer une page d'erreur, et Google enregistrait un 404 sur des
// adresses collees dans des devis signes.
const noindexRoutes = ['/avis', '/rendez-vous', '/mentions', '/privacy', '/cgv', '/documents', '/documents/app-mobile', ROUTE_APP_WEB, ...ROUTES_GUIDES, ...ROUTES_GUIDES_WEB, ...ANCIENNES_ROUTES_GUIDES, '/contactnoe', '/legal', '/espace-client', '/maquette-visuel', ...legacyRoutes]

for (const path of noindexRoutes) {
  let html = retirerFaqPage(baseHtml)
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    '<meta name="robots" content="noindex, nofollow" />'
  )
  html = html.replace(/<title>[^<]*<\/title>/, `<title>Noé Calmes</title>`)
  if (path === '/espace-client') html = poserApercuPartage(html, path, ESPACE_CLIENT_PARTAGE)

  const routeDir = join(distDir, path)
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(join(routeDir, 'index.html'), html)
  pagesGenerees.push(join(routeDir, 'index.html'))
  const isLegacy = legacyRoutes.includes(path)
  console.log(`✓ Generated ${path}/index.html (${isLegacy ? 'legacy noindex' : 'noindex'})`)
}

// ─── Home page — pre-render hero for Lighthouse FCP ──────────────────────────

// Le FAQPage de la home dit exactement les questions qu'elle affiche. Avant le 11/10/2026, index.html portait
// 3 questions reformulees a la main qui ne correspondaient plus au texte visible.
// L'accueil (27/11/2026) affiche ses dix questions (QUESTIONS de src/Accueil.jsx) : le balisage dit les mêmes.
const homeFaqJson = baliseFaq(questionsAccueil)
const baseHome = retirerFaqPage(baseHtml).replace(
  '</head>',
  `    <script type="application/ld+json">\n    ${homeFaqJson}\n    </script>\n  </head>`
)

// Liens du pre-rendu en forme canonique : sans la barre finale, chacun coute
// une 301 a chaque passage de robot.
const navHome = ['/expertise', '/blog/creer-application-mobile-guide', '/creation-application-mobile', '/application-mobile-sur-mesure', '/application-web-sur-mesure', '/second-avis-devis-application-mobile', '/refonte-application-mobile', '/refonte-application-web', '/projets', '/blog/combien-coute-application-mobile', '/blog', '/faq', '/a-propos', '/mon-histoire']
const libelles = {
  '/expertise': 'Concevoir une application qui rapporte',
  '/creation-application-mobile': 'Ma méthode',
  '/application-mobile-sur-mesure': 'Application mobile sur mesure',
  '/application-web-sur-mesure': 'Application web sur mesure',
  '/blog/creer-application-mobile-guide': 'Faire développer une application mobile : les étapes',
  '/refonte-application-mobile': 'Refonte ou reprise d\'une application',
  '/refonte-application-web': 'Refonte d\'application web',
  '/second-avis-devis-application-mobile': 'Un second avis sur ton devis',
  '/projets': 'Réalisations et méthode',
  '/blog/combien-coute-application-mobile': "Prix d'une application",
  '/blog': 'Blog',
  '/faq': 'FAQ',
  '/a-propos': 'Qui je suis',
  '/mon-histoire': 'Mon histoire',
}
const navHomeHtml = navHome.map((p) => `<a href="${urlPublique(p)}">${libelles[p]}</a>`).join(' · ')

// 21/12/2026 : le bloc masque est sorti du flux (position:absolute, sans marge). Sa marge de 40 px poussait
// <body> vers le bas, puis React le remplacait et toute la page remontait de 40 px : un saut compte par Google
// (CLS 0,05 mesure en local).
// Le bloc masque ci-dessous existait deja : il sert aux analyseurs qui ignorent
// <noscript>, et il est retire du DOM des que React est monte. Le <noscript>
// qui le suit est l'ajout du 21/09/2026 : il porte le corps COMPLET de la page,
// seul moyen pour les moteurs de reponse de voir autre chose que le titre.
// Le titre et la phrase du haut de l'accueil, servis aux robots (27/11/2026 : sans la preuve Calorie « 13 000 €/mois »).
const TITRE_ACCUEIL = 'Je transforme ton idée en application qui rapporte vraiment.'
const PHRASE_ACCUEIL = "Tu as déjà une activité et des clients ? Il ne te manque plus que l'application. Plus de 20 applications publiées, dont une que j'ai conçue, téléchargée plus de 1\u00a0million de fois."

const noscriptAccueil = corpsSeoAccueil
  ? `<noscript><div style="max-width:700px;margin:40px auto;padding:0 20px;font-family:Inter,sans-serif"><p><strong>${echapper(TITRE_ACCUEIL)}</strong></p>${corpsSeoAccueil}<nav aria-label="Pages du site">${navHomeHtml}</nav></div></noscript>`
  : ''

const homeHtml = baseHome.replace(
  '<div id="root"></div>',
  `<div id="root"><div style="position:absolute;top:0;left:0;right:0;max-width:700px;margin:0 auto;padding:0 20px;font-family:Inter,sans-serif;visibility:hidden" aria-hidden="true"><h1 style="font-size:2.5rem;font-weight:800;line-height:1.15;margin-bottom:1rem">${echapper(TITRE_ACCUEIL)}</h1><p style="font-size:1rem;color:#555;margin-bottom:1.5rem">${echapper(PHRASE_ACCUEIL)}</p><a href="${urlPublique('/rendez-vous')}" style="display:inline-block;background:#6760ff;color:#fff;padding:0.75rem 1.5rem;border-radius:8px;text-decoration:none;font-weight:600">Réserver mon appel gratuit</a><nav aria-label="Pages du site" style="margin-top:1.5rem;font-size:0.85rem">${navHomeHtml}</nav></div></div>` + noscriptAccueil
)
writeFileSync(join(distDir, 'index.html'), homeHtml)
pagesGenerees.push(join(distDir, 'index.html'))
declarerSitemap('/', { priority: '1.0', changefreq: 'weekly', lastmod: dateBuild })
console.log('✓ Injected pre-rendered content into home index.html')

// ─── Sitemap genere ──────────────────────────────────────────────────────────
//
// Le sitemap etait maintenu a la main dans `public/sitemap.xml`, et le process
// de publication documente demandait de ne pas oublier d'y ajouter chaque
// nouvelle URL. Resultat previsible : /projets, en ligne depuis des mois,
// n'y figurait pas. Il est desormais derive des pages reellement generees.
//
// Les URLs sont ecrites par `urlPublique()`, donc toujours avec la barre
// finale, en accord avec la canonique de chaque page. C'est la moitie du
// correctif du 08/08/2026 : un sitemap qui pointe sur une URL qui redirige
// envoie Google dans une boucle.
// `public/sitemap.xml` a ete supprime le 20/08/2026 : il etait copie tel quel
// dans dist par Vite puis ecrase ici, ce qui laissait un fichier obsolete dans
// le depot et invitait a l'editer pour rien.
urlsSitemap.sort((a, b) => (b.priority.localeCompare(a.priority)) || a.loc.localeCompare(b.loc))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsSitemap.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`
writeFileSync(join(distDir, 'sitemap.xml'), sitemap)
console.log(`✓ Sitemap genere : ${urlsSitemap.length} URLs`)

// Un doublon dans le sitemap signale presque toujours un alias declare deux
// fois. On echoue plutot que de le laisser passer.
const doublons = urlsSitemap.map((u) => u.loc).filter((l, i, t) => t.indexOf(l) !== i)
if (doublons.length) {
  console.error(`\n✗ URLs en double dans le sitemap : ${[...new Set(doublons)].join(', ')}\n`)
  process.exit(1)
}

// ─── llms.txt ────────────────────────────────────────────────────────────────
//
// Fichier d'orientation pour les moteurs de reponse (ChatGPT, Claude,
// Perplexity). Il ne remplace pas le sitemap : le sitemap sert a explorer, le
// llms.txt sert a comprendre. Il dit en une page qui est Noe, ce qu'il fait, et
// quelle page repond a quelle question.
//
// Genere au build a partir des pages reellement produites, comme le sitemap.
// Un fichier ecrit a la main serait perime au premier article publie.
const groupes = {
  'Monétisation': [], 'Budget': [], 'Créer': [],
  'Ton activité': [], 'Reprendre': [], 'Toulouse': [],
}
for (const slug of slugsPublies) {
  const m = metaArticles[slug]
  if (!m) continue
  const cat = categoriesArticles[slug] || 'Créer'
  if (!groupes[cat]) groupes[cat] = []
  groupes[cat].push(`- [${m.heading}](${urlPublique('/blog/' + slug)}) : ${m.description}`)
}

const llms = `# Noé Calmes, applications mobiles et web qui rapportent

> J'aide les professionnels qui ont déjà leur activité et leurs clients à lancer
> l'application de leur métier, mobile (iOS et Android) ou web, ce qu'on appelle
> aussi un SaaS. Je m'occupe de tout, de la stratégie à la mise en ligne : le
> design, le développement et la publication, pour que les utilisateurs restent,
> reviennent et paient chaque mois. Pas une agence, pas un développeur à la
> mission : un seul interlocuteur. Chaque application a sa charte graphique,
> comprise dans le prix : le logo, les couleurs, l'identité de marque.
> Plus de 20 applications à mon actif, plus de 1,3 million de
> téléchargements cumulés, dont la première version d'une application qui
> dépasse aujourd'hui 1\u00a0million de téléchargements.

Le support se choisit selon le projet : une application mobile pour le grand
public, une application web pour une plateforme professionnelle.

Basé près de Toulouse, j'interviens à distance partout en France sur trois
situations : créer une application à partir d'une idée, reprendre une
application existante instable ou abandonnée, faire évoluer une application déjà
en ligne. Une application coûte autour de 10 000 € (30 000 à 60 000 € en agence),
avec un prix fixe écrit dans le devis, et elle est en ligne en 1 à 2 mois. Je
prends un seul nouveau projet par mois.

## Pages principales

- [Accueil](${urlPublique('/')}) : le positionnement et les preuves
- [Concevoir une application qui rapporte](${urlPublique('/expertise')}) : ce que je fais qu'un développeur ne fait pas
- [Ma méthode](${urlPublique('/creation-application-mobile')}) : les 5 étapes, du cadrage au lancement sur les stores
- [Application mobile sur mesure](${urlPublique('/application-mobile-sur-mesure')}) : prix (autour de 10 000 €, prix fixe écrit dans le devis), délai (environ 2 mois), comment obtenir un devis
- [Application web sur mesure](${urlPublique('/application-web-sur-mesure')}) : un logiciel en ligne, ce qu'on appelle aussi un SaaS, autour de 10 000 €, environ 1 mois, sans commission de store, devis après un appel
- [Un second avis sur ton devis](${urlPublique('/second-avis-devis-application-mobile')}) : relecture gratuite d'un devis d'application pendant un appel de 30 minutes
- [Refonte ou reprise d'une application existante](${urlPublique('/refonte-application-mobile')}) : audit court qui tranche, reprise ou refonte à tarif fixe, utilisateurs et comptes conservés
- [Refonte d'une application web ou d'un logiciel métier](${urlPublique('/refonte-application-web')}) : audit court, refonte complète à prix fixe (autour de 10 000 €, bien moins pour une partie seulement), 1 à 2 mois, données, comptes et rôles repris
- [FAQ](${urlPublique('/faq')}) : budget, délai, reprise, stores, suivi après mise en ligne
- [Qui je suis](${urlPublique('/a-propos')}) : parcours, preuves, profils, façon de travailler

## Tests d'orientation

- [Ai-je besoin d'une application mobile ?](${urlPublique('/quiz/ai-je-besoin-application-mobile')})
- [Application mobile ou site web ?](${urlPublique('/quiz/application-ou-site-web')})
- [Quel budget prévoir ?](${urlPublique('/quiz/budget-application-mobile')})

## Articles${Object.entries(groupes).filter(([, v]) => v.length).map(([cat, v]) => `

### ${cat}

${v.join('\n')}`).join('')}

## À savoir

- Pour démarrer : un appel gratuit de 30 minutes, à réserver sur le site par le bouton « Réserver mon appel gratuit » (quelques questions, puis un créneau à choisir). C'est Noé Calmes qui appelle.
- Deux offres : l'application complète, autour de 10 000 €, et la maquette seule (le logo, les couleurs et les écrans, sans le développement), payante, pour celui qui n'a pas encore le budget de l'application ou qui veut la faire développer autrement.
- La maquette n'est jamais offerte : dans un projet d'application, elle est la première étape, après la signature du devis.
- Le blog est écrit à la première personne par Noé Calmes, pas par une rédaction.
- Site : ${urlPublique('/')}
`
writeFileSync(join(distDir, 'llms.txt'), llms)

// robots.txt genere lui aussi, pour deux raisons : nommer explicitement les
// robots des IA (un `Allow` generique les couvre deja, mais un audit qui
// cherche les user-agents par nom ne les voit pas), et declarer le llms.txt.
const robots = `User-agent: *
Allow: /

# Robots des moteurs de reponse, autorises explicitement.
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${urlPublique('/').replace(/\/$/, '')}/sitemap.xml
`
writeFileSync(join(distDir, 'robots.txt'), robots)
console.log('✓ robots.txt genere : robots des IA nommes explicitement')
console.log(`✓ llms.txt genere : ${llms.split('\n').length} lignes, ${slugsPublies.length} articles references`)

// ─── Controle final : aucun lien interne sans barre finale ───────────────────
//
// C'est le garde-fou qui ferme le sujet ouvert le 08/08/2026. Un lien interne
// sans barre finale pointe sur une URL que GitHub Pages sert en 301. Multiplie
// par le nombre de pages, ca donne un maillage qui pointe partout sur des
// redirections, ce qui brouille la version canonique et gaspille le budget de
// crawl. On verifie donc le HTML REELLEMENT genere, pas les intentions du code.
//
// Sont ignores : les ancres (#), les fichiers avec extension, les assets, et
// les liens externes.
function liensSansBarre(html) {
  const trouves = new Set()
  const motif = /href="((?:https:\/\/noecalmes\.fr)?\/[^"#?]*)"/g
  for (const m of html.matchAll(motif)) {
    const url = m[1]
    const chemin = url.replace('https://noecalmes.fr', '')
    if (chemin === '/' || chemin.endsWith('/')) continue
    if (chemin.startsWith('/assets/')) continue
    if (/\.[a-z0-9]{2,5}$/i.test(chemin)) continue
    trouves.add(url)
  }
  return [...trouves]
}

// Garde-fou longueurs, mesure sur le HTML genere et non sur la source.
//
// `verifierLongueurs()` plus haut ne lit que `src/Blog.jsx`. Les autres sources
// de meta (Projets.jsx, PagesSeo.jsx, Quiz.jsx, AuditApp.jsx) lui echappaient :
// l'audit du 21/09/2026 a trouve /projets/ avec une description de 156
// caracteres, passee sans alerte. Ce controle-ci lit le resultat final, donc il
// couvre toutes les sources d'un coup, y compris celles ajoutees plus tard.
function metaHorsLimites(html) {
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) return []
  const ecarts = []
  const titre = html.match(/<title>([\s\S]*?)<\/title>/)
  const desc = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/)
  const propre = (v) => v.replace(/\s+/g, ' ').trim()

  if (!titre) ecarts.push('title absent')
  // 20/12/2026 : un commentaire glissé entre path et title dans appliquerMeta a donné <title>undefined</title>
  // sans rien bloquer. Un titre ou une description « undefined » ou vide fait maintenant échouer le build.
  else if (['', 'undefined', 'null'].includes(propre(titre[1]))) ecarts.push(`title vide ou « ${propre(titre[1])} »`)
  else if (propre(titre[1]).length > LIMITE_META_TITRE) {
    ecarts.push(`title de ${propre(titre[1]).length} caracteres (max ${LIMITE_META_TITRE})`)
  }
  if (!desc) ecarts.push('description absente')
  else if (['', 'undefined', 'null'].includes(propre(desc[1]))) ecarts.push(`description vide ou « ${propre(desc[1])} »`)
  else if (propre(desc[1]).length > LIMITE_DESCRIPTION) {
    ecarts.push(`description de ${propre(desc[1]).length} caracteres (max ${LIMITE_DESCRIPTION})`)
  }
  return ecarts
}

const fautes = []
const fautesMeta = []
for (const fichier of pagesGenerees) {
  const html = readFileSync(fichier, 'utf-8')
  const mauvais = liensSansBarre(html)
  if (mauvais.length) fautes.push(`${fichier.replace(distDir, '')} : ${mauvais.join(', ')}`)
  const ecarts = metaHorsLimites(html)
  if (ecarts.length) fautesMeta.push(`${fichier.replace(distDir, '')} : ${ecarts.join(', ')}`)
}

if (fautesMeta.length) {
  console.error('\n✗ Meta hors limites sur des pages indexables :')
  for (const f of fautesMeta) console.error(`  - ${f}`)
  console.error('\nCorrige la source correspondante (Blog.jsx, PagesSeo.jsx, Quiz.jsx, Projets.jsx, AuditApp.jsx).\n')
  process.exit(1)
}

if (fautes.length) {
  console.error('\n✗ Liens internes sans barre finale (chacun = une redirection 301) :')
  for (const f of fautes) console.error(`  - ${f}`)
  console.error('\nUtilise lienInterne() / urlPublique() au lieu d\'ecrire le chemin a la main.\n')
  process.exit(1)
}
console.log(`✓ Liens internes verifies : ${pagesGenerees.length} pages, aucune redirection interne`)
console.log(`✓ Meta du HTML genere verifiees : toutes sources confondues, dans les limites (${LIMITE_META_TITRE} / ${LIMITE_DESCRIPTION})`)

console.log('Done! All route pages generated.')
