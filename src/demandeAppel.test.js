import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import {
  BESOINS, DEMANDE_EN_LIGNE, PAYS, REPONSES_VIDES,
  aLEcran, besoinDe, choisirBesoin, corpsDemande, drapeau, emailValide, erreursDemande, formulaireAffiche,
  paysDuFuseau, prenomDe, telephoneInternational, telephoneLisible, demandeDuLien, encoreGardee, reprendreBrouillon,
} from './demandeAppel.js'

const COORDONNEES = { nom: ' Julien  Martin ', telephone: '06 12 34 56 78', email: ' Julien@Exemple.fr ' }

// Une demande complète pour un besoin : la première réponse de chaque question.
function complete(cle) {
  const besoin = besoinDe(cle)
  const reponses = { ...choisirBesoin(REPONSES_VIDES, cle), ...COORDONNEES }
  for (const question of besoin.questions) reponses[question.cle] = question.choix[0]
  if (besoin.champ.obligatoire) reponses[besoin.champ.cle] = 'MonAppli'
  return reponses
}

test('allume, le site en ligne a toujours une adresse ou envoyer la demande', () => {
  if (!DEMANDE_EN_LIGNE) return
  const reglages = readFileSync(new URL('../.env.production', import.meta.url), 'utf8')
  assert.match(reglages, /^VITE_DEMANDE_APPEL_URL=https:\/\/\S+\/demandeSite$/m)
})

