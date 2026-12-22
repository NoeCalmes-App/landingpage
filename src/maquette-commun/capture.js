// LA CAPTURE DES ÉCRANS D'UNE MAQUETTE : le navigateur rend l'élément en image
// (html-to-image). Les composants de `Telechargement.jsx` s'en servent ; une
// page qui dessine son propre bouton appelle `useTelechargerEcran()`.
//
// Les règles pures (noms de fichiers, polices à embarquer) restent dans
// `telechargement.js`, que `npm test` exécute sans navigateur.
import { useState } from 'react'
import { getFontEmbedCSS, toBlob } from 'html-to-image'
import { famillesDe, nomsDesImages, policesUtiles } from './telechargement.js'

export const FACTEUR = 2
// Une photo qu'un autre site refuse de laisser copier (avatar, banque
// d'images) : un gris clair à sa place, et l'image de l'écran part quand même.
// Les photos d'une maquette se rangent dans le site, pour que ça n'arrive pas.
const GRIS = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/6Xb3gAAAABJRU5ErkJggg=='

function cible(enveloppe) {
  return enveloppe.querySelector(':scope > [data-ecran-cadre] > *') || enveloppe
}

export async function imageDe(enveloppe, fontEmbedCSS, facteur = FACTEUR) {
  const noeud = cible(enveloppe)
  // L'image est l'élément lui-même, pas sa place dans la page : un téléphone
  // réduit ou décalé par la mise en page (petit écran) sort droit et entier.
  // Un écran large (une fenêtre d'ordinateur) peut demander une finesse à lui
  // par `data-ecran-facteur` : à la finesse d'un téléphone, une longue page
  // dépasserait la taille d'image que Safari accepte.
  const finesse = Number(enveloppe.getAttribute('data-ecran-facteur')) || facteur
  const blob = await toBlob(noeud, { pixelRatio: finesse, fontEmbedCSS, imagePlaceholder: GRIS, style: { transform: 'none', margin: '0' } })
  if (!blob) throw new Error('image vide')
  return blob
}

export function enregistrer(blob, nom) {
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
export async function policesDesEcrans(enveloppes) {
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
export function ecransDeLaPage() {
  const enveloppes = [...document.querySelectorAll('[data-ecran]')]
  const noms = nomsDesImages(enveloppes.map(e => e.getAttribute('data-ecran')))
  return enveloppes.map((enveloppe, i) => ({ enveloppe, fichier: noms[i] }))
}

/**
 * Le téléchargement d'UN écran, pour le bouton qui vit dans son enveloppe
 * (`data-ecran`). `etat` : 'pret', 'encours' ou 'erreur'.
 */
export function useTelechargerEcran({ facteur = FACTEUR } = {}) {
  const [etat, setEtat] = useState('pret')
  async function telecharger(e) {
    const enveloppe = e.currentTarget.closest('[data-ecran]')
    setEtat('encours')
    try {
      const { fichier } = ecransDeLaPage().find(x => x.enveloppe === enveloppe)
      enregistrer(await imageDe(enveloppe, await policesDesEcrans([enveloppe]), facteur), fichier)
      setEtat('pret')
    } catch (erreur) {
      console.error('[maquette] image', erreur)
      setEtat('erreur')
    }
  }
  return { etat, telecharger }
}
