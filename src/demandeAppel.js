// LA DEMANDE D'APPEL : LE FORMULAIRE À TROIS BESOINS, PUIS L'APPEL EN OPTION (22/12/2026). PAS ENCORE EN LIGNE.
//
// LA DEMANDE DE NOÉ (22/12/2026) : ses contenus lui amènent trois sortes de personnes (créer une application, refaire
// la sienne, une maquette), et celui qui veut une maquette partait en voyant « De 5 000 à 10 000 € ». Donc le besoin
// d'abord, puis TROIS questions propres à ce besoin (« mettre à chaque fois trois questions »), puis les coordonnées.
// Envoyé, c'est FINI : Noé rappelle. Réserver l'appel tout de suite est « un plus », jamais une étape de plus (il
// craignait « j'avais pas fini finalement »). Cela remplace sa décision de la veille (garder le calendrier seul).
//
// LES COORDONNÉES À LA FIN : c'est la forme testée contre un formulaire d'une page (Instapage, test A/B, 25 500 visites
// par variante, environ +20 % de demandes). Aucun chiffre trouvé sur l'ordre seul. L'en-tête de la carte l'annonce dès le
// premier écran, pour que personne ne soit surpris au bout.
//
// CE FICHIER : les règles pures (questions, pays du téléphone, contrôles, ce qui part). Les écrans : `DemandeAppel.jsx`.
// Le choix du créneau : `ChoisirCreneau.jsx` et `creneauxAppel.js`.
//
// CE QUI PART À NOWORK EST LA PHRASE ENTIÈRE, MOT POUR MOT. Pour l'application, ce sont les questions et les réponses de
// l'événement Cal.com (nowork/functions/rendezVous/questions.cjs) : Nowork lit le délai par le DÉBUT de la réponse et
// affiche le budget tel quel. Ne rien reformuler dans `choix` sans changer nowork/functions/demandeSite/questions.cjs.
//
// ALLUMÉ LE 23/12/2026, après un vrai essai complet (Nowork, Cal.com, e-mails, annulation). L'adresse de la fonction est
// `VITE_DEMANDE_APPEL_URL`, dans `.env.production` : elle ne sert qu'au site en ligne. Sans adresse, le calendrier d'avant
// reste affiché. En local (`npm run dev`), le formulaire se voit et rien n'est envoyé.
// ⚠️ POUR REVENIR AU CALENDRIER CAL.COM : `DEMANDE_EN_LIGNE` à faux, rien d'autre.

export const DEMANDE_EN_LIGNE = true

// Le formulaire prend-il la place du calendrier ? Partout depuis le 25/12/2026 : l'accueil, `/rendez-vous` (les boutons de
// toutes les autres pages) et la ressource LinkedIn. Avant, `/rendez-vous` gardait le calendrier Cal.com.
export function formulaireAffiche({ enLigne, urlDemande, apercuLocal }) {
  return Boolean((enLigne && urlDemande) || apercuLocal)
}

const DELAIS = ['Dans le mois (sous 30 jours)', "D'ici 3 mois", 'Je me renseigne seulement (+3 mois)']
const TITRE_BUDGET = 'Quel budget as-tu prévu pour ton projet ?'
const IDEE = { cle: 'idee', titre: 'Ton projet en une phrase (facultatif)', exemple: 'Réserver mes cours en ligne', obligatoire: false }

