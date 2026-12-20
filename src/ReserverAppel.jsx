// LA PRISE DE RENDEZ-VOUS : le widget en ligne de Cal.com (sur l'accueil depuis le 27/11/2026, construit sur la page test le 26/11/2026).
//
// TOUT PASSE PAR CAL.COM (Noé, 26/11/2026) : la page affiche le calendrier, le visiteur choisit son créneau, puis
// Cal.com lui demande ses coordonnées et ses questions. Pas de tri par le budget : tout le monde réserve.
// Réglages et couleur : `reserverAppel.js`.
//
// LE WIDGET est le code d'intégration officiel de Cal.com (`embed.js`), chargé quand ce bloc s'affiche. Il règle
// lui-même sa hauteur. La page écoute la réservation faite (`bookingSuccessfulV2`) pour la mesure et pour remonter au cadre.
//
// APRÈS LA RÉSERVATION, le visiteur RESTE SUR LA PAGE : Cal.com affiche « Le rendez-vous est planifié » dans le cadre
// (quoi, quand, où, les boutons « Ajouter au calendrier », décaler ou annuler) et la page remonte en haut du cadre.
// PAS DE BANDEAU EN PLUS (Noé, 1er décembre 2026) : un bandeau vert « C'est réservé » au-dessus prenait le regard au
// moment où il doit cliquer « Ajouter au calendrier ». Pas de page de remerciement : la redirection de Cal.com est
// payante, et la mesure n'en a pas besoin.
// LA MESURE META : `trackCallBooked` envoie l'événement « Schedule » à la confirmation (metaTracking.js).
//
// ⚠️ CE QUI MANQUE AVANT LA MISE EN LIGNE :
//   - la fiche du prospect dans Nowork à chaque réservation : par le WEBHOOK de Cal.com (gratuit), côté Nowork.
//     Le site n'envoie rien lui-même.
import { useEffect, useRef } from 'react'
import './reserver-appel.css'
import { CAL_ESPACE, CAL_LIEN, CAL_ORIGINE, CAL_SCRIPT, UI_CAL, configCal } from './reserverAppel.js'
import { trackBookingStep, trackCallBooked } from './metaTracking.js'

// Le chargeur officiel de Cal.com (code d'intégration « en ligne »), tel que Cal.com le donne : il crée `window.Cal`
// et met les appels en file jusqu'à ce que `embed.js` soit chargé.
function preparerCal() {
  ;(function (C, A, L) { let p = function (a, ar) { a.q.push(ar) }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true } if (ar[0] === L) { const api = function () { p(api, arguments) }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]) } else p(cal, ar); return } p(cal, ar) } })(window, CAL_SCRIPT, 'init')
  return window.Cal
}

// `source` : d'où vient la réservation dans la mesure Meta ('accueil' par défaut ; les ressources LinkedIn passent la leur).
export default function ReserverAppel({ source = 'accueil' }) {
  const carte = useRef(null)

  // LE CALENDRIER NE SE CHARGE PLUS À L'ARRIVÉE (21/12/2026). Cal.com pèse 1,8 Mo et occupait le téléphone pendant
  // que le haut de la page se dessinait (Lighthouse mobile : 50 sur 100, 1,4 s de blocage). Il part maintenant au
  // premier geste du visiteur (toucher, défilement, clavier) ou dès que le bloc est à moins de 1 500 px de l'écran
  // (arrivée directe sur /rendez-vous). Celui qui clique « Réserver mon appel gratuit » a donc déjà lancé le
  // chargement avant que la page n'ait fini de descendre.
  useEffect(() => {
    let lance = false
    let observateur = null
    const gestes = ['pointerdown', 'touchstart', 'keydown', 'scroll', 'wheel']
    const nettoyer = () => {
      gestes.forEach((geste) => window.removeEventListener(geste, lancer))
      observateur?.disconnect()
    }
    function lancer() {
      if (lance) return
      lance = true
      nettoyer()
      const Cal = preparerCal()
      Cal('init', CAL_ESPACE, { origin: CAL_ORIGINE })
      Cal.ns[CAL_ESPACE]('inline', {
        elementOrSelector: '#ra-cal',
        config: configCal(window.location.href),
        calLink: CAL_LIEN,
      })
      Cal.ns[CAL_ESPACE]('ui', UI_CAL)
      // Les étapes mesurées pour Meta (metaTracking.js).
      Cal.ns[CAL_ESPACE]('on', { action: 'rescheduleBookingSuccessfulV2', callback: () => trackBookingStep('deplace', source) })
      Cal.ns[CAL_ESPACE]('on', { action: 'bookingCancelled', callback: () => trackBookingStep('annule', source) })
      Cal.ns[CAL_ESPACE]('on', {
        action: 'bookingSuccessfulV2',
        callback: () => {
          trackCallBooked(source)
          carte.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        },
      })
    }
    if (typeof IntersectionObserver === 'undefined' || !carte.current) {
      lancer()
      return undefined
    }
    gestes.forEach((geste) => window.addEventListener(geste, lancer, { passive: true }))
    observateur = new IntersectionObserver((entrees) => {
      if (entrees.some((entree) => entree.isIntersecting)) lancer()
    }, { rootMargin: '1500px 0px' })
    observateur.observe(carte.current)
    return nettoyer
  }, [source])

  // Le calendrier est « vu » quand son haut a dépassé le tiers bas de l'écran. Pas « la moitié du bloc à l'écran » :
  // sur téléphone le calendrier fait 2 400 px de haut, plus de trois écrans, et la moitié n'y est jamais visible
  // (défaut trouvé à la vérification du 26/11/2026 : l'étape ne partait jamais sur téléphone).
  useEffect(() => {
    const bloc = carte.current
    if (!bloc || typeof IntersectionObserver === 'undefined') return undefined
    const observateur = new IntersectionObserver((entrees) => {
      if (!entrees.some((entree) => entree.isIntersecting)) return
      trackBookingStep('calendrier', source)
      observateur.disconnect()
    }, { threshold: 0, rootMargin: '0px 0px -33% 0px' })
    observateur.observe(bloc)
    return () => observateur.disconnect()
  }, [source])

  // « Calendrier utilisé » = un vrai clic DANS le calendrier (un jour, un mois, un créneau). La page ne voit pas ce
  // qui se passe dans le cadre de Cal.com, mais elle sait quand il prend la main : la fenêtre perd le focus et
  // l'élément actif devient ce cadre. Essayé d'abord, puis retiré le 26/11/2026 à la vérification : le signal
  // `__routeChanged` de Cal.com, qui partait aussi tout seul au chargement, dans un ordre qui change d'une fois à
  // l'autre (l'étape était comptée sans que personne ne touche au calendrier).
  useEffect(() => {
    const surPerteDeFocus = () => {
      const actif = document.activeElement
      if (actif?.tagName !== 'IFRAME' || !carte.current?.contains(actif)) return
      trackBookingStep('usage', source)
      window.removeEventListener('blur', surPerteDeFocus)
    }
    window.addEventListener('blur', surPerteDeFocus)
    return () => window.removeEventListener('blur', surPerteDeFocus)
  }, [source])

  return (
    <div ref={carte} className="ra-bloc" id="reserver">
      <div id="ra-cal" className="ra-widget" />
    </div>
  )
}
