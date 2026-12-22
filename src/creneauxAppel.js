// LES CRÉNEAUX DE L'APPEL, DANS NOTRE PROPRE CALENDRIER (22/12/2026, Noé : « il faut mieux faire notre propre
// calendrier, parce que Cal.com, il faudra remettre les questions »). L'écran : `ChoisirCreneau.jsx`.
//
// TOUT PASSE PAR NOWORK (`functions/demandeSite`, adresses `/creneaux` et `/reserver`) : il croise l'agenda de Noé (lu par
// Cal.com), les rendez-vous de Nowork, la pause entre deux rendez-vous et ses disponibilités (Nowork › Réglages). Les
// heures sont relues à chaque ouverture : un rendez-vous ajouté ou retiré se voit dès que la page est actualisée.
// NOÉ PEUT TOUT COUPER dans Nowork (22/12/2026, « si je switch, ça propose plus de rendez-vous après contact ») : `null` ici,
// et l'écran de fin dit seulement qu'il appelle.
// CAL.COM RESTE DERRIÈRE, invisible : il pose l'appel dans l'agenda, envoie les e-mails et prévient Nowork.
//
// EN APERÇU LOCAL (sans adresse Nowork), les vrais créneaux d'aujourd'hui sont lus chez Cal.com, et rien n'est réservé. Les
// heures prises y sont devinées (`prisDevines`) : en ligne, Nowork les donne.

const CRENEAUX_APERCU = 'https://api.cal.com/v2/slots?username=noecalmes-app&eventTypeSlug=appel'
const FUSEAU_NOE = 'Europe/Paris'
const JOURS_PROPOSES = 30
const DEMI_HEURE = 30 * 60 * 1000
const ATTENTE_MAX_MS = 30000
// Un Canadien ne veut pas voir « 3 h 45 » : seulement les heures où l'on répond au téléphone, chez lui.
const HEURE_MIN = 7
const HEURE_MAX = 22

export function fuseauVisiteur() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || FUSEAU_NOE
  } catch {
    return FUSEAU_NOE
  }
}

// CHANGER DE FUSEAU, comme sur Cal.com (Noé, 22/12/2026). Celui du visiteur est trouvé tout seul ; la liste sert à celui qui
// voyage ou dont l'appareil est mal réglé. Courte exprès : les endroits d'où l'on écrit à Noé. Un autre fuseau s'y ajoute.
export const FUSEAUX = [
  ['Europe/Paris', 'Heure de Paris'], ['Europe/London', 'Heure de Londres'], ['Africa/Casablanca', 'Heure de Casablanca'],
  ['Africa/Algiers', "Heure d'Alger et Tunis"], ['Africa/Abidjan', "Heure de Dakar et d'Abidjan"], ['Africa/Douala', 'Heure de Douala et Kinshasa'],
  ['Asia/Dubai', 'Heure de Dubaï'], ['Indian/Reunion', 'Heure de La Réunion'], ['Indian/Mayotte', 'Heure de Mayotte et Madagascar'],
  ['America/Guadeloupe', 'Heure des Antilles'], ['America/Cayenne', 'Heure de Guyane'], ['America/Toronto', 'Heure de Montréal'],
  ['America/Vancouver', 'Heure de Vancouver'], ['Pacific/Noumea', 'Heure de Nouvelle-Calédonie'], ['Pacific/Tahiti', 'Heure de Tahiti'],
]

// Deux fuseaux qui donnent la même heure, été comme hiver : Bruxelles et Paris.
function memeHeure(a, b, ms) {
  return [ms, ms + 182 * 86400000].every((quand) => {
    const [x, y] = [morceaux(quand, a), morceaux(quand, b)]
    return x.day === y.day && x.hour === y.hour && x.minute === y.minute
  })
}

// La liste à proposer, et la ligne choisie : `{ choisi, liste: [{ fuseau, nom }] }`.
export function choixFuseaux(fuseau, ms = Date.now()) {
  const liste = FUSEAUX.map(([cle, nom]) => ({ fuseau: cle, nom }))
  const connu = liste.find((f) => f.fuseau === fuseau) || liste.find((f) => memeHeure(f.fuseau, fuseau, ms))
  if (connu) return { choisi: connu.fuseau, liste }
  const nom = nomDuFuseau(fuseau, ms) || 'Heure de Paris'
  return { choisi: fuseau, liste: [{ fuseau, nom: nom.charAt(0).toUpperCase() + nom.slice(1) }, ...liste] }
}