// Les trois besoins. `questions` : trois, une par écran, le budget toujours en dernier. `champ` : le quatrième champ des
// coordonnées. `programme` : les trois lignes à gauche du panneau (après « | » : sur ordinateur seulement). ⚠️ PROPOSÉS, à valider par Noé à l'écran : le
// programme de la refonte et de la maquette, et leur première question (`objectif`).
export const BESOINS = [
  {
    cle: 'application',
    titre: 'Créer une application',
    detail: 'À télécharger, sur internet, ou\u00a0les\u00a0deux.',
    programme: ["Tu me racontes ton projet| d'application", "Je te donne mes conseils d'expert", 'Et tu repars avec une fourchette de prix'],
    questions: [
      {
        cle: 'activite',
        titre: 'As-tu déjà une activité dans ce domaine ?',
        choix: [
          "Oui, c'est mon métier, j'ai déjà des clients ou des contacts",
          "Je connais bien le domaine, sans clients pour l'instant",
          "Non, c'est nouveau pour moi",
        ],
      },
      { cle: 'lancement', titre: 'Quand veux-tu lancer ton application ?', choix: DELAIS },
      { cle: 'budget', titre: TITRE_BUDGET, choix: ['De 5 000 à 10 000 €', 'De 10 000 à 15 000 €', 'De 15 000 à 20 000 €', 'Plus de 20 000 €'] },
    ],
    champ: IDEE,
  },
  {
    cle: 'refonte',
    titre: 'Améliorer mon application',
    detail: 'Refonte complète ou partielle.',
    programme: ['Tu me montres ton application', 'Je te dis ce que je changerais', 'Et tu repars avec une fourchette de prix'],
    questions: [
      {
        cle: 'objectif',
        titre: "Qu'est-ce qui ne va pas dans ton application ?",
        choix: ['Son design est vieillissant', "Trop peu d'utilisateurs paient", 'Elle a des bugs ou des lenteurs', 'Il lui manque des fonctionnalités'],
      },
      { cle: 'lancement', titre: 'Quand veux-tu commencer ?', choix: DELAIS },
      { cle: 'budget', titre: TITRE_BUDGET, choix: ['De 1 000 à 3 000 €', 'De 3 000 à 5 000 €', 'De 5 000 à 10 000 €', 'Plus de 10 000 €'] },
    ],
    champ: { cle: 'application', titre: 'Le nom de ton application, ou son lien', exemple: 'monapplication.fr', obligatoire: true },
  },
  {
    cle: 'maquette',
    titre: 'Créer une maquette',
    detail: 'Le logo, les couleurs et les écrans.',
    programme: ['Tu me racontes ton projet', 'Je te dis comment je la dessinerais', 'Et tu repars avec un prix'],
    questions: [
      {
        cle: 'objectif',
        titre: 'À quoi va te servir ta maquette ?',
        choix: ['Voir mon idée en images', 'La montrer à mes clients ou à des investisseurs', 'La faire développer ensuite'],
      },
      { cle: 'lancement', titre: 'Quand veux-tu démarrer ta maquette ?', choix: DELAIS },
      { cle: 'budget', titre: TITRE_BUDGET, choix: ['De 1 000 à 2 000 €', 'De 2 000 à 3 000 €', 'Plus de 3 000 €'] },
    ],
    champ: IDEE,
  },
]

export const REPONSES_VIDES = {
  besoin: '', activite: '', objectif: '', lancement: '', budget: '', nom: '', pays: 'FR', telephone: '', email: '', idee: '', application: '',
}

export function besoinDe(cle) {
  return BESOINS.find((besoin) => besoin.cle === cle) || null
}

// Changer de besoin garde ce qui vaut encore (son délai, ses coordonnées) et oublie le reste : une tranche de budget
// d'application ne doit jamais partir avec une maquette.
export function choisirBesoin(reponses, cle) {
  const besoin = besoinDe(cle)
  if (!besoin) return reponses
  const suite = { ...reponses, besoin: cle }
  for (const nom of ['activite', 'objectif', 'lancement', 'budget']) {
    const question = besoin.questions.find((q) => q.cle === nom)
    if (!question || !question.choix.includes(reponses[nom])) suite[nom] = ''
  }
  return suite
}

// À L'ÉCRAN SEULEMENT : les espaces qui ne doivent pas couper (« 10 000 € », le « ? » d'un titre, « ou à des… »).
// La valeur gardée et envoyée reste le texte d'origine, à la lettre.
const INSECABLE = '\u00a0'
export function aLEcran(texte) {
  return texte
    .replace(/(\d) (?=\d{3})/g, `$1${INSECABLE}`)
    .replace(/ (?=[€?])/g, INSECABLE)
    .replace(/ à (?=\d)/g, ` à${INSECABLE}`)
    .replace(/ ou à des /g, ` ou${INSECABLE}à${INSECABLE}des${INSECABLE}`)
    .replace(/ ou des (?=lenteurs)/g, ` ou${INSECABLE}des${INSECABLE}`)
    .replace(/ne va pas/g, `ne${INSECABLE}va${INSECABLE}pas`)
}

const propre = (texte) => String(texte ?? '').replace(/\s+/g, ' ').trim()

export function emailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(propre(email))
}

