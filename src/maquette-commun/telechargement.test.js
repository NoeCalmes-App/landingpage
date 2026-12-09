import test from 'node:test'
import assert from 'node:assert/strict'

import { enSlug, nomArchive, nomImage, nomsDesImages } from './telechargement.js'

test('le nom d\'une image : son rang, puis son nom sans accent', () => {
  assert.equal(nomImage(1, 'Accueil'), '01-accueil.png')
  assert.equal(nomImage(3, 'Réservation en deux gestes'), '03-reservation-en-deux-gestes.png')
  assert.equal(nomImage(7, 'Écran d\'erreur !', 120), '007-ecran-d-erreur.png')
  assert.equal(nomImage(2, ''), '02-ecran.png')
})

test('le .zip porte le nom du projet', () => {
  assert.equal(nomArchive('TableReady'), 'tableready-ecrans.zip')
  assert.equal(nomArchive('Plouff Habitudes'), 'plouff-habitudes-ecrans.zip')
  assert.equal(enSlug('  '), 'ecran')
})

test('deux écrans du même nom ne s\'écrasent pas dans le .zip', () => {
  const noms = nomsDesImages(['Accueil', 'Profil', 'Profil'])
  assert.deepEqual(noms, ['01-accueil.png', '02-profil.png', '03-profil.png'])
  assert.equal(new Set(nomsDesImages(Array.from({ length: 12 }, () => 'Même'))).size, 12)
})

test('les images n\'embarquent que les polices des écrans, en latin', async () => {
  const { policesUtiles, famillesDe } = await import('./telechargement.js')
  const face = (famille, plage) => `@font-face { font-family: '${famille}'; src: url(data:x); ${plage ? `unicode-range: ${plage};` : ''} }`
  const css = [
    face('Inter', 'U+0000-00FF, U+0131, U+0152-0153'),
    face('Inter', 'U+0100-02AF, U+0304'),
    face('Inter', 'U+0460-052F, U+1C80-1C88'),
    face('Overpass', 'U+0000-00FF'),
    face('Ma Police', ''),
  ].join('\n')
  const familles = famillesDe(['Inter, -apple-system, sans-serif', '"Ma Police", serif'])
  const garde = policesUtiles(css, familles)
  assert.equal((garde.match(/@font-face/g) || []).length, 3)
  assert.match(garde, /U\+0000-00FF/)
  assert.match(garde, /U\+0100-02AF/)
  assert.doesNotMatch(garde, /U\+0460/)
  assert.doesNotMatch(garde, /Overpass/)
  assert.match(garde, /Ma Police/)
  assert.equal(policesUtiles('', familles), '')
})

test('la plage de caractères se lit comme le navigateur l\'écrit', async () => {
  const { couvre, policesUtiles, famillesDe } = await import('./telechargement.js')
  assert.ok(couvre('U+0-FF, U+131, U+152-153', 0x41))
  assert.ok(couvre('U+0000-00FF', 0xE9))
  assert.ok(couvre('U+100-2BA, U+2BD-2C5', 0x153))
  assert.ok(couvre('U+4??', 0x4AB))
  assert.ok(!couvre('U+460-52F, U+1C80-1C8A', 0x41))
  // le sous-ensemble vietnamien n'a ni « A » ni « œ »
  assert.ok(!couvre('U+102-103, U+110-111, U+128-129, U+1EA0-1EF9', 0x41))
  assert.ok(!couvre('U+102-103, U+110-111, U+128-129, U+1EA0-1EF9', 0x153))
  const css = '@font-face { font-family: Inter; src: url(x); unicode-range: U+0-FF, U+131; }\n@font-face { font-family: Inter; src: url(y); unicode-range: U+460-52F; }'
  assert.equal((policesUtiles(css, famillesDe(['Inter'])).match(/@font-face/g) || []).length, 1)
})

test('seules les graisses et les caractères des écrans sont embarqués', async () => {
  const { policesUtiles, famillesDe, graisseDans } = await import('./telechargement.js')
  const face = (poids, plage) => `@font-face { font-family: Inter; font-weight: ${poids}; src: url(x); unicode-range: ${plage}; }`
  const latin = 'U+0-FF, U+131, U+152-153', etendu = 'U+100-2BA, U+2BD-2C5'
  const css = [face(400, latin), face(400, etendu), face(600, latin), face(800, latin)].join('\n')
  const garde = policesUtiles(css, famillesDe(['Inter']), { caracteres: 'Réserver ce soir', graisses: ['400', '600'] })
  assert.equal((garde.match(/@font-face/g) || []).length, 2)
  assert.doesNotMatch(garde, /font-weight: 800/)
  assert.doesNotMatch(garde, /U\+100-2BA/)
  // « œ » écrit sur un écran : le latin étendu revient (U+153 est dans les deux)
  assert.equal((policesUtiles(css, famillesDe(['Inter']), { caracteres: 'cœur', graisses: ['400'] }).match(/@font-face/g) || []).length, 2)
  assert.ok(graisseDans('100 900', 650))
  assert.ok(graisseDans('bold', 700))
  assert.ok(!graisseDans('400', 700))
})
