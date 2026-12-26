import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import './app-showcase.css'
import './exemples-metier.css'

// LE CARROUSEL DE « CE QUE J'AI DÉJÀ CONSTRUIT » (page test, 25/11/2026). Une application par métier, montrée sur
// ordinateur ET sur téléphone, que l'on fait défiler avec les flèches. Il remplace l'ancien carrousel de téléphones
// (AppShowcase.jsx, l'ancien accueil, supprimé le 27/11/2026 ; ses styles app-showcase.css restent). RÈGLES, toutes de Noé le 25/11/2026 au soir :
//   - TOUJOURS un écran d'ordinateur et, à côté, un écran de téléphone. Quand l'application n'existe que sur
//     téléphone, l'écran d'ordinateur montre SON SITE, celui que Noé a fait pour elle (captures de bailora-app.fr,
//     smoothride.fr et plouff-habitudes.com prises dans Chrome, puis outils/rogner_site.py).
//   - JAMAIS le mot « exemple » ni « imaginé ». Sous les écrans : le MÉTIER, une pastille, puis à quoi sert
//     l'application en UNE ligne courte (« pas autant de texte »). Pas le nom du produit.
//   - AUCUNE ADRESSE dans la barre du navigateur (Noé, 25/11/2026, 23 h : « enlève le lien du site, ou floute,
//     mais pas ton-application.fr ») : ni la vraie adresse du projet, ni une adresse inventée. Le champ est
//     là, avec un trait gris à la place du texte, comme une adresse masquée.
//   - RIEN D'INVENTÉ N'EST PRÉSENTÉ COMME RÉEL. Le titre du bloc dit « déjà construit » : la pastille dit donc
//     « Application » pour ce qui est construit, et « Maquette d'application » pour la maquette de coaching, qui ne
//     l'est pas encore (elle passe avant Plouff). Pas de faux écran d'ordinateur, pas d'application inventée.
//     Le 27/11/2026 au soir, Noé change d'avis : la pastille de la carte coaching dit « Application », comme les autres.
//     Ses écrans ne portent plus le nom Pulso : « Espace coach » à côté de l'icône sur ordinateur, « Bonjour Noé »
//     (plus petit) sur le téléphone. Retouches faites seulement sur les captures, pas sur la page /maquette/pulso.
//   - La maquette de coaching montre le nom et le logo (« Pulso ») d'un projet qui n'est pas celui de Noé : son
//     porteur a donné son accord (Noé, 27/11/2026). Pour une autre maquette de prospect : même accord, ou masquer.
//   - les écrans FLOTTENT doucement (« animation flottement »), l'ordinateur et le téléphone pas au même rythme.
//   - L'ORDRE (Noé, 27/11/2026) : SmoothRide, Bailora, WakeUp Alarme, la maquette de coaching (Pulso), puis
//     Plouff Habitudes.
//     Le 26/12/2026 au soir, Noé place la carte « Mariage » juste après SmoothRide (« mets dans la landing page
//     après SmoothRide ») : c'est la deuxième carte du carrousel.
//     Puis (« après Bailora, chauffeur, et après WakeUp ») : SmoothRide, Mariage, Bailora, Chauffeur privé,
//     WakeUp Alarme, puis le reste. Une réalisation, une maquette, en alternance.
//   - WakeUp Alarme : son écran d'ordinateur est le visuel de présentation de l'application, faute de site. Une
//     capture de son site le remplacerait.
// Les images de la maquette sont fabriquées par outils/capture_ecran.py à partir de la page /maquette/… (les noms de
// fichiers ne portent pas le nom du projet).
const IMAGES = '/assets/images/apps'
const APPLICATIONS = [
  {
    id: 'automobile',
    metier: 'Automobile',
    statut: 'Application',
    role: 'Le trajet le plus doux, sans dos-d’âne.',
    ordinateur: {
      // Le site de l'application, refait le 26/12/2026. Noé veut ici la version BLANCHE, et l'écran du téléphone SANS
      // l'icône ni le nom de l'app (le site, lui, s'ouvre en noir et garde le logo dans l'écran). Capture à 1440 × 810
      // ramenée à 1245 × 700). La page /projets montre la même image depuis le même soir (demande de Noé).
      src: `${IMAGES}/exemples/smoothride-site.webp`, largeur: 1245, hauteur: 700,
      alt: 'Sur ordinateur, le site de l’application : « Votre trajet, sans les dos-d’âne »',
    },
    telephones: [
      { src: `${IMAGES}/captures/smoothride-navigation.webp`, largeur: 660, hauteur: 1431,
        alt: 'Sur téléphone, la navigation avec les dos-d’âne signalés sur le trajet' },
    ],
  },
  {
    // Oui (27/11/2026) : l'app du mariage, idée inventée pour le carrousel (Noé : « faut que ça soit compris en
    // 2 secondes via l'écriture en dessous et l'image »). Les deux écrans sont refaits le 26/12/2026 (Noé : « pas
    // beau, beaucoup d'éléments, trouver sa DA », la charte de couleurs gardée) : un faire-part sur téléphone, le
    // nombre de « oui » et la salle vue du dessus sur ordinateur. Ils ne viennent plus de /maquette/oui : ce sont
    // deux images, le code qui les a fabriquées reste dans l'historique git (commit b17c57f).
    // Pastille « Application » : même décision que pour Portier.
    id: 'mariage',
    metier: 'Mariage',
    statut: 'Application',
    role: 'Invités, menu, plan de table, cagnotte : le mariage dans une app.',
    ordinateur: {
      src: `${IMAGES}/exemples/mariage-ordinateur.webp`, largeur: 2224, hauteur: 1270,
      alt: 'Sur ordinateur, les mariés voient leurs 84 oui et placent une invitée sur le plan de table',
    },
    telephones: [
      { src: `${IMAGES}/exemples/mariage-telephone.webp`, largeur: 915, hauteur: 2025,
        alt: 'Sur téléphone, le faire-part de l’invitée : la photo des mariés, répondre oui, choisir son menu' },
    ],
  },
  {
    id: 'immobilier',
    metier: 'Immobilier',
    statut: 'Application',
    role: 'Loyers, paiements et locataires au même endroit.',
    ordinateur: {
      src: `${IMAGES}/exemples/bailora-site.webp`, largeur: 1245, hauteur: 700,
      alt: 'Sur ordinateur, le site de l’application : « L’app qui manquait à vos locations »',
    },
    telephones: [
      // Le premier écran de l'application, comme avant (Noé, 26/12/2026 au soir : « remets l'écran Bailora comme
      // avant, celui du mobile, le premier », ici et sur /projets). Le suivi des loyers (bailora-loyers.webp) reste
      // dans le dossier, il ne sert plus.
      { src: `${IMAGES}/captures/bailora-accueil.webp`, largeur: 660, hauteur: 1431,
        alt: 'Sur téléphone, le tableau de bord des loyers, des paiements et des actions à traiter' },
    ],
  },
  {
    // Portier (27/11/2026) : l'idée d'un prospect (hôtels + chauffeurs privés) retravaillée sous une marque inventée,
    // avec paiement en ligne. Rien ne porte le nom du prospect ni de son projet. Les deux écrans sont refaits le
    // 26/12/2026 (Noé : « vraiment wow », puis « une belle carte derrière, pas une vraie photo de voiture ») : une
    // vraie carte de Bordeaux en relief, la voiture dessinée posée dessus, panneaux d'encre et accent champagne. Ils
    // ne viennent plus de /maquette/portier : ce sont deux images, le code qui les a fabriquées n'est plus dans le
    // dépôt (retiré le 26/12/2026, il reste dans l'historique git, commit f0b94ac).
    // Pastille « Application » et non « Maquette d'application » : Noé, 27/11/2026 (« mets Application pas maquette »).
    id: 'chauffeur',
    metier: 'Chauffeur privé',
    statut: 'Application',
    role: 'L’hôtel commande, le client paie, le chauffeur roule.',
    ordinateur: {
      src: `${IMAGES}/exemples/chauffeur-ordinateur.webp`, largeur: 2224, hauteur: 1270,
      alt: 'Sur ordinateur, la réception de l’hôtel suit la voiture sur la carte de Bordeaux : elle arrive dans 3 minutes',
    },
    telephones: [
      { src: `${IMAGES}/exemples/chauffeur-telephone.webp`, largeur: 915, hauteur: 2025,
        alt: 'Sur téléphone, une course arrive chez le chauffeur : son gain net, la carte, 30 secondes pour accepter' },
    ],
  },
  {
    id: 'reveil',
    metier: 'Réveil',
    statut: 'Application',
    role: 'Un réveil qu’on n’éteint qu’en se levant.',
    ordinateur: {
      // Le site de l'application, refait le 26/12/2026 (capture de wakeupalarm.app en ligne, 1440 × 810 ramenée à
      // 1245 × 700). La page /projets montre la même image depuis le 26/12/2026 au soir.
      src: `${IMAGES}/exemples/wakeup-site.webp`, largeur: 1245, hauteur: 700,
      alt: 'Sur ordinateur, le site de l’application : « Le réveil qu’on ne peut pas éteindre sans se lever », avec la mission de calcul',
    },
    telephones: [
      { src: `${IMAGES}/captures/wakeup-alarme.webp`, largeur: 660, hauteur: 1431,
        alt: 'Sur téléphone, l’accueil du réveil à missions avec une alarme activée' },
    ],
  },
  {
    // MASQUÉE pour l'instant (Noé, 27/11/2026 : « je la remettrai plus tard ») : passer `masque` à false pour la
    // réafficher, rien d'autre à toucher.
    masque: true,
    id: 'coaching',
    metier: 'Coaching sportif',
    statut: 'Application',
    role: 'Réserver et payer son coach en quelques secondes.',
    ordinateur: {
      src: `${IMAGES}/exemples/coaching-ordinateur.webp`, largeur: 1668, hauteur: 900,
      alt: 'Sur ordinateur, l’espace du coach : ses séances du jour, ses paiements et une demande à accepter',
    },
    telephones: [
      { src: `${IMAGES}/exemples/coaching-telephone.webp`, largeur: 912, hauteur: 2033,
        alt: 'Sur téléphone, l’accueil du client : les coachs libres aujourd’hui et le prochain événement' },
    ],
  },
  {
    id: 'bien-etre',
    metier: 'Bien-être',
    statut: 'Application',
    // Pas le slogan du site, déjà écrit sur l'image d'ordinateur (Noé, 27/11/2026) : ce que l'on fait dans l'app.
    role: 'Routines, séries, rappels : la loutre grandit avec ses habitudes.',
    ordinateur: {
      src: `${IMAGES}/exemples/plouff-site.webp`, largeur: 1245, hauteur: 700,
      alt: 'Sur ordinateur, le site de l’application : « Des habitudes qui durent, tout en douceur »',
    },
    // Le téléphone ne montre PAS l'écran d'accueil : il est déjà dans le site, sur l'ordinateur (Noé, 26/12/2026).
    telephones: [
      { src: `${IMAGES}/captures/plouff-moment.webp`, largeur: 660, hauteur: 1435,
        alt: 'Sur téléphone, un moment pour soi : la mascotte au bord de l’eau, la pensée du jour, un exercice de respiration' },
    ],
  },
]

