import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// La photo de la page (20/12/2026, scripts/photographier-pages.mjs) : le HTML des articles et des
// pages d'offre arrive déjà dessiné dans #root, pour que le visiteur voie la page avant le code.
// La photo sort de #root et reste affichée ; React dessine la vraie page dans #root, invisible et
// posée par-dessus (elle ne pousse rien). Quand la vraie page a son titre et que sa hauteur ne bouge
// plus pendant trois images, on l'affiche et on retire la photo dans la même image : aucun saut.
// Filet : 8 s au plus, la vraie page s'affiche quoi qu'il arrive.
const racine = document.getElementById('root')
if (racine.hasAttribute('data-photo')) {
  const photo = document.createElement('div')
  photo.id = 'photo-page'
  while (racine.firstChild) photo.appendChild(racine.firstChild)
  racine.removeAttribute('data-photo')
  racine.before(photo)
  racine.style.cssText = 'position:absolute;top:0;left:0;right:0;visibility:hidden;pointer-events:none'
  let fini = false
  const montrer = () => {
    if (fini) return
    fini = true
    racine.style.cssText = ''
    photo.remove()
  }
  let precedente = -1
  let stables = 0
  const verifier = () => {
    if (fini) return
    if (racine.querySelector('h1')) {
      const h = racine.offsetHeight
      stables = h > 0 && h === precedente ? stables + 1 : 0
      precedente = h
      if (stables >= 3 && h >= photo.offsetHeight * 0.6) return montrer()
    }
    requestAnimationFrame(verifier)
  }
  requestAnimationFrame(verifier)
  setTimeout(montrer, 8000)
}

createRoot(racine).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
