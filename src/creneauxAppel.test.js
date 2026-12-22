import test from 'node:test'
import assert from 'node:assert/strict'

import { FUSEAUX, appelLisible, choixFuseaux, creneauxParJour, jourDe, jourLisible, lireCreneaux, nomDuFuseau, prisDevines, quandLisible, reserver, suivre } from './creneauxAppel.js'

const I = '\u00a0'
const heures = (...liste) => liste.map((h) => `2026-12-23T${h}:00.000Z`)
const jour = (...liste) => ({ libres: heures(...liste) })

test('les creneaux sont a l heure du visiteur, un par demi-heure', () => {
  const [mercredi] = creneauxParJour(jour('09:15', '09:30', '09:45', '10:00', '13:00'), 'Europe/Paris')
  assert.equal(mercredi.jour, '2026-12-23')
  assert.deepEqual(mercredi.creneaux.map((c) => c.heure), [`10${I}h${I}15`, `10${I}h${I}30`, `11${I}h`, `14${I}h`])
  assert.deepEqual(mercredi.creneaux.map((c) => c.matin), [true, true, true, false])
  assert.equal(mercredi.creneaux[0].start, '2026-12-23T09:15:00.000Z')
})

test('a Montreal, les heures de nuit ne sont pas proposees', () => {
  const jours = creneauxParJour(jour('09:00', '11:30', '12:00', '16:00'), 'America/Toronto')
  assert.deepEqual(jours[0].creneaux.map((c) => c.heure), [`7${I}h`, `11${I}h`])
})

test('un creneau du soir a Paris tombe le lendemain a Noumea', () => {
  const jours = creneauxParJour(jour('08:45', '20:30'), 'Pacific/Noumea')
  assert.deepEqual(jours.map((j) => j.jour), ['2026-12-23', '2026-12-24'])
})

test('rien de lisible : aucun jour, pas d erreur', () => {
  assert.deepEqual(creneauxParJour(undefined, 'Europe/Paris'), [])
  assert.deepEqual(creneauxParJour({ libres: [{}, null] }, 'Europe/Paris'), [])
})

test('le jour s ecrit en francais', () => {
  assert.equal(jourLisible('2026-12-23').entier, 'mercredi 23 décembre')
  assert.equal(jourLisible('2027-02-01').entier, 'lundi 1er février')
  assert.equal(jourLisible('2026-12-23').court, 'mer. 23 déc.')
  assert.equal(jourLisible('2026-12-23').numero, '23')
})

test('le fuseau n est dit que s il change l heure', () => {
  assert.equal(nomDuFuseau('Europe/Paris'), '')
  assert.equal(nomDuFuseau('Europe/Brussels'), '')
  assert.match(nomDuFuseau('Indian/Reunion'), /Réunion/)
})

test('une heure deja prise reste visible, a sa place, et ne se choisit pas', () => {
  const [mercredi] = creneauxParJour({ libres: heures('09:00', '11:00'), pris: heures('09:30', '10:00') }, 'Europe/Paris')
  assert.deepEqual(mercredi.creneaux.map((c) => [c.heure, c.pris]), [[`10${I}h`, false], [`10${I}h${I}30`, true], [`11${I}h`, true], [`12${I}h`, false]])
})

test('un jour ou tout est pris reste affiche, grise', () => {
  const jours = creneauxParJour({ libres: ['2026-12-24T09:00:00.000Z'], pris: heures('09:00', '10:00') }, 'Europe/Paris')
  assert.deepEqual(jours.map((j) => [j.jour, j.plein]), [['2026-12-23', true], ['2026-12-24', false]])
})

test('un jour ferme garde sa place, grise : le calendrier ne saute aucun jour', () => {
  const jours = creneauxParJour({ libres: ['2027-03-27T09:00:00.000Z', '2027-03-30T08:00:00.000Z'] }, 'Europe/Paris') // changement d'heure le 28
  assert.deepEqual(jours.map((j) => [j.jour, j.plein]), [['2027-03-27', false], ['2027-03-28', true], ['2027-03-29', true], ['2027-03-30', false]])
})

