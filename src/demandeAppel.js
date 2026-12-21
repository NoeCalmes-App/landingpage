// LA DEMANDE D'APPEL : UN FORMULAIRE COURT, EN RÉSERVE (21/12/2026). IL N'EST PAS EN LIGNE.
//
// LA DÉCISION (Noé, 21/12/2026) : le site GARDE le calendrier Cal.com. Le formulaire reste dans le code « si on veut
// basculer ». Pourquoi le calendrier : Noé est seul, celui qui choisit son créneau décroche, alors qu'un formulaire
// l'oblige à rappeler et à courir après les gens ; les agences qui prennent un formulaire (Appstronaute, Le
// Backyard) ont une équipe pour rappeler vite. Le formulaire redeviendrait le bon choix si Google amenait des
// visiteurs qui comparent des prestataires : à mettre alors sur les pages qui viennent de Google.
//
// CE QU'IL FAIT : deux questions à toucher du doigt (son délai, son budget), trois champs (prénom, téléphone,
// e-mail), un bouton, puis « C'est noté, je t'appelle ». Il REMPLACE le calendrier, il ne s'y ajoute pas (Noé :
// « trop de questions, ça donne pas envie », « pas laisser le choix »). Écartés le même jour : l'activité, l'idée,
// « ce budget, tu l'as déjà ? », l'accord de confidentialité, et le calendrier proposé après l'envoi. (Ce dernier
// marchait : Cal.com s'ouvre déjà rempli quand le `config` du widget reçoit `name`, `email`, `attendeePhoneNumber`
// et chaque réponse sous l'identifiant de sa question. Vérifié le 21/12/2026.)
//
// LES RÉPONSES GARDÉES sont celles de l'événement Cal.com, MOT POUR MOT (nowork/functions/rendezVous/questions.cjs) :
// Nowork sait déjà les lire (l'horloge du délai se choisit par le DÉBUT de la réponse, le budget par sa tranche).
// `courts` n'est que le texte de la pastille ; ce qui part reste la phrase entière.
//
// ⚠️ POUR BASCULER, dans cet ordre :
//   1. Nowork doit savoir recevoir la demande : une fonction publique sur le modèle de `inscriptionNewsletter`
//      (piège à robots `site`, limite par connexion), qui crée ou retrouve la fiche par le téléphone puis l'e-mail
//      comme le fait déjà `calcomWebhook`, y range `lancement` et `budget`, et envoie à Noé sa notification. À
//      déployer à la main. Rien de cela n'existe encore.
//   2. Poser son adresse dans `VITE_DEMANDE_APPEL_URL` (sans elle, RIEN N'EST ENVOYÉ : le formulaire affiche
//      « C'est noté » sans rien transmettre).
//   3. Passer `DEMANDE_EN_LIGNE` à vrai. Le test `demandeAppel.test.js` le signale : c'est voulu.
// POUR LE VOIR sans basculer : en local (`npm run dev`), l'accueil avec `?formulaire=1`.

export const DEMANDE_EN_LIGNE = false

export const LANCEMENT = {
  cle: 'lancement',
  titre: 'Quand veux-tu lancer ton application ?',
  choix: ['Dans le mois (sous 30 jours)', "D'ici 3 mois", 'Je me renseigne seulement (+3 mois)'],
  courts: ['Dans le mois', "D'ici 3 mois", 'Je me renseigne'],
}

// Des tranches, sans prix écrit dans la question (Noé, 30/11/2026 : son prix dépend du projet).
export const BUDGET = {
  cle: 'budget',
  titre: 'Quel budget as-tu prévu pour ton projet ?',
  choix: ['De 5 000 à 10 000 €', 'De 10 000 à 15 000 €', 'De 15 000 à 20 000 €', 'Plus de 20 000 €'],
}

export const REPONSES_VIDES = { lancement: '', budget: '', prenom: '', telephone: '', email: '' }

// À L'ÉCRAN SEULEMENT : les espaces qui ne doivent pas couper (« 10 000 € », le « ? » d'un titre).
// La valeur gardée et envoyée reste le texte de Cal.com, à la lettre.
const INSECABLE = '\u00a0'
export function aLEcran(texte) {
  return texte
    .replace(/(\d) (?=\d{3})/g, `$1${INSECABLE}`)
    .replace(/ (?=[€?])/g, INSECABLE)
    .replace(/ à (?=\d)/g, ` à${INSECABLE}`)
}

// Une tranche de budget sur DEUX lignes dans sa pastille (« De 10 000 » / « à 15 000 € ») : sur téléphone, la
// tranche entière ne tient pas sur une ligne, et toutes les pastilles doivent se ressembler.
export function enDeuxLignes(choix) {
  const tranche = choix.match(/^(De [\d ]+) (à .+)$/) || choix.match(/^(Plus de) (.+)$/)
  return tranche ? [tranche[1], tranche[2]] : [choix]
}

const propre = (texte) => String(texte ?? '').replace(/\s+/g, ' ').trim()

export function emailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(propre(email))
}

// Le numéro au format international, ou '' s'il est incomplet. « 06 12 34 56 78 » donne « +33612345678 » ; un
// numéro écrit avec « + » ou « 00 » est gardé tel quel. Rien n'est deviné pour un numéro étranger sans indicatif.
export function telephoneInternational(telephone) {
  const brut = propre(telephone)
  const chiffres = brut.replace(/\D/g, '')
  if (brut.startsWith('+')) return chiffres.length >= 9 && chiffres.length <= 15 ? `+${chiffres}` : ''
  if (chiffres.startsWith('00')) return chiffres.length >= 11 && chiffres.length <= 17 ? `+${chiffres.slice(2)}` : ''
  if (/^0[1-9]\d{8}$/.test(chiffres)) return `+33${chiffres.slice(1)}`
  return ''
}

// Le prénom pour « C'est noté, … » : le premier mot de ce qu'il a écrit, tel qu'il l'a écrit.
export function prenomDe(nom) {
  return propre(nom).split(' ')[0] || ''
}

const CHOISIR = 'Choisis une réponse.'

// Ce qui manque, par champ. Un objet vide : la demande peut partir.
export function erreursDemande(reponses) {
  const erreurs = {}
  if (!LANCEMENT.choix.includes(reponses.lancement)) erreurs.lancement = CHOISIR
  if (!BUDGET.choix.includes(reponses.budget)) erreurs.budget = CHOISIR
  if (propre(reponses.prenom).length < 2) erreurs.prenom = 'Écris ton prénom.'
  if (!telephoneInternational(reponses.telephone)) erreurs.telephone = 'Ce numéro ne semble pas complet.'
  if (!emailValide(reponses.email)) erreurs.email = 'Cette adresse e-mail ne semble pas complète.'
  return erreurs
}

// Ce qui part à Nowork à l'envoi. `site` est le piège à robots (vide chez un humain), comme pour la newsletter.
export function corpsDemande(reponses, { page = '/', utm = {}, piege = '' } = {}) {
  return {
    prenom: propre(reponses.prenom),
    telephone: telephoneInternational(reponses.telephone),
    email: propre(reponses.email).toLowerCase(),
    lancement: reponses.lancement,
    budget: reponses.budget,
    page,
    utm,
    site: piege,
  }
}
