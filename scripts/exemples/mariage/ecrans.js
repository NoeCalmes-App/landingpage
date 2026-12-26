// Carte « Mariage » : `?ecran=bureau` ou `?ecran=telephone` choisit l'écran, capturer.mjs en fait les deux images.
// Ce fichier dessine le plan de la salle : les tables et leurs chaises sont calculées, pas placées à la main.

const ecran = new URLSearchParams(location.search).get('ecran') || 'bureau'
document.querySelector(`[data-ecran="${ecran}"]`).hidden = false

const NS = 'http://www.w3.org/2000/svg'
const creer = (nom, attributs, parent) => {
  const e = document.createElementNS(NS, nom)
  for (const [cle, valeur] of Object.entries(attributs)) e.setAttribute(cle, valeur)
  parent.appendChild(e)
  return e
}

// Une table ronde : `places` chaises, dont les `libres` (numéros de chaise) restent vides. `visee` : la chaise où
// l'on est en train de poser l'invitée. La première chaise est en haut, on tourne dans le sens des aiguilles.
const TABLES = [
  { nom: 'Provence', x: 150, y: 290, r: 47, places: 10, libres: [], visee: 3 },
  { nom: 'Lavande', x: 362, y: 250, r: 47, places: 10, libres: [] },
  { nom: 'Olivier', x: 574, y: 290, r: 43, places: 8, libres: [2, 3] },
  { nom: 'Garrigue', x: 232, y: 492, r: 43, places: 8, libres: [5, 6] },
  { nom: 'Tilleul', x: 462, y: 478, r: 47, places: 10, libres: [] },
]

function dessinerPlan() {
  const dessin = document.getElementById('dessin')
  if (!dessin) return null

  // La salle : un trait de mur, et la piste de danse en pointillé, là où le téléphone du carrousel ne gêne pas.
  creer('rect', { class: 'mur', x: 1, y: 70, width: 692, height: 532, rx: 22 }, dessin)
  // Trois fenêtres dans le mur du haut, et la lumière qu'elles posent sur le sol : c'est ce qui donne du relief.
  for (const x of [96, 318, 540]) {
    creer('polygon', { class: 'rayon', points: `${x},71 ${x + 118},71 ${x + 208},420 ${x + 44},420` }, dessin)
    creer('line', { class: 'fenetre', x1: x + 6, y1: 70, x2: x + 112, y2: 70 }, dessin)
  }
  // La piste de danse : un rectangle calé dans l'angle en bas à droite de la salle. Les murs lui servent de
  // bord à droite et en bas, le pointillé ne fait que les deux autres côtés.
  creer('path', { class: 'piste', d: 'M 693 446 H 566 Q 550 446 550 462 V 602 H 671 Q 693 602 693 580 Z' }, dessin)
  creer('path', { class: 'piste-bord', d: 'M 693 446 H 566 Q 550 446 550 462 V 602' }, dessin)
  creer('text', { class: 'piste-nom', x: 622, y: 528 }, dessin).textContent = 'PISTE'

  // La table d'honneur : longue, les mariés au milieu, les chaises d'un seul côté (face à la salle).
  const honneur = creer('g', { filter: 'url(#ombre)' }, dessin)
  creer('rect', { class: 'nappe', x: 232, y: 96, width: 260, height: 40, rx: 20 }, honneur)
  for (let i = 0; i < 8; i++) {
    creer('rect', { class: 'chaise', x: 250 + i * 29.500 - 7, y: 143, width: 16, height: 11, rx: 4.500, filter: 'url(#ombre-chaise)' }, dessin)
  }
  creer('text', { class: 'nom', x: 362, y: 122, 'font-style': 'italic' }, dessin).textContent = 'Table d’honneur'

  let visee = null
  for (const t of TABLES) {
    const libres = t.libres.length + (t.visee !== undefined ? 1 : 0)
    for (let i = 0; i < t.places; i++) {
      const angle = (i / t.places) * 2 * Math.PI - Math.PI / 2
      const cx = t.x + Math.cos(angle) * (t.r + 12)
      const cy = t.y + Math.sin(angle) * (t.r + 12)
      const degres = (angle * 180) / Math.PI + 90
      const classe = i === t.visee ? 'chaise visee' : t.libres.includes(i) ? 'chaise libre' : 'chaise'
      const chaise = creer('rect', { class: classe, x: cx - 8.500, y: cy - 6, width: 17, height: 12, rx: 5, transform: `rotate(${degres} ${cx} ${cy})` }, dessin)
      if (!classe.includes('libre')) chaise.setAttribute('filter', 'url(#ombre-chaise)')
      if (i === t.visee) visee = { x: cx, y: cy }
    }
    const nappe = creer('g', { filter: 'url(#ombre)' }, dessin)
    creer('circle', { class: 'nappe', cx: t.x, cy: t.y, r: t.r }, nappe)
    creer('text', { class: 'nom', x: t.x, y: t.y + 2 }, dessin).textContent = t.nom
    const compte = creer('text', { class: libres ? 'compte' : 'compte pleine', x: t.x, y: t.y + 18 }, dessin)
    compte.textContent = `${t.places - libres} / ${t.places}`
  }

  // L'invitée qu'on pose : un fil en pointillé de son étiquette jusqu'à la chaise visée, cerclée.
  if (visee) {
    creer('circle', { class: 'halo', cx: visee.x, cy: visee.y, r: 15 }, dessin)
    creer('circle', { class: 'halo', cx: visee.x, cy: visee.y, r: 23, opacity: .2 }, dessin)
    const depart = { x: visee.x + 70, y: visee.y + 58 }
    creer('path', { class: 'fil', d: `M ${depart.x} ${depart.y} Q ${visee.x + 60} ${visee.y + 16} ${visee.x + 16} ${visee.y + 8}` }, dessin)
    const pose = document.getElementById('pose')
    pose.style.left = `${depart.x - 20}px`
    pose.style.top = `${depart.y - 4}px`
    const pointeur = document.getElementById('pointeur')
    pointeur.style.left = `${depart.x + 118}px`
    pointeur.style.top = `${depart.y + 26}px`
  }
  return visee
}

dessinerPlan()

// Prêt quand les polices sont là et que la photo est décodée : capturer.mjs attend ce signal.
const photo = new Image()
photo.src = 'https://images.unsplash.com/photo-1621621667797-e06afc217fb0?w=3000&q=85'
Promise.all([document.fonts.ready, photo.decode().catch(() => {}), ...[...document.images].map((i) => i.decode().catch(() => {}))])
  .then(() => document.fonts.load('84px "Instrument Serif"'))
  .then(() => document.fonts.load('italic 46px "Instrument Serif"'))
  .then(() => { document.body.dataset.pret = '1' })