test('changer de fuseau : le sien est reconnu, un fuseau rare s ajoute a la liste', () => {
  assert.equal(choixFuseaux('Europe/Brussels').choisi, 'Europe/Paris')
  assert.equal(choixFuseaux('America/Martinique').choisi, 'America/Guadeloupe')
  assert.equal(choixFuseaux('America/Toronto').choisi, 'America/Toronto')
  const tokyo = choixFuseaux('Asia/Tokyo')
  assert.deepEqual([tokyo.choisi, tokyo.liste.length], ['Asia/Tokyo', FUSEAUX.length + 1])
  assert.match(tokyo.liste[0].nom, /Japon/)
  for (const [fuseau, nom] of FUSEAUX) assert.ok(quandLisible('2026-12-23T09:30:00.000Z', fuseau) && !/[—–]/.test(nom), fuseau)
  assert.equal(jourDe('2026-12-23T23:30:00.000Z', 'Europe/Paris'), '2026-12-24')
  assert.equal(jourDe('2026-12-23T23:30:00.000Z', 'America/Toronto'), '2026-12-23')
})

test('l heure reservee se dit en entier, chez lui', () => {
  assert.equal(quandLisible('2026-12-23T09:30:00.000Z', 'Europe/Paris'), `mercredi 23 décembre à 10${I}h${I}30`)
  assert.equal(quandLisible('2026-12-23T21:00:00.000Z', 'Indian/Reunion'), `jeudi 24 décembre à 1${I}h`)
})

async function avecFetch(reponses, faire) {
  const vrai = globalThis.fetch
  const envois = []
  globalThis.fetch = async (url, options) => {
    envois.push([url, options?.body])
    const r = reponses.shift()
    if (r === 'coupure') throw new TypeError('coupure')
    return { ok: r.statut === undefined, status: r.statut || 200, json: async () => r }
  }
  try { return [await faire(), envois] } finally { globalThis.fetch = vrai }
}

test('une coupure : un second essai de la meme demande, puis on ne promet rien', async () => {
  const corps = { demande: 'abc', start: '2026-12-23T09:30:00.000Z' }
  const [passe, envois] = await avecFetch(['coupure', { issue: 'reserve', start: corps.start }], () => reserver('https://nowork.test', corps))
  assert.deepEqual(passe, { issue: 'reserve', start: corps.start, visio: undefined })
  assert.equal(envois.length, 2)
  assert.deepEqual(envois[0], envois[1])
  assert.equal(envois[0][0], 'https://nowork.test/reserver')
  assert.equal((await avecFetch(['coupure', { statut: 503 }], () => reserver('https://nowork.test', corps)))[0].issue, 'inconnu')
  assert.equal((await avecFetch([{ issue: 'autre' }], () => reserver('https://nowork.test', corps)))[0].issue, 'inconnu')
})

test('il revient plus tard : Nowork dit ou en est sa demande, et se taire ne change rien', async () => {
  const [suivi, envois] = await avecFetch([{ connue: true, start: '2026-12-23T09:30:00.000Z', visio: true }], () => suivre('https://nowork.test', 'abc-1234567'))
  assert.equal(envois[0][0], 'https://nowork.test/suivi?demande=abc-1234567')
  assert.deepEqual(appelLisible(suivi, 'Europe/Paris'), { start: '2026-12-23T09:30:00.000Z', quand: `mercredi 23 décembre à 10${I}h${I}30`, fuseau: '', visio: true })
  assert.equal((await avecFetch(['coupure'], () => suivre('https://nowork.test', 'abc-1234567')))[0], null)
})

test('reservations coupees dans Nowork : aucun calendrier, et la reservation le dit', async () => {
  const vrai = globalThis.fetch
  globalThis.fetch = async (url) => ({ ok: true, json: async () => (url.endsWith('/creneaux') ? { libres: [], pris: [], ferme: true } : { issue: 'ferme' }) })
  try {
    assert.equal(await lireCreneaux('https://nowork.test'), null)
    assert.equal((await reserver('https://nowork.test', {})).issue, 'ferme')
  } finally { globalThis.fetch = vrai }
})

test('apercu local : une heure libre les autres mercredis est prise ce mercredi-la', () => {
  const libres = ['2026-12-23T09:00:00Z', '2026-12-23T09:15:00Z', '2026-12-30T09:00:00Z', '2026-12-30T10:00:00Z', '2027-01-13T09:00:00Z']
  assert.deepEqual(prisDevines(libres, Date.parse('2026-12-22T00:00:00Z'), Date.parse('2027-01-14T00:00:00Z')), [
    '2026-12-23T10:00:00.000Z', '2027-01-06T09:00:00.000Z', '2027-01-06T10:00:00.000Z', '2027-01-13T10:00:00.000Z',
  ])
  assert.deepEqual(prisDevines(['2026-12-23T08:45:00Z'], Date.parse('2026-12-29T00:00:00Z'), Date.parse('2027-01-01T00:00:00Z')), ['2026-12-30T08:45:00.000Z'])
})