function morceaux(ms, fuseau) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: fuseau, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(ms))
  return Object.fromEntries(parts.map((p) => [p.type, p.value]))
}

// Les créneaux rangés par jour, à l'heure du visiteur. Un seul par demi-heure (le premier libre) : un tous les quarts
// d'heure faisait une liste de plus de trente lignes. `pris` : les heures déjà prises, montrées barrées.
// AUCUN JOUR NE DISPARAÎT (Noé, 22/12/2026 : « grisé, pas enlevé ») : un jour tout pris, un dimanche ou un jour fermé reste à
// sa place, grisé (`plein`).
export function creneauxParJour({ libres = [], pris = [] } = {}, fuseau) {
  const lire = (liste, estPris) => liste.map((iso) => ({ ms: Date.parse(iso), pris: estPris })).filter((c) => Number.isFinite(c.ms))
  const debuts = [...lire(libres, false), ...lire(pris, true)].sort((a, b) => a.ms - b.ms)
  const jours = new Map()
  let derniere = null
  for (const { ms, pris: estPris } of debuts) {
    const tranche = Math.floor(ms / DEMI_HEURE)
    if (tranche === derniere) continue
    const m = morceaux(ms, fuseau)
    const heure = Number(m.hour)
    if (heure < HEURE_MIN || heure >= HEURE_MAX) continue
    derniere = tranche
    const jour = `${m.year}-${m.month}-${m.day}`
    if (!jours.has(jour)) jours.set(jour, [])
    jours.get(jour).push({ start: new Date(ms).toISOString(), heure: heureLisible(m), matin: heure < 13, pris: estPris })
  }
  if (!jours.size) return []
  const [premier] = jours.keys()
  const dernier = [...jours.keys()].at(-1)
  const suite = []
  for (let ms = Date.parse(`${premier}T12:00:00Z`); ; ms += 86400000) {
    const jour = new Date(ms).toISOString().slice(0, 10)
    const creneaux = jours.get(jour) || []
    suite.push({ jour, creneaux, plein: creneaux.every((c) => c.pris) })
    if (jour >= dernier) return suite
  }
}

const heureLisible = (m) => `${Number(m.hour)}\u00a0h${m.minute === '00' ? '' : `\u00a0${m.minute}`}`

// « mer. », « 23 », « déc. » : les trois lignes d'un jour. Midi UTC : la date ne peut pas glisser d'un jour.
export function jourLisible(jour) {
  const date = new Date(`${jour}T12:00:00Z`)
  const lire = (options) => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...options }).format(date)
  return {
    semaine: lire({ weekday: 'short' }), numero: String(date.getUTCDate()), mois: lire({ month: 'short' }),
    court: lire({ weekday: 'short', day: 'numeric', month: 'short' }).replace(/ 1 /, ' 1er '),
    entier: lire({ weekday: 'long', day: 'numeric', month: 'long' }).replace(/ 1 /, ' 1er '),
  }
}

// Le jour d'une heure, dans un fuseau : « 2026-12-23 ».
export function jourDe(start, fuseau) {
  const m = morceaux(Date.parse(start), fuseau)
  return `${m.year}-${m.month}-${m.day}`
}

// « mercredi 23 décembre à 10 h 30 », à l'heure du visiteur.
export function quandLisible(start, fuseau) {
  return `${jourLisible(jourDe(start, fuseau)).entier} à ${heureLisible(morceaux(Date.parse(start), fuseau))}`
}

// À dire seulement quand l'heure du visiteur n'est pas celle de Paris : « heure de La Réunion ».
export function nomDuFuseau(fuseau, ms = Date.now()) {
  const ici = morceaux(ms, fuseau)
  const paris = morceaux(ms, FUSEAU_NOE)
  if (ici.hour === paris.hour && ici.minute === paris.minute) return ''
  return new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, timeZoneName: 'longGeneric' })
    .formatToParts(new Date(ms)).find((p) => p.type === 'timeZoneName')?.value || fuseau
}