test('allume, le formulaire est partout ; eteint ou sans adresse d envoi, le calendrier reste', () => {
  assert.equal(formulaireAffiche({ enLigne: true, urlDemande: '' }), false)
  assert.equal(formulaireAffiche({ enLigne: false, urlDemande: 'https://x' }), false)
  assert.equal(formulaireAffiche({ enLigne: true, urlDemande: 'https://x' }), true)
  assert.equal(formulaireAffiche({ apercuLocal: true }), true)
  // Une page qui montre le calendrier Cal.com doit aussi savoir montrer le formulaire.
  for (const page of ['Accueil.jsx', 'RessourceCoachSportif.jsx']) {
    const code = readFileSync(new URL(page, import.meta.url), 'utf8')
    assert.match(code, /formulaireAffiche\(/, page)
    assert.match(code, /<DemandeAppel/, page)
  }
})

test('trois besoins, trois questions chacun, et leurs tranches', () => {
  assert.deepEqual(BESOINS.map((b) => b.cle), ['application', 'refonte', 'maquette'])
  assert.deepEqual(BESOINS.map((b) => b.questions.map((q) => q.cle)), [
    ['activite', 'lancement', 'budget'], ['objectif', 'lancement', 'budget'], ['objectif', 'lancement', 'budget'],
  ])
  const tranches = (cle) => besoinDe(cle).questions.at(-1).choix
  assert.deepEqual(tranches('application'), ['De 5 000 à 10 000 €', 'De 10 000 à 15 000 €', 'De 15 000 à 20 000 €', 'Plus de 20 000 €'])
  assert.deepEqual(tranches('refonte'), ['De 1 000 à 3 000 €', 'De 3 000 à 5 000 €', 'De 5 000 à 10 000 €', 'Plus de 10 000 €'])
  assert.deepEqual(tranches('maquette'), ['De 1 000 à 2 000 €', 'De 2 000 à 3 000 €', 'Plus de 3 000 €'])
})

test('le delai commence comme Nowork l attend, pour les trois besoins', () => {
  for (const besoin of BESOINS) {
    const { choix } = besoin.questions.find((q) => q.cle === 'lancement')
    assert.deepEqual(choix, ['Dans le mois (sous 30 jours)', "D'ici 3 mois", 'Je me renseigne seulement (+3 mois)'])
  }
})

test('changer de besoin garde le delai et les coordonnees, oublie la tranche qui n existe plus', () => {
  const avant = { ...complete('application'), budget: 'De 10 000 à 15 000 €' }
  const apres = choisirBesoin(avant, 'maquette')
  assert.equal(apres.lancement, avant.lancement)
  assert.equal(apres.telephone, avant.telephone)
  assert.equal(apres.budget, '')
  assert.equal(apres.activite, '')
  assert.equal(choisirBesoin(complete('refonte'), 'maquette').objectif, '', 'la question porte le meme nom, pas les memes reponses')
  assert.equal(choisirBesoin({ ...avant, budget: 'De 5 000 à 10 000 €' }, 'refonte').budget, 'De 5 000 à 10 000 €')
})

test('chaque besoin complet peut partir ; ce qui manque est dit', () => {
  for (const { cle } of BESOINS) assert.deepEqual(erreursDemande(complete(cle)), {}, cle)
  assert.deepEqual(Object.keys(erreursDemande(REPONSES_VIDES)), ['besoin'])
  assert.deepEqual(Object.keys(erreursDemande(choisirBesoin(REPONSES_VIDES, 'refonte'))),
    ['objectif', 'lancement', 'budget', 'nom', 'telephone', 'email', 'application'])
  assert.equal('idee' in erreursDemande(complete('maquette')), false, 'l idee est facultative')
  assert.equal('budget' in erreursDemande({ ...complete('maquette'), budget: 'De 5 000 à 10 000 €' }), true)
})

test('un numero qui n existe pas est signale avant l envoi, un vrai numero passe', () => {
  const dit = (telephone, pays = 'FR') => erreursDemande({ ...complete('application'), telephone, pays }).telephone
  for (const faux of ['07 12 34 56 78', '0700000000', '+33 7 21 23 45 67', '08 99 12 34 56']) assert.match(dit(faux) || '', /n'existe pas/, faux)
  for (const vrai of ['06 12 34 56 78', '07 33 12 34 56', '07 81 23 45 67', '01 42 68 53 00', '09 72 12 34 56', '0692 12 34 56']) {
    assert.equal(dit(vrai), undefined, vrai)
  }
  assert.equal(dit('07 12 34 56 78', 'CI'), undefined, 'la Cote d Ivoire a de vrais 07 12')
  assert.match(dit('06 12 34'), /complet/)
})

test('un numero francais passe au format international, un numero incomplet est refuse', () => {
  for (const ecrit of ['06 12 34 56 78', '06.12.34.56.78', '+33 6 12 34 56 78', '0033 6 12 34 56 78', '+33 (0)6 12 34 56 78', '612345678']) {
    assert.equal(telephoneInternational(ecrit), '+33612345678', ecrit)
  }
  for (const ecrit of ['06 12 34', '', '06 12 34 56 78 9', '+33 6 12']) assert.equal(telephoneInternational(ecrit), '', ecrit)
})

test('le numero d exemple de chaque pays est accepte, avec son indicatif', () => {
  for (const pays of PAYS) {
    const numero = telephoneInternational(pays.exemple, pays.code)
    assert.match(numero, new RegExp(`^\\+${pays.indicatif}\\d{6,}$`), pays.nom)
    assert.equal(telephoneInternational(numero, 'FR'), numero, `${pays.nom} : relu en international`)
  }
  assert.equal(telephoneInternational('0470 12 34 56', 'BE'), '+32470123456')
  assert.equal(telephoneInternational('079 123 45 67', 'CH'), '+41791234567')
  assert.equal(telephoneInternational('07 12 34 56 78', 'CI'), '+2250712345678', 'le zero fait partie du numero')
  assert.equal(telephoneInternational('1 514 555 0123', 'CA'), '+15145550123')
})

test('un mobile d outre-mer ecrit a la francaise prend son vrai indicatif', () => {
  assert.equal(telephoneInternational('0692 12 34 56'), '+262692123456')
  assert.equal(telephoneInternational('0690 12 34 56'), '+590690123456')
  assert.equal(telephoneInternational('0696 12 34 56'), '+596696123456')
})

test('un indicatif ecrit l emporte sur le pays choisi ; « Autre pays » le demande', () => {
  assert.equal(telephoneInternational('+32 470 12 34 56', 'FR'), '+32470123456')
  assert.equal(telephoneInternational('+44 7400 123456', 'AUTRE'), '+447400123456')
  assert.match(erreursDemande({ ...complete('maquette'), pays: 'AUTRE', telephone: '7400 123456' }).telephone, /indicatif/)
})

test('le pays propose vient du fuseau, la France sinon', () => {
  assert.equal(paysDuFuseau('Europe/Brussels'), 'BE')
  assert.equal(paysDuFuseau('Indian/Reunion'), 'RE')
  assert.equal(paysDuFuseau('Asia/Tokyo'), 'FR')
  assert.equal(paysDuFuseau(undefined), 'FR')
})

test('le numero relu a la fin', () => {
  assert.equal(telephoneLisible('0612345678'), '06 12 34 56 78')
  assert.equal(telephoneLisible('0470123456', 'BE'), '+32 470123456')
})

test('une adresse e-mail doit avoir un nom, un arobase et un domaine', () => {
  assert.equal(emailValide(' julien@exemple.fr '), true)
  assert.equal(emailValide('julien@exemple'), false)
  assert.equal(emailValide('julien exemple.fr'), false)
})

test('le prenom est le premier mot ecrit', () => {
  assert.equal(prenomDe(' Julien  Martin '), 'Julien')
  assert.equal(prenomDe(''), '')
})

test('la demande part propre, avec les seules reponses de son besoin', () => {
  const contexte = { id: 'abc', page: '/', utm: { utm_source: 'site' }, piege: '' }
  const commun = { id: 'abc', nom: 'Julien Martin', telephone: '+33612345678', email: 'julien@exemple.fr', page: '/', utm: { utm_source: 'site' }, site: '' }
  assert.deepEqual(corpsDemande({ ...complete('refonte'), idee: 'reste d un autre choix' }, contexte), {
    ...commun, besoin: 'refonte', objectif: 'Son design est vieillissant', lancement: 'Dans le mois (sous 30 jours)', budget: 'De 1 000 à 3 000 €', application: 'MonAppli',
  })
  const maquette = corpsDemande(complete('maquette'), contexte)
  assert.equal('activite' in maquette || 'application' in maquette || 'idee' in maquette, false)
  assert.equal(corpsDemande(complete('application'), contexte).activite, besoinDe('application').questions[0].choix[0])
})

test('le drapeau vient du code du pays', () => {
  assert.equal(drapeau('FR'), '🇫🇷')
  assert.equal(drapeau('AUTRE'), '🌍')
})

test('a l ecran, un montant ne se coupe pas, et le texte garde les memes mots', () => {
  const I = '\u00a0'
  assert.equal(aLEcran('De 10 000 à 15 000 €'), `De 10${I}000 à${I}15${I}000${I}€`)
  for (const question of BESOINS.flatMap((b) => b.questions)) {
    for (const choix of question.choix) assert.equal(aLEcran(choix).replaceAll(I, ' '), choix)
  }
})

test('un mobile francais reste francais chez un visiteur belge ou canadien', () => {
  assert.equal(telephoneInternational('06 12 34 56 78', 'BE'), '+33612345678')
  assert.equal(telephoneInternational('07 12 34 56 78', 'CA'), '+33712345678')
  assert.equal(telephoneInternational('0470 12 34 56', 'BE'), '+32470123456')
  assert.equal(telephoneInternational('079 123 45 67', 'CH'), '+41791234567')
})

test('il revient plus tard : sa demande est gardee 48 heures, ou jusqu a son appel', () => {
  const H = 3600000
  const garde = { id: 'demande-123', le: 0, reponses: {} }
  assert.equal(encoreGardee(garde, 47 * H), true)
  assert.equal(encoreGardee(garde, 49 * H), false)
  const reserve = { start: new Date(100 * H).toISOString() }
  assert.equal(encoreGardee({ ...garde, reserve }, 99 * H), true)
  assert.equal(encoreGardee({ ...garde, reserve }, 101 * H), false)
  assert.equal(encoreGardee(null), false)
  assert.equal(encoreGardee({ id: 'demande-123' }), false)
})

test('la page rechargee en plein formulaire : il reprend ou il en etait', () => {
  const reponses = complete('application')
  const fin = besoinDe('application').questions.length + 1
  assert.deepEqual(reprendreBrouillon(JSON.parse(JSON.stringify({ reponses, ecran: fin }))), { reponses, ecran: fin })
  assert.equal(reprendreBrouillon({ reponses, ecran: 1 }).ecran, 1, 'il etait revenu en arriere')
  // Une reponse disparue du site entre-temps, ou abimee : il repart de cette question, jamais plus loin.
  const abime = reprendreBrouillon({ reponses: { ...reponses, [besoinDe('application').questions[1].cle]: 'ancienne reponse', nom: 12 }, ecran: 99 })
  assert.equal(abime.ecran, 2)
  assert.equal(abime.reponses.nom, '')
  for (const rien of [null, {}, { reponses: REPONSES_VIDES, ecran: 0 }, { reponses: { besoin: 'autre' }, ecran: 3 }]) assert.equal(reprendreBrouillon(rien), null)
})

test('le lien de l e-mail ouvre SA demande, et rien d autre', () => {
  assert.equal(demandeDuLien('?appel=3f0c1c8e-1111-4222-8333-444455556666&utm_source=x'), '3f0c1c8e-1111-4222-8333-444455556666')
  assert.equal(demandeDuLien('?formulaire=1'), '')
  assert.equal(demandeDuLien('?appel=<script>alert(1)</script>'), '')
})
