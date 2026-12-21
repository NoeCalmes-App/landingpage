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
//
// Une page qui dessine son PROPRE bouton d'écran (une icône dans l'en-tête de
// sa carte) se passe de `<Ecran>` : elle pose `data-ecran="Nom"` sur la carte,
// `data-ecran-cadre` autour du téléphone, et son bouton appelle
// `useTelechargerEcran()` (dans `capture.js`). `facteur` (2 par défaut) règle
// la finesse de l'image.
import { useState } from 'react'
import JSZip from 'jszip'
import { nomArchive } from './telechargement.js'
import { FACTEUR, ecransDeLaPage, imageDe, enregistrer, policesDesEcrans, useTelechargerEcran } from './capture.js'
import './telechargement.css'

/** Un écran de la maquette, et son bouton « Télécharger l'image » dessous. */
export function Ecran({ nom, children, className = '' }) {
  const { etat, telecharger } = useTelechargerEcran()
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
export function TelechargerTout({ nomProjet, className = '', facteur = FACTEUR }) {
  const [etat, setEtat] = useState({ phase: 'pret', fait: 0, total: 0 })
  async function toutTelecharger() {
    const ecrans = ecransDeLaPage()
    if (!ecrans.length) return
    setEtat({ phase: 'encours', fait: 0, total: ecrans.length })
    try {
      const fontEmbedCSS = await policesDesEcrans(ecrans.map(e => e.enveloppe))
      const zip = new JSZip()
      for (let i = 0; i < ecrans.length; i++) {
        zip.file(ecrans[i].fichier, await imageDe(ecrans[i].enveloppe, fontEmbedCSS, facteur))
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