// ===== LE TÉLÉPHONE, PAYS PAR PAYS =====
// Noé rappelle : un numéro sans son pays ne sert à rien. Avant, « 0470 12 34 56 » (Belgique) était refusé et rien ne
// disait pourquoi. Les pays francophones, et « Autre pays », où l'on écrit l'indicatif soi-même.
// `chiffres` : la longueur du numéro SANS le zéro du début. `garderZero` : le zéro fait partie du numéro (Côte
// d'Ivoire). `fuseaux` : pour proposer le bon pays d'office ; le visiteur peut toujours le changer.
// EN FRANCE, L'INDICATIF NE SE VOIT PAS (Noé, 22/12/2026 : « juste ton numéro ») : le choix du pays n'apparaît que pour un
// visiteur d'un autre pays, ou quand le numéro n'est pas compris.
export const PAYS = [
  { code: 'FR', nom: 'France', indicatif: '33', chiffres: [9], exemple: '06 12 34 56 78', fuseaux: ['Europe/Paris'] },
  { code: 'BE', nom: 'Belgique', indicatif: '32', chiffres: [8, 9], exemple: '0470 12 34 56', fuseaux: ['Europe/Brussels'] },
  { code: 'CH', nom: 'Suisse', indicatif: '41', chiffres: [9], exemple: '079 123 45 67', fuseaux: ['Europe/Zurich'] },
  { code: 'LU', nom: 'Luxembourg', indicatif: '352', chiffres: [6, 7, 8, 9], exemple: '621 123 456', fuseaux: ['Europe/Luxembourg'] },
  { code: 'MC', nom: 'Monaco', indicatif: '377', chiffres: [8, 9], exemple: '06 12 34 56 78', fuseaux: ['Europe/Monaco'] },
  { code: 'CA', nom: 'Canada', indicatif: '1', chiffres: [10], exemple: '514 555 0123', fuseaux: ['America/Toronto', 'America/Montreal', 'America/Vancouver', 'America/Halifax', 'America/Winnipeg', 'America/Edmonton', 'America/Moncton'] },
  { code: 'GP', nom: 'Guadeloupe', indicatif: '590', chiffres: [9], exemple: '0690 12 34 56', fuseaux: ['America/Guadeloupe', 'America/St_Barthelemy', 'America/Marigot'] },
  { code: 'MQ', nom: 'Martinique', indicatif: '596', chiffres: [9], exemple: '0696 12 34 56', fuseaux: ['America/Martinique'] },
  { code: 'GF', nom: 'Guyane', indicatif: '594', chiffres: [9], exemple: '0694 12 34 56', fuseaux: ['America/Cayenne'] },
  { code: 'RE', nom: 'La Réunion', indicatif: '262', chiffres: [9], exemple: '0692 12 34 56', fuseaux: ['Indian/Reunion'] },
  { code: 'YT', nom: 'Mayotte', indicatif: '262', chiffres: [9], exemple: '0639 12 34 56', fuseaux: ['Indian/Mayotte'] },
  { code: 'NC', nom: 'Nouvelle-Calédonie', indicatif: '687', chiffres: [6], exemple: '75 12 34', fuseaux: ['Pacific/Noumea'] },
  { code: 'PF', nom: 'Polynésie française', indicatif: '689', chiffres: [8], exemple: '87 12 34 56', fuseaux: ['Pacific/Tahiti'] },
  { code: 'MA', nom: 'Maroc', indicatif: '212', chiffres: [9], exemple: '0612 34 56 78', fuseaux: ['Africa/Casablanca'] },
  { code: 'DZ', nom: 'Algérie', indicatif: '213', chiffres: [8, 9], exemple: '0551 23 45 67', fuseaux: ['Africa/Algiers'] },
  { code: 'TN', nom: 'Tunisie', indicatif: '216', chiffres: [8], exemple: '20 123 456', fuseaux: ['Africa/Tunis'] },
  { code: 'SN', nom: 'Sénégal', indicatif: '221', chiffres: [9], exemple: '70 123 45 67', fuseaux: ['Africa/Dakar'] },
  { code: 'CI', nom: "Côte d'Ivoire", indicatif: '225', chiffres: [10], garderZero: true, exemple: '07 12 34 56 78', fuseaux: ['Africa/Abidjan'] },
  { code: 'AUTRE', nom: 'Autre pays', indicatif: '', chiffres: [], exemple: '+44 7400 123456', fuseaux: [] },
]

