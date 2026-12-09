// LE TÉLÉCHARGEMENT DES ÉCRANS D'UNE MAQUETTE : les règles pures.
//
// Une maquette vendue seule (devis maquette de Nowork, 8 décembre 2026) promet
// « chaque écran à télécharger en image depuis le lien ». Les écrans sont ceux
// de la page, rendus par le navigateur : l'image est toujours celle que le
// client voit, jamais une copie qui aurait vieilli.
//
// Ce fichier n'importe rien : `npm test` l'exécute tel quel.

/** « Réservation en deux gestes » → « reservation-en-deux-gestes ». */
export function enSlug(texte) {
  return String(texte ?? '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    || 'ecran'
}

/**
 * Le nom du fichier d'un écran : son rang dans la page (01, 02…), puis son nom.
 * Le rang garde l'ordre du parcours dans le dossier du client.
 */
export function nomImage(rang, nom, total = 0) {
  const chiffres = Math.max(2, String(total || rang).length)
  return `${String(rang).padStart(chiffres, '0')}-${enSlug(nom)}.png`
}

/** Le nom du .zip de toute la maquette. */
export function nomArchive(nomProjet) {
  return `${enSlug(nomProjet)}-ecrans.zip`
}

/**
 * Les noms des images de toute la page, dans l'ordre. Deux écrans du même nom
 * (deux états d'une même page) reçoivent chacun le leur : un fichier n'en
 * écrase jamais un autre dans le .zip.
 */
export function nomsDesImages(noms) {
  const vus = new Map()
  return noms.map((nom, i) => {
    const base = nomImage(i + 1, nom, noms.length)
    const n = (vus.get(base) ?? 0) + 1
    vus.set(base, n)
    return n === 1 ? base : base.replace(/\.png$/, `-${n}.png`)
  })
}

/**
 * Les polices à embarquer dans les images : seulement celles que les écrans
 * utilisent. Le site charge toutes ses polices Google (1,4 Mo : quatre
 * familles, toutes les graisses, cyrillique et vietnamien compris) : les
 * embarquer dans chaque image rendait le .zip d'une maquette interminable.
 *
 * `css` : les règles @font-face, telles que html-to-image les rend.
 * `familles` : les noms de police lus sur les écrans (sans guillemets).
 * `usage` (facultatif) : `caracteres`, les caractères écrits sur les écrans ;
 *   `graisses`, les graisses employées (400, 600…). Sans eux : le latin
 *   (« A » ou « œ »), toutes graisses.
 */
export function policesUtiles(css, familles, usage = {}) {
  const voulues = new Set([...familles].map(f => f.trim().replace(/^["']|["']$/g, '').toLowerCase()))
  const codes = usage.caracteres ? [...new Set([...String(usage.caracteres)].map(c => c.codePointAt(0)))].filter(c => c > 32) : [0x41, 0x153]
  const graisses = usage.graisses ? [...usage.graisses].map(Number).filter(n => n > 0) : null
  const blocs = String(css ?? '').match(/@font-face\s*{[^}]*}/g) ?? []
  return blocs.filter(bloc => {
    const famille = (bloc.match(/font-family:\s*([^;]+);/) || [])[1]
    if (!famille || !voulues.has(famille.trim().replace(/^["']|["']$/g, '').toLowerCase())) return false
    const graisse = (bloc.match(/font-weight:\s*([^;]+);/) || [])[1]
    if (graisses && graisse && !graisses.some(g => graisseDans(graisse, g))) return false
    const plage = (bloc.match(/unicode-range:\s*([^;]+);/) || [])[1]
    return !plage || codes.some(c => couvre(plage, c))
  }).join('\n')
}

/** « 400 », « 100 900 » (police variable), « bold » : la graisse `g` y entre-t-elle ? */
export function graisseDans(valeur, g) {
  const v = String(valeur).trim().replace('normal', '400').replace('bold', '700')
  const [a, b] = v.split(/\s+/).map(Number)
  if (!(a > 0)) return true
  return b > 0 ? g >= a && g <= b : g === a
}

/**
 * Une plage `unicode-range` contient-elle ce caractère ? Le navigateur
 * l'écrit à sa façon (« U+0-FF », « U+0000-00FF », « U+4?? ») : on lit les
 * nombres, jamais le texte.
 */
export function couvre(plage, code) {
  return String(plage).split(',').some(morceau => {
    const m = morceau.trim().match(/^U\+([0-9A-F?]+)(?:-([0-9A-F]+))?$/i)
    if (!m) return false
    const debut = parseInt(m[1].replace(/\?/g, '0'), 16)
    const fin = m[2] ? parseInt(m[2], 16) : parseInt(m[1].replace(/\?/g, 'F'), 16)
    return code >= debut && code <= fin
  })
}

/** Les familles de police d'une liste de valeurs `font-family` calculées. */
export function famillesDe(valeurs) {
  const familles = new Set()
  for (const v of valeurs) for (const f of String(v ?? '').split(',')) {
    const nom = f.trim().replace(/^["']|["']$/g, '')
    if (nom) familles.add(nom)
  }
  return familles
}