// LE CARROUSEL DÉFILE TOUT SEUL (Noé, 25/11/2026 : « tourner tout seul au bout de quelques secondes, rapide ») :
// une application toutes les 4 secondes. Après un geste du visiteur (flèche, clavier, doigt), il repose l'écran
// choisi 8 secondes puis REPREND tout seul (Noé, 26/11/2026 : « ça doit passer à la suivante automatiquement » : avant,
// il s'arrêtait pour de bon au premier clic). Il se met en pause sous la souris (jamais au doigt) ou au clavier,
// ne tourne pas quand le bloc n'est pas à l'écran ni quand l'onglet est caché, et ne démarre jamais si le visiteur a
// demandé moins d'animations. IL NE COMPTE QU'À L'ARRIVÉE (Noé, 26/11/2026 : « ça passe à la suivante quand
// j'arrive sur la page, pas avant ») : le délai ne part que lorsque les écrans sont vus aux deux tiers, et dès que le bloc
// est entièrement sorti de l'écran il revient à la première application, pour que chaque arrivée commence par elle.
// Les applications affichées : celles qui ne sont pas masquées (voir `masque` dans la liste).
const VISIBLES = APPLICATIONS.filter((app) => !app.masque)

const DELAI = 4000
const DELAI_APRES_GESTE = 8000
// La première application (SmoothRide) reste un peu plus longtemps : c'est celle que le visiteur voit en arrivant (Noé,
// 26/11/2026, 01 h 26 : « la première mais plus de temps avant de passer à la deuxième, léger »). 6,5 s était trop
// long (Noé, 27/11/2026 : « un peu long avant de passer de SmoothRide à Bailora ») : 5 s, une seconde de plus que les autres.
const DELAI_PREMIERE = 5000