// Le drapeau d'un pays, tiré de son code (« FR » donne 🇫🇷). Windows affiche les deux lettres : c'est lisible aussi.
export function drapeau(code) {
  return /^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...[...code].map((l) => 0x1f1e6 + l.charCodeAt(0) - 65)) : '🌍'
}

export function paysDe(code) {
  return PAYS.find((pays) => pays.code === code) || PAYS[0]
}

// Le pays proposé d'office, d'après le fuseau horaire de son téléphone. Inconnu : la France.
export function paysDuFuseau(fuseau) {
  return PAYS.find((pays) => pays.fuseaux.includes(fuseau))?.code || 'FR'
}

// Un mobile d'outre-mer écrit à la française (« 0692… ») a son propre indicatif : depuis l'étranger, +33 692 ne sonne pas.
const OUTRE_MER = { 690: '590', 691: '590', 692: '262', 693: '262', 639: '262', 694: '594', 696: '596', 697: '596' }

// Là-bas, aucun numéro ne ressemble à « 06 12 34 56 78 » : c'est un Français de passage, ou frontalier.
const SANS_06_07 = ['BE', 'LU', 'CA']

// Le numéro au format international (« +33612345678 »), ou '' s'il est incomplet. Un numéro écrit avec « + » ou « 00 »
// l'emporte sur le pays choisi. Rien n'est deviné quand la longueur n'est pas la bonne.
export function telephoneInternational(telephone, code = 'FR') {
  const brut = propre(telephone).replace(/\(0\)/g, '')
  const chiffres = brut.replace(/\D/g, '')
  const avecIndicatif = brut.startsWith('+') ? chiffres : brut.startsWith('00') ? chiffres.slice(2) : ''
  if (avecIndicatif) {
    const pays = PAYS.find((p) => p.indicatif && avecIndicatif.startsWith(p.indicatif))
    if (pays) return assembler(avecIndicatif.slice(pays.indicatif.length), pays)
    return avecIndicatif.length >= 9 && avecIndicatif.length <= 15 ? `+${avecIndicatif}` : ''
  }
  const pays = SANS_06_07.includes(code) && /^0[67]\d{8}$/.test(chiffres) ? paysDe('FR') : paysDe(code)
  return pays.indicatif ? assembler(chiffres, pays) : ''
}

function assembler(chiffres, pays) {
  let numero = pays.garderZero ? chiffres : chiffres.replace(/^0/, '')
  if (pays.code === 'CA' && numero.length === 11) numero = numero.replace(/^1/, '')
  if (!pays.chiffres.includes(numero.length)) return ''
  if (pays.code === 'FR') {
    if (numero.startsWith('0')) return ''
    const indicatif = OUTRE_MER[numero.slice(0, 3)]
    if (indicatif) return `+${indicatif}${numero}`
  }
  return `+${pays.indicatif}${numero}`
}

// Un numéro français à la bonne longueur, mais qui n'est à personne : 070, 071 et 072 ne sont pas des mobiles, 08 est un
// service (plan de numérotation de Google, celui que lit Cal.com, qui refuse ces numéros). Rien de plus n'est deviné.
export function numeroInexistant(numero) {
  return /^\+33(7[0-2]|8)/.test(numero)
}

