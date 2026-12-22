// « AJOUTER À MON AGENDA », APRÈS LA RÉSERVATION (Noé, 22/12/2026 : « tu mets les icônes Google Agenda, Apple Agenda, et
// s'il clique, ça ouvre la pop-up de son téléphone »). L'écran : `AjouterAgenda.jsx`.
//
// GOOGLE : un lien, qui ouvre l'événement déjà rempli. APPLE, OUTLOOK ET LES AUTRES : un fichier `.ics` fabriqué dans la
// page, sans serveur. Essayé sur iPhone (iOS 26, Safari) : il ouvre la fenêtre « Ajouter » du téléphone. Sur un ordinateur,
// le fichier se télécharge et s'ouvre dans l'agenda.
//
// DANS INSTAGRAM, FACEBOOK, LINKEDIN OU TIKTOK, la page s'ouvre dans leur navigateur à eux, qui ne télécharge pas ce genre
// de fichier : on n'y propose que Google, plutôt qu'un bouton qui ne fait rien.

const DUREE_MS = 30 * 60 * 1000
const TITRE = 'Appel avec Noé Calmes'

const dateAgenda = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '') // 20261230T150000Z
const protege = (texte) => texte.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n')

export function detailsAppel({ visio, numero }) {
  return visio
    ? "Le lien de la visio est dans l'e-mail de confirmation."
    : `Noé t'appelle${numero ? ` au ${numero.replace(/\u00a0/g, ' ')}` : ''}.`
}

export function lienGoogle({ start, visio, numero }) {
  const debut = Date.parse(start)
  const lien = new URL('https://calendar.google.com/calendar/render')
  lien.search = new URLSearchParams({
    action: 'TEMPLATE', text: TITRE, dates: `${dateAgenda(debut)}/${dateAgenda(debut + DUREE_MS)}`, details: detailsAppel({ visio, numero }),
  })
  return lien.toString()
}

// `demande` donne un identifiant stable : ajouter deux fois le même appel ne fait pas deux événements.
export function fichierAgenda({ start, visio, numero, demande }, maintenant = Date.now()) {
  const debut = Date.parse(start)
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//noecalmes.fr//Appel//FR', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:appel-${demande}@noecalmes.fr`, `DTSTAMP:${dateAgenda(maintenant)}`,
    `DTSTART:${dateAgenda(debut)}`, `DTEND:${dateAgenda(debut + DUREE_MS)}`,
    `SUMMARY:${protege(TITRE)}`, `DESCRIPTION:${protege(detailsAppel({ visio, numero }))}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${protege(TITRE)}`, 'TRIGGER:-PT15M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')
}

// Les agendas à proposer sur cet appareil. Apple n'a de sens que sur un appareil Apple, et passe devant sur iPhone.
export function agendasProposes(navigateur = '') {
  if (/Instagram|FBAN|FBAV|FB_IAB|LinkedInApp|TikTok|musical_ly|BytedanceWebview/i.test(navigateur)) return ['google']
  if (/iPhone|iPad|iPod/.test(navigateur)) return ['apple', 'google', 'autre']
  return /Macintosh/.test(navigateur) ? ['google', 'apple', 'autre'] : ['google', 'autre']
}
