// Les deux écrans « Chauffeur privé » : une vraie carte de Bordeaux en relief (données OpenStreetMap, tuiles
// OpenFreeMap, dessinée par MapLibre), recolorée à la couleur de la pierre, avec la voiture et le trajet posés dessus.
// `?ecran=bureau` ou `?ecran=telephone` choisit l'écran ; capturer.mjs en fait les deux images du carrousel.

const ecran = new URLSearchParams(location.search).get('ecran') === 'telephone' ? 'telephone' : 'bureau'
document.body.dataset.ecran = ecran

// La palette de la carte : Gold clair de Radix (la pierre), une eau grise bleutée, des parcs sauge.
const CARTE = {
  terre: '#e9e5d9', ilot: '#e6e1d4', bati: '#ddd7c8', batiRelief: '#fbf9f4',
  route: '#fdfcf9', bordRoute: '#d6cfbf', pieton: '#efebe0', rail: '#cfc8b8',
  parc: '#cddbbd', eau: '#a6c4d3', texte: '#71624b', halo: '#f4f1e8',
}

// Recolore le style « liberty » d'OpenFreeMap couche par couche, et retire ce qui encombre (commerces, flèches).
function habiller(style) {
  const retirer = /^(natural_earth|poi_|road_one_way|highway-shield|road_shield|airport|boundary|.*hatching|landcover_ice|aeroway|water_name|waterway_line_label)/
  style.layers = style.layers.filter((c) => !retirer.test(c.id))
  for (const c of style.layers) {
    const p = (c.paint = c.paint || {})
    const id = c.id
    if (c.type === 'background') p['background-color'] = CARTE.terre
    else if (id === 'water') p['fill-color'] = CARTE.eau
    else if (id.startsWith('waterway') && c.type === 'line') p['line-color'] = CARTE.eau
    else if (id === 'park_outline') p['line-color'] = 'rgba(0,0,0,0)'
    else if (/^(park|landcover_wood|landcover_grass|landcover_wetland|landuse_pitch|landuse_track|landuse_cemetery)/.test(id)) { p['fill-color'] = CARTE.parc; p['fill-opacity'] = 1; delete p['fill-pattern'] }
    else if (/^(landuse_|landcover_sand)/.test(id)) p['fill-color'] = CARTE.ilot
    else if (id === 'road_area_pattern') { delete p['fill-pattern']; p['fill-color'] = CARTE.pieton }
    else if (c.type === 'line' && /rail/.test(id)) p['line-color'] = CARTE.rail
    else if (c.type === 'line' && /path_pedestrian/.test(id)) p['line-color'] = /casing/.test(id) ? CARTE.bordRoute : CARTE.pieton
    else if (c.type === 'line' && /casing/.test(id)) p['line-color'] = CARTE.bordRoute
    else if (c.type === 'line' && /^(road|bridge|tunnel)_/.test(id)) p['line-color'] = CARTE.route
    else if (id === 'building') { p['fill-color'] = CARTE.bati; p['fill-outline-color'] = CARTE.bati }
    else if (id === 'building-3d') {
      p['fill-extrusion-color'] = CARTE.batiRelief
      p['fill-extrusion-opacity'] = 0.92
      p['fill-extrusion-vertical-gradient'] = true
    } else if (c.type === 'symbol') {
      p['text-color'] = CARTE.texte
      p['text-halo-color'] = CARTE.halo
      p['text-halo-width'] = 1.4
      p['text-halo-blur'] = 0
    }
  }
  // Une lumière rasante : les façades prennent une ombre douce, les toits restent clairs.
  style.light = { anchor: 'viewport', color: '#ffffff', intensity: 0.5, position: [1.2, 215, 42] }
  return style
}

// ---------- Géométrie : distances le long de l'itinéraire ----------
const RAD = Math.PI / 180
function metres(a, b) {
  const dLat = (b[1] - a[1]) * RAD
  const dLon = (b[0] - a[0]) * RAD * Math.cos(((a[1] + b[1]) / 2) * RAD)
  return 6371000 * Math.hypot(dLat, dLon)
}
function cap(a, b) {
  const y = Math.sin((b[0] - a[0]) * RAD) * Math.cos(b[1] * RAD)
  const x = Math.cos(a[1] * RAD) * Math.sin(b[1] * RAD) - Math.sin(a[1] * RAD) * Math.cos(b[1] * RAD) * Math.cos((b[0] - a[0]) * RAD)
  return (Math.atan2(y, x) / RAD + 360) % 360
}
// Coupe une ligne à `avantLaFin` mètres de son arrivée : ce qui est fait, ce qui reste, le point et le cap.
function couper(ligne, avantLaFin) {
  let reste = avantLaFin
  for (let i = ligne.length - 1; i > 0; i -= 1) {
    const d = metres(ligne[i - 1], ligne[i])
    if (d >= reste) {
      const t = 1 - reste / d
      const point = [ligne[i - 1][0] + (ligne[i][0] - ligne[i - 1][0]) * t, ligne[i - 1][1] + (ligne[i][1] - ligne[i - 1][1]) * t]
      return { fait: [...ligne.slice(0, i), point], reste: [point, ...ligne.slice(i)], point, cap: cap(ligne[i - 1], ligne[i]) }
    }
    reste -= d
  }
  return { fait: [ligne[0]], reste: ligne, point: ligne[0], cap: cap(ligne[0], ligne[1]) }
}

const { approche, course } = window.ITINERAIRE
const hotel = approche[approche.length - 1]
const gare = course[course.length - 1]

