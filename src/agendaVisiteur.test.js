import { test } from 'node:test'
import assert from 'node:assert/strict'
import { agendasProposes, fichierAgenda, lienGoogle } from './agendaVisiteur.js'

const APPEL = { start: '2026-12-30T15:00:00.000Z', visio: false, numero: '06\u00a012\u00a034\u00a056\u00a078', demande: 'abc-123' }

test('google : trente minutes, a la bonne heure, avec le numero', () => {
  const lien = new URL(lienGoogle(APPEL))
  assert.equal(lien.origin, 'https://calendar.google.com')
  assert.equal(lien.searchParams.get('dates'), '20261230T150000Z/20261230T153000Z')
  assert.equal(lien.searchParams.get('text'), 'Appel avec Noé Calmes')
  assert.equal(lien.searchParams.get('details'), "Noé t'appelle au 06 12 34 56 78.")
})

test('fichier : un evenement complet, un rappel, des lignes courtes', () => {
  const ics = fichierAgenda(APPEL, Date.parse('2026-12-22T10:00:00Z'))
  assert.match(ics, /DTSTART:20261230T150000Z\r\nDTEND:20261230T153000Z/)
  assert.match(ics, /TRIGGER:-PT15M/)
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'))
  for (const cas of [ics, fichierAgenda({ ...APPEL, visio: true, demande: 'x'.repeat(36) })]) {
    for (const ligne of cas.split('\r\n')) assert.ok(new TextEncoder().encode(ligne).length <= 75, ligne)
  }
})

test('le meme appel garde le meme identifiant : pas de doublon', () => {
  const uid = (ms) => fichierAgenda(APPEL, ms).match(/UID:(.+)\r/)[1]
  assert.equal(uid(1), uid(2e12))
})

test('visio : le lien est dans l e-mail, jamais le numero', () => {
  assert.match(fichierAgenda({ ...APPEL, visio: true }), /visio est dans l'e-mail/)
  assert.doesNotMatch(lienGoogle({ ...APPEL, visio: true }), /06/)
})

test('chaque appareil ses agendas', () => {
  assert.deepEqual(agendasProposes('Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) Safari'), ['apple', 'google', 'autre'])
  assert.deepEqual(agendasProposes('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome'), ['google', 'apple', 'autre'])
  assert.deepEqual(agendasProposes('Mozilla/5.0 (Linux; Android 16; Pixel 9) Chrome'), ['google', 'autre'])
  assert.deepEqual(agendasProposes('Mozilla/5.0 (iPhone; CPU iPhone OS 26_0) Instagram 400.0'), ['google'])
})
