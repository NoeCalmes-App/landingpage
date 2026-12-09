// LE TÉLÉCHARGEMENT DES ÉCRANS D'UNE MAQUETTE (devis maquette de Nowork,
// 8 décembre 2026) : chaque écran en image, et tous les écrans en un .zip.
//
// Dans une page de maquette :
//
//   import { Ecran, TelechargerTout } from './maquette-commun/Telechargement.jsx'
//
//   <TelechargerTout nomProjet="TableReady" />           // en haut et en bas de la page
//   <Ecran nom="Accueil"><PhoneFrame>…</PhoneFrame></Ecran>   // autour de CHAQUE écran
//
// L'image est le PREMIER élément dans `<Ecran>` (le téléphone, la fenêtre
// d'ordinateur), rendu par le navigateur lui-même (html-to-image) : les textes
// sont à leur place, les coins du téléphone restent transparents. Le bouton
// d'un écran n'entre jamais dans son image.
//
// Le style des boutons est neutre (gris, sans couleur de marque) : il se pose
// sur n'importe quelle charte. Une page peut le changer par `className`.
import { useState } from 'react'
import { getFontEmbedCSS, toBlob } from 'html-to-image'
import JSZip from 'jszip'
import { famillesDe, nomArchive, nomsDesImages, policesUtiles } from './telechargement.js'
import './telechargement.css'

const FACTEUR = 2
// Une photo qu'un autre site refuse de laisser copier (avatar, banque
// d'images) : un gris clair à sa place, et l'image de l'écran part quand même.
// Les photos d'une maquette se rangent dans le site, pour que ça n'arrive pas.
const GRIS = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/6Xb3gAAAABJRU5ErkJggg=='

function cible(enveloppe) {
  return enveloppe.querySelector(':scope > [data-ecran-cadre] > *') || enveloppe
}

async function imageDe(enveloppe, fontEmbedCSS) {
  const noeud = cible(enveloppe)
  const blob = await toBlob(noeud, { pixelRatio: FACTEUR, fontEmbedCSS, imagePlaceholder: GRIS })
  if (!blob) throw new Error('image vide')
  return blob
}

function enregistrer(blob, nom) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nom
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

/**
 * Les polices des écrans, préparées UNE fois pour toutes les images : seules
 * celles que les écrans utilisent, en latin (`policesUtiles`).
 */
async function policesDesEcrans(enveloppes) {
  const valeurs = [], graisses = new Set()
  let caracteres = ''
  for (const e of enveloppes) {
    caracteres += e.textContent
    for (const el of [e, ...e.querySelectorAll('*')]) {
      const style = getComputedStyle(el)
      valeurs.push(style.fontFamily)
      graisses.add(style.fontWeight)
      if (el.placeholder) caracteres += el.placeholder
      if (el.value) caracteres += el.value
    }
  }
  const css = await getFontEmbedCSS(document.body).catch(() => '')
  return policesUtiles(css, famillesDe(valeurs), { caracteres, graisses })
}

/** Tous les écrans de la page, dans l'ordre, avec le nom de fichier de chacun. */
function ecransDeLaPage() {
  const enveloppes = [...document.querySelectorAll('[data-ecran]')]
  const noms = nomsDesImages(enveloppes.map(e => e.getAttribute('data-ecran')))
  return enveloppes.map((enveloppe, i) => ({ enveloppe, fichier: noms[i] }))
}

/** Un écran de la maquette, et son bouton « Télécharger l'image » dessous. */
export function Ecran({ nom, children, className = '' }) {
  const [etat, setEtat] = useState('pret')
  async function telecharger(e) {
    const enveloppe = e.currentTarget.closest('[data-ecran]')
    setEtat('encours')
    try {
      const { fichier } = ecransDeLaPage().find(x => x.enveloppe === enveloppe)
      enregistrer(await imageDe(enveloppe, await policesDesEcrans([enveloppe])), fichier)
      setEtat('pret')
    } catch (erreur) {
      console.error('[maquette] image', erreur)
      setEtat('erreur')
    }
  }
  return (
    <div data-ecran={nom} className={`mc-ecran ${className}`}>
      <div data-ecran-cadre className="mc-ecran-cadre">{children}</div>
      <button type="button" className="mc-bouton mc-bouton-ecran" onClick={telecharger} disabled={etat === 'encours'}>
        {etat === 'encours' ? 'Préparation…' : etat === 'erreur' ? 'Réessayer le téléchargement' : 'Télécharger l’image'}
      </button>
    </div>
  )
}

/** « Tout télécharger » : toutes les images de la page, dans l'ordre, en un .zip. */
export function TelechargerTout({ nomProjet, className = '' }) {
  const [etat, setEtat] = useState({ phase: 'pret', fait: 0, total: 0 })
  async function toutTelecharger() {
    const ecrans = ecransDeLaPage()
    if (!ecrans.length) return
    setEtat({ phase: 'encours', fait: 0, total: ecrans.length })
    try {
      const fontEmbedCSS = await policesDesEcrans(ecrans.map(e => e.enveloppe))
      const zip = new JSZip()
      for (let i = 0; i < ecrans.length; i++) {
        zip.file(ecrans[i].fichier, await imageDe(ecrans[i].enveloppe, fontEmbedCSS))
        setEtat({ phase: 'encours', fait: i + 1, total: ecrans.length })
      }
      enregistrer(await zip.generateAsync({ type: 'blob' }), nomArchive(nomProjet))
      setEtat({ phase: 'pret', fait: 0, total: 0 })
    } catch (erreur) {
      console.error('[maquette] zip', erreur)
      setEtat({ phase: 'erreur', fait: 0, total: 0 })
    }
  }
  const libelle = etat.phase === 'encours'
    ? `Préparation des images… ${etat.fait} sur ${etat.total}`
    : etat.phase === 'erreur' ? 'Réessayer le téléchargement' : 'Tout télécharger (images des écrans)'
  return (
    <button type="button" className={`mc-bouton mc-bouton-tout ${className}`} onClick={toutTelecharger} disabled={etat.phase === 'encours'}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
      </svg>
      {libelle}
    </button>
  )
}
