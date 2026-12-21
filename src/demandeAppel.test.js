import test from 'node:test'
import assert from 'node:assert/strict'

import {
  BUDGET, DEMANDE_EN_LIGNE, LANCEMENT, REPONSES_VIDES,
  aLEcran, corpsDemande, emailValide, enDeuxLignes, erreursDemande, prenomDe, telephoneInternational,
} from './demandeAppel.js'

const COMPLET = {
  lancement: LANCEMENT.choix[0],
  budget: BUDGET.choix[1],
  prenom: ' Julien ',
  telephone: '06 12 34 56 78',
  email: ' Julien@Exemple.fr ',
}

test('le formulaire reste eteint en ligne tant que Nowork ne recoit pas la demande', () => {
  assert.equal(DEMANDE_EN_LIGNE, false)
})

test('chaque pastille courte du delai commence comme la reponse entiere (Nowork lit le debut)', () => {
  assert.equal(LANCEMENT.courts.length, LANCEMENT.choix.length)
  LANCEMENT.courts.forEach((court, rang) => assert.equal(LANCEMENT.choix[rang].startsWith(court), true, court))
})

test('un numero francais passe au format international, un numero incomplet est refuse', () => {
  assert.equal(telephoneInternational('06 12 34 56 78'), '+33612345678')
  assert.equal(telephoneInternational('06.12.34.56.78'), '+33612345678')
  assert.equal(telephoneInternational('+33 6 12 34 56 78'), '+33612345678')
  assert.equal(telephoneInternational('0033 6 12 34 56 78'), '+33612345678')
  assert.equal(telephoneInternational('+377 97 98 12 34'), '+37797981234')
  assert.equal(telephoneInternational('06 12 34'), '')
  assert.equal(telephoneInternational('612345678'), '', 'sans indicatif ni zero, rien n est devine')
  assert.equal(telephoneInternational(''), '')
})

test('une adresse e-mail doit avoir un nom, un arobase et un domaine', () => {
  assert.equal(emailValide('julien@exemple.fr'), true)
  assert.equal(emailValide(' julien@exemple.fr '), true)
  assert.equal(emailValide('julien@exemple'), false)
  assert.equal(emailValide('julien exemple.fr'), false)
})

test('la demande dit ce qui manque, et rien quand elle est complete', () => {
  assert.deepEqual(Object.keys(erreursDemande(REPONSES_VIDES)), ['lancement', 'budget', 'prenom', 'telephone', 'email'])
  assert.deepEqual(erreursDemande(COMPLET), {})
  assert.equal('budget' in erreursDemande({ ...COMPLET, budget: 'Moins de 5 000 €' }), true, 'un choix inconnu est refuse')
})

test('le prenom est le premier mot ecrit', () => {
  assert.equal(prenomDe(' Julien  Martin '), 'Julien')
  assert.equal(prenomDe(''), '')
})

test('la demande part propre : espaces retires, e-mail en minuscules, numero international', () => {
  assert.deepEqual(corpsDemande(COMPLET, { page: '/', utm: { utm_source: 'site' }, piege: '' }), {
    prenom: 'Julien',
    telephone: '+33612345678',
    email: 'julien@exemple.fr',
    lancement: LANCEMENT.choix[0],
    budget: BUDGET.choix[1],
    page: '/',
    utm: { utm_source: 'site' },
    site: '',
  })
})

test('a l ecran, un montant ne se coupe pas, et le texte garde les memes mots', () => {
  const I = '\u00a0'
  assert.equal(aLEcran('De 10 000 à 15 000 €'), `De 10${I}000 à${I}15${I}000${I}€`)
  assert.equal(aLEcran('Quand veux-tu lancer ton application ?'), `Quand veux-tu lancer ton application${I}?`)
  for (const choix of BUDGET.choix) assert.equal(aLEcran(choix).replaceAll(I, ' '), choix)
})

test('une tranche de budget tient sur deux lignes dans sa pastille, sans perdre un mot', () => {
  assert.deepEqual(enDeuxLignes('De 10 000 à 15 000 €'), ['De 10 000', 'à 15 000 €'])
  assert.deepEqual(enDeuxLignes('Plus de 20 000 €'), ['Plus de', '20 000 €'])
  for (const choix of BUDGET.choix) assert.equal(enDeuxLignes(choix).join(' '), choix)
})