// Le cadrage de chaque écran : où est la voiture, d'où on regarde, et la marge qui garde la voiture et l'hôtel dans
// la zone réellement visible (hors du panneau sur ordinateur, au-dessus de la feuille sur téléphone).
const CADRAGES = {
  bureau: { avantHotel: 330, zoom: 16.6, inclinaison: 58, marge: { left: 330, top: 250, right: 0, bottom: 0 }, voiture: 52, trait: 6.5, bulle: 'Lucas · <b>3 min</b>', portrait: true },
  telephone: { avantHotel: 330, zoom: 16.3, inclinaison: 56, marge: { left: 0, top: 150, right: 0, bottom: 0 }, voiture: 49, trait: 7, bulle: '<b>3 min</b> · 650 m', portrait: false },
}
const cadrage = CADRAGES[ecran]
const voiture = couper(approche, cadrage.avantHotel)

function ligne(points) { return { type: 'Feature', geometry: { type: 'LineString', coordinates: points }, properties: {} } }
function element(html) { const t = document.createElement('div'); t.innerHTML = html.trim(); return t.firstChild }

async function demarrer() {
  const style = habiller(await (await fetch('https://tiles.openfreemap.org/styles/liberty')).json())
  const carte = new maplibregl.Map({
    container: `carte-${ecran}`,
    style,
    center: voiture.point,
    zoom: cadrage.zoom,
    pitch: cadrage.inclinaison,
    bearing: voiture.cap,
    interactive: false,
    attributionControl: false, // le crédit est écrit dans la page, toujours visible
    fadeDuration: 0,
    maxPitch: 70,
    canvasContextAttributes: { antialias: true, preserveDrawingBuffer: true },
  })
  window.carte = carte
  // La marge décale le point de fuite : la voiture tombe au milieu de la zone visible, pas derrière un panneau.
  carte.jumpTo({ center: voiture.point, padding: cadrage.marge })

  carte.on('load', () => {
    const t = cadrage.trait
    carte.addSource('fait', { type: 'geojson', data: ligne(voiture.fait), lineMetrics: true })
    carte.addSource('reste', { type: 'geojson', data: ligne(voiture.reste) })
    carte.addSource('course', { type: 'geojson', data: ligne(course) })
    const rond = { 'line-cap': 'round', 'line-join': 'round' }
    // La course à venir, de l'hôtel à la gare : en pointillé.
    carte.addLayer({ id: 'course-gaine', type: 'line', source: 'course', layout: rond, paint: { 'line-color': '#ffffff', 'line-width': t + 3.5, 'line-opacity': 0.9 } })
    carte.addLayer({ id: 'course', type: 'line', source: 'course', layout: rond, paint: { 'line-color': '#21201c', 'line-width': t - 2.5, 'line-dasharray': [0.1, 2.1] } })
    // Le sillage : le chemin déjà fait s'efface derrière la voiture.
    carte.addLayer({ id: 'sillage', type: 'line', source: 'fait', layout: rond, paint: { 'line-width': t, 'line-gradient': ['interpolate', ['linear'], ['line-progress'], 0, 'rgba(33,32,28,0)', 0.55, 'rgba(33,32,28,0)', 1, 'rgba(33,32,28,0.42)'] } })
    // Le chemin qui reste jusqu'à l'hôtel : une ombre, une gaine blanche, un trait d'encre.
    carte.addLayer({ id: 'reste-ombre', type: 'line', source: 'reste', layout: rond, paint: { 'line-color': '#21201c', 'line-width': t + 12, 'line-blur': 12, 'line-opacity': 0.22 } })
    carte.addLayer({ id: 'reste-gaine', type: 'line', source: 'reste', layout: rond, paint: { 'line-color': '#ffffff', 'line-width': t + 5 } })
    carte.addLayer({ id: 'reste', type: 'line', source: 'reste', layout: rond, paint: { 'line-color': '#21201c', 'line-width': t } })

    new maplibregl.Marker({ element: element(`<div class="repere"><span class="repere-point"><svg class="icone"><use href="#i-concierge-bell"/></svg></span></div>`), anchor: 'center' }).setLngLat(hotel).addTo(carte)
    new maplibregl.Marker({ element: element(`<div class="repere-nom">Hôtel des Quais</div>`), anchor: 'left', offset: [30, 0] }).setLngLat(hotel).addTo(carte)
    new maplibregl.Marker({ element: element(`<div class="repere repere-gare"><span class="repere-point"><svg class="icone"><use href="#i-train-front"/></svg></span><span class="repere-nom">Gare Saint-Jean</span></div>`), anchor: 'left', offset: [-16, 0] }).setLngLat(gare).addTo(carte)
    new maplibregl.Marker({ element: element(`<div class="voiture" style="--taille:${cadrage.voiture}px"><span class="voiture-halo"></span><img src="images/voiture.png" alt=""></div>`), anchor: 'center' }).setLngLat(voiture.point).addTo(carte)
    new maplibregl.Marker({ element: element(`<div class="bulle${cadrage.portrait ? '' : ' bulle-seule'}">${cadrage.portrait ? '<img src="https://i.pravatar.cc/160?img=12" alt="">' : ''}${cadrage.bulle}</div>`), anchor: 'left', offset: [cadrage.voiture / 2 + 12, 4] }).setLngLat(voiture.point).addTo(carte)
  })

  // Prêt pour la capture : carte entièrement dessinée, polices et images arrivées.
  carte.once('idle', async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((ok) => { i.onload = i.onerror = ok }))))
    carte.once('idle', () => { document.body.dataset.pret = '1' })
    carte.triggerRepaint()
  })
}
demarrer()