// Aperçu local seulement. Une heure libre un autre mercredi mais pas celui-ci est prise ce mercredi-là, au même quart d'heure
// (une journée qui s'ouvre à 9 h 45 se grise à 9 h 45, pas à 9 h 30).
export function prisDevines(libres, des, jusqua) {
  const tranches = new Set(libres.map((iso) => Math.floor(Date.parse(iso) / DEMI_HEURE)))
  const dans = (t) => {
    const m = morceaux(t * DEMI_HEURE, FUSEAU_NOE)
    return `${new Date(`${m.year}-${m.month}-${m.day}T12:00:00Z`).getUTCDay()} ${m.hour}:${m.minute}`
  }
  const ouvertes = new Map()
  for (const iso of libres) {
    const [t, reste] = [Math.floor(Date.parse(iso) / DEMI_HEURE), Date.parse(iso) % DEMI_HEURE]
    ouvertes.set(dans(t), Math.min(reste, ouvertes.get(dans(t)) ?? DEMI_HEURE))
  }
  const pris = []
  for (let t = Math.floor(des / DEMI_HEURE); t * DEMI_HEURE < jusqua; t++) {
    const debut = t * DEMI_HEURE + (ouvertes.get(dans(t)) ?? NaN)
    if (!tranches.has(t) && debut > des) pris.push(new Date(debut).toISOString())
  }
  return pris
}

async function appeler(url, options = {}) {
  const coupure = new AbortController()
  const minuterie = setTimeout(() => coupure.abort(), ATTENTE_MAX_MS)
  try {
    const reponse = await fetch(url, { ...options, signal: coupure.signal })
    if (!reponse.ok) throw new Error(`calendrier : ${reponse.status}`)
    return await reponse.json()
  } finally {
    clearTimeout(minuterie)
  }
}

// Les heures libres et prises des trente prochains jours (`{ libres, pris }`, à ranger par `creneauxParJour`), ou `null` si Noé a coupé les réservations. Lève une erreur si le calendrier ne répond pas.
export async function lireCreneaux(nowork) {
  if (nowork) {
    const lus = await appeler(`${nowork}/creneaux`)
    return lus.ferme ? null : lus
  }
  const jour = (decalage) => new Date(Date.now() + decalage * 86400000).toISOString().slice(0, 10)
  const { data } = await appeler(`${CRENEAUX_APERCU}&start=${jour(0)}&end=${jour(JOURS_PROPOSES)}`, { headers: { 'cal-api-version': '2024-09-04' } })
  const libres = Object.values(data || {}).flat().map((c) => c?.start)
    // Jamais le jour même, comme le réglage d'office de Nowork (« À partir du lendemain »). En ligne, c'est Nowork qui l'applique.
    .filter((iso) => Date.parse(iso) && jourDe(iso, FUSEAU_NOE) > jourDe(new Date().toISOString(), FUSEAU_NOE))
  return { libres, pris: prisDevines(libres, Date.now(), Date.now() + (JOURS_PROPOSES - 1) * 86400000) }
}

// L'appel réservé, prêt à afficher, à l'heure choisie. Celui qui a choisi « Heure de Paris » depuis Montréal le voit écrit.
export function appelLisible({ start, visio }, fuseau) {
  const ms = Date.parse(start)
  const dit = nomDuFuseau(fuseau, ms) || (nomDuFuseau(fuseauVisiteur(), ms) ? 'heure de Paris' : '')
  return { start, quand: quandLisible(start, fuseau), fuseau: dit, visio: Boolean(visio) }
}

// Où en est une demande déjà envoyée : `{ connue, reserver, start, visio }` (`reserver` : le site propose-t-il un rendez-vous ?), ou `null` si Nowork ne répond pas (on ne change rien).
export async function suivre(nowork, demande) {
  try {
    return await appeler(`${nowork}/suivi?demande=${encodeURIComponent(demande)}`)
  } catch {
    return null
  }
}

// Rend `{ issue, start, visio }` : 'reserve', 'refuse' (l'heure vient d'être prise), 'deja' (il a déjà un rendez-vous),
// 'ferme' (Noé vient de couper les réservations), 'numero' (Cal.com ne reconnaît pas son numéro : la visio reste possible) ou
// 'inconnu' (pas de confirmation). Sans réponse, un second essai : la même demande ne réserve jamais deux fois.
export async function reserver(nowork, corps) {
  const options = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) }
  for (const attente of [0, 1500]) {
    if (attente) await new Promise((suite) => setTimeout(suite, attente))
    try {
      const { issue, start, visio } = await appeler(`${nowork}/reserver`, options)
      return { issue: ['reserve', 'refuse', 'deja', 'ferme', 'numero'].includes(issue) ? issue : 'inconnu', start, visio }
    } catch { /* second essai, puis « inconnu » */ }
  }
  return { issue: 'inconnu' }
}