// `charger` : l'image n'a sa source que si sa scène est affichée ou si la galerie approche de l'écran (voir `proche`).
function Telephone({ image, charger }) {
  return (
    <div className="ex-scene-tel">
      <div className="app-phone">
        <i className="app-phone-button app-phone-action" aria-hidden="true" />
        <i className="app-phone-button app-phone-volume-up" aria-hidden="true" />
        <i className="app-phone-button app-phone-volume-down" aria-hidden="true" />
        <i className="app-phone-button app-phone-power" aria-hidden="true" />
        <div className="app-phone-screen">
          <img src={charger ? image.src : undefined} alt={image.alt} width={image.largeur} height={image.hauteur} style={{ aspectRatio: `${image.largeur} / ${image.hauteur}` }} loading="lazy" decoding="async" draggable="false" />
        </div>
      </div>
    </div>
  )
}

export default function ExemplesMetier() {
  const [actif, setActif] = useState(0)
  // Le défilement automatique (voir DELAI) : `apresGeste` allonge le premier délai quand le visiteur vient de choisir
  // un écran, `pause` le temps d'un survol à la souris ou d'un passage au clavier, `aLecran` quand le bloc se voit
  // et que l'onglet est ouvert.
  const [apresGeste, setApresGeste] = useState(false)
  const [pause, setPause] = useState(false)
  const [aLecran, setALecran] = useState(false)
  // LES IMAGES DES AUTRES APPLICATIONS ATTENDENT (21/12/2026). Les scènes sont empilées : le navigateur chargeait les
  // quatorze images (900 Ko) dès l'arrivée, avant même que le haut de la page soit dessiné sur un téléphone lent.
  // Seule l'application affichée se charge ; les autres partent dès que la galerie entre dans l'écran (elle est
  // juste sous le haut de page : avec une marge, elles partaient quand même à l'arrivée). La première reste 5 s
  // à l'écran, les suivantes ont le temps d'arriver.
  const [proche, setProche] = useState(false)
  const racine = useRef(null)
  const scenes = useRef(null)
  const doigt = useRef(null)
  const application = VISIBLES[actif]
  const suivante = (sens) => setActif((i) => (i + sens + VISIBLES.length) % VISIBLES.length)
  // Un geste du visiteur (flèche, clavier, doigt) : on lui obéit, et le défilement reprend 8 secondes plus tard.
  const aller = (sens) => { setApresGeste(true); suivante(sens) }

  useEffect(() => {
    const bloc = racine.current
    const ecrans = scenes.current
    if (!bloc || !ecrans || typeof IntersectionObserver === 'undefined') return undefined
    let dansLaPage = false
    const maj = () => setALecran(dansLaPage && !document.hidden)
    // Les écrans doivent être vus aux deux tiers : avant, le délai partait dès qu'un tiers du bloc entrait (titre
    // encore hors de l'écran), et la première application avait déjà changé quand le visiteur arrivait.
    const guetteur = new IntersectionObserver(([entree]) => { dansLaPage = entree.isIntersecting; maj() }, { threshold: 0.66 })
    guetteur.observe(ecrans)
    // Sorti de l'écran : on revient à la première, pour que la prochaine arrivée commence par elle.
    const sortie = new IntersectionObserver(([entree]) => {
      if (!entree.isIntersecting) { setActif(0); setApresGeste(false) }
    }, { threshold: 0 })
    sortie.observe(bloc)
    const approche = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) { setProche(true); approche.disconnect() }
    }, { rootMargin: '0px' })
    approche.observe(bloc)
    document.addEventListener('visibilitychange', maj)
    return () => { guetteur.disconnect(); sortie.disconnect(); approche.disconnect(); document.removeEventListener('visibilitychange', maj) }
  }, [])

  useEffect(() => {
    if (pause || !aLecran) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const minuteur = window.setTimeout(() => {
      setApresGeste(false)
      setActif((i) => (i + 1) % VISIBLES.length)
    }, apresGeste ? DELAI_APRES_GESTE : (actif === 0 ? DELAI_PREMIERE : DELAI))
    return () => window.clearTimeout(minuteur)
  }, [pause, aLecran, actif, apresGeste])

  return (
    <div ref={racine} className="ex-galerie" role="region" aria-roledescription="carrousel" aria-label="Applications construites par Noé Calmes, par métier"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setPause(true) }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setPause(false) }}
      onFocus={(e) => { if (e.target.matches?.(':focus-visible')) setPause(true) }} onBlur={() => setPause(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); aller(e.key === 'ArrowLeft' ? -1 : 1) }
      }}>
      {/* Toutes les scènes sont posées l'une sur l'autre : le bloc garde la hauteur de la plus grande, rien ne saute
          quand on passe de l'une à l'autre. On peut aussi glisser le doigt. */}
      <div ref={scenes} className="ex-scenes"
        onPointerDown={(e) => { doigt.current = { x: e.clientX, y: e.clientY } }}
        onPointerCancel={() => { doigt.current = null }}
        onPointerUp={(e) => {
          if (!doigt.current) return
          const dx = e.clientX - doigt.current.x
          const dy = e.clientY - doigt.current.y
          doigt.current = null
          if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) aller(dx < 0 ? 1 : -1)
        }}>
        <div className="ex-halo" aria-hidden="true" />
        {/* Sur grand écran (≥ 1100 px), deux petites flèches grises de part et d'autre de l'image, en plus de celles
            de la rangée sous la légende (Noé, 26/11/2026). Elles doublent celles du bas : cachées aux lecteurs
            d'écran et au clavier, qui passent par la rangée du bas. */}
        <button type="button" className="ex-fleche-cote ex-fleche-gauche" onClick={() => aller(-1)} aria-hidden="true" tabIndex={-1}><ArrowLeft size={20} strokeWidth={1.6} /></button>
        <button type="button" className="ex-fleche-cote ex-fleche-droite" onClick={() => aller(1)} aria-hidden="true" tabIndex={-1}><ArrowRight size={20} strokeWidth={1.6} /></button>
        {VISIBLES.map((app, i) => (
          <div key={app.id} className={`ex-scene ${app.ordinateur ? 'ex-scene-duo' : 'ex-scene-telephones'}${i === actif ? ' est-active' : ''}`}
            role="group" aria-roledescription="diapositive" aria-label={`${i + 1} sur ${VISIBLES.length} : ${app.metier}. ${app.role}`} aria-hidden={i !== actif}>
            {app.ordinateur && (
              <div className="ex-scene-ordi">
                <div className="ex-ordi-barre" aria-hidden="true"><i /><i /><i /><span><b /></span></div>
                <img src={proche || i === actif ? app.ordinateur.src : undefined} alt={app.ordinateur.alt} width={app.ordinateur.largeur} height={app.ordinateur.hauteur} loading="lazy" decoding="async" draggable="false" />
              </div>
            )}
            {app.telephones.map((image) => <Telephone key={image.src} image={image} charger={proche || i === actif} />)}
          </div>
        ))}
      </div>
      <p className="app-gallery-caption ex-legende" aria-hidden="true">
        <span className="app-gallery-caption-name">{application.metier} <span>{application.statut}</span></span>
        <span key={application.id} className="app-gallery-caption-role">{application.role}</span>
      </p>
      <div className="app-gallery-controls ex-fleches">
        <button type="button" onClick={() => aller(-1)} aria-label="Application précédente"><ArrowLeft size={18} /></button>
        <div className="app-gallery-dots" aria-hidden="true">{VISIBLES.map((app, i) => <span key={app.id} className={i === actif ? 'is-active' : ''} />)}</div>
        <button type="button" onClick={() => aller(1)} aria-label="Application suivante"><ArrowRight size={18} /></button>
      </div>
    </div>
  )
}