// Le numéro relu à l'écran de fin : « 06 12 34 56 78 » pour la France, l'international ailleurs.
export function telephoneLisible(telephone, code = 'FR') {
  const numero = telephoneInternational(telephone, code)
  const francais = numero.match(/^\+33(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/)
  if (francais) return `0${francais.slice(1).join(' ')}`
  const pays = PAYS.find((p) => p.indicatif && numero.startsWith(`+${p.indicatif}`))
  return pays ? `+${pays.indicatif} ${numero.slice(pays.indicatif.length + 1)}` : numero
}

// Le prénom pour « Parfait …, c'est envoyé » : le premier mot de ce qu'il a écrit, tel qu'il l'a écrit.
export function prenomDe(nom) {
  return propre(nom).split(' ')[0] || ''
}

// Ce qui manque, par champ. Un objet vide : la demande peut partir.
export function erreursDemande(reponses) {
  const besoin = besoinDe(reponses.besoin)
  if (!besoin) return { besoin: 'Choisis une réponse.' }
  const erreurs = {}
  for (const question of besoin.questions) {
    if (!question.choix.includes(reponses[question.cle])) erreurs[question.cle] = 'Choisis une réponse.'
  }
  if (propre(reponses.nom).length < 2) erreurs.nom = 'Écris ton prénom et ton nom.'
  const numero = telephoneInternational(reponses.telephone, reponses.pays)
  if (!numero) {
    erreurs.telephone = reponses.pays === 'AUTRE' && !/^(\+|00)/.test(propre(reponses.telephone))
      ? "Commence par l'indicatif de ton pays, par exemple +44."
      : 'Ce numéro ne semble pas complet.'
  } else if (numeroInexistant(numero)) {
    erreurs.telephone = "Ce numéro n'existe pas. Vérifie-le."
  }
  if (!emailValide(reponses.email)) erreurs.email = 'Cette adresse e-mail ne semble pas complète.'
  if (besoin.champ.obligatoire && propre(reponses[besoin.champ.cle]).length < 2) {
    erreurs[besoin.champ.cle] = 'Écris le nom de ton application, ou son lien.'
  }
  return erreurs
}

// ===== IL REVIENT PLUS TARD =====
// Sa demande est gardée dans SON navigateur : page actualisée, onglet fermé puis rouvert, il retrouve « c'est envoyé » et
// peut encore choisir son heure, au lieu d'un formulaire vide qu'il renverrait en double.
// Gardée 48 heures, le temps promis pour le rappel ; et s'il a réservé, jusqu'à son appel.
const GARDEE_MS = 48 * 60 * 60 * 1000
export function encoreGardee(garde, maintenant = Date.now()) {
  if (!garde?.id || !garde.reponses) return false
  return garde.reserve ? Date.parse(garde.reserve.start) > maintenant : maintenant - garde.le < GARDEE_MS
}

// IL RECHARGE LA PAGE EN PLEIN FORMULAIRE (22/12/2026) : il reprend là où il en était. Relu sans confiance : une réponse qui
// n'existe plus le ramène à sa question. Rend `{ reponses, ecran }`, ou `null` s'il n'avait rien commencé.
export function reprendreBrouillon(garde) {
  const besoin = besoinDe(garde?.reponses?.besoin)
  if (!besoin) return null
  const lues = Object.fromEntries(Object.keys(REPONSES_VIDES).map((cle) => [cle, typeof garde.reponses[cle] === 'string' ? garde.reponses[cle].slice(0, 300) : '']))
  const reponses = choisirBesoin({ ...lues, pays: paysDe(lues.pays).code }, besoin.cle)
  const manque = besoin.questions.findIndex((q) => !reponses[q.cle])
  const loin = manque === -1 ? besoin.questions.length + 1 : manque + 1
  const ecran = Number.isInteger(garde.ecran) ? Math.max(0, Math.min(garde.ecran, loin)) : 0
  return { reponses, ecran }
}

// Le lien « Réserver mon appel » de l'e-mail (nowork/functions/demandeSite/merci.cjs) : `/?appel=<sa demande>#contact`.
// Il ouvre le calendrier directement, sur n'importe quel appareil.
export function demandeDuLien(recherche) {
  const id = new URLSearchParams(recherche).get('appel') || ''
  return /^[\w-]{10,80}$/.test(id) ? id : ''
}

// Ce qui part à Nowork. `id` : créé une fois par le navigateur, le même si l'envoi est rejoué. `site` : le piège à
// robots, vide chez un humain, comme pour la newsletter. Seules les réponses du besoin choisi partent.
export function corpsDemande(reponses, { id = '', page = '/', utm = {}, piege = '' } = {}) {
  const besoin = besoinDe(reponses.besoin)
  const corps = {
    id,
    besoin: reponses.besoin,
    nom: propre(reponses.nom),
    telephone: telephoneInternational(reponses.telephone, reponses.pays),
    email: propre(reponses.email).toLowerCase(),
  }
  for (const question of besoin?.questions || []) corps[question.cle] = reponses[question.cle]
  if (besoin && propre(reponses[besoin.champ.cle])) corps[besoin.champ.cle] = propre(reponses[besoin.champ.cle])
  return { ...corps, page, utm, site: piege }
}
