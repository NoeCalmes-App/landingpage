// Le blog en plus visuel (20/12/2026).
//
// Noé : « vraiment visuel c'est mieux », avec pour modèle firstapp.fr/blog (une grande couverture par article,
// l'auteur avec sa photo, un sommaire sur le côté avec un bloc d'appel, un bouton de rendez-vous qui reste à
// l'écran), plus une fenêtre d'appel quand le lecteur a beaucoup défilé.
//
// LES COUVERTURES SONT DESSINÉES EN CODE, pas en images : deux mots fantômes, un objet propre à l'article, une pastille.
// Rien à télécharger (la page reste rapide), le même dessin sert sur une carte et en tête d'article, et il suit
// les couleurs du site. Elles sont décoratives (`aria-hidden`) : le titre reste le seul texte lu.
// Pour un nouvel article : ajouter une ligne à COUVERTURES ; sans ligne, il prend le dessin de son thème.
//
// Les mots et chiffres des couvertures viennent des articles eux-mêmes (aucun chiffre nouveau).
import { useEffect, useState } from 'react'
import {
  Hammer, Dumbbell, FileText, Users, HeartPulse, TrendingDown, Lightbulb, TrendingUp, MapPin, Landmark, Calculator, Wrench, Rocket, CalendarCheck, X, BookOpen,
} from 'lucide-react'
import { SiClaude, SiOpenai, SiGooglegemini, SiAppstore, SiGoogleplay, SiGooglemaps, SiTrustpilot, SiStripe, SiInstagram, SiYoutube, SiGlide } from 'react-icons/si'
import { lienInterne } from './seo.js'
import './blog-visuel.css'

// La photo d'auteur du blog : celle que Noé a choisie le 20/12/2026 (image de sa vidéo, recadrée sur le visage).
const mePhoto = '/assets/images/profile/noe-auteur.webp'

// LES COUVERTURES, version du 20/12/2026 au soir. Noé a trouvé la première version « générée » : toutes violettes,
// toutes pareilles, puis les icônes génériques « toujours IA ». Comme sur firstapp.fr : un fond gris neutre, deux
// mots fantômes, et UN objet propre à l'article, fait de VRAIES choses dès que c'est possible :
//   logos   : les vrais logos des outils dont parle l'article   { t: 'logos', l: [LOGOS.claude, …] }
//   icones  : les vraies icônes des applications de Noé          { t: 'icones', l: [APPS.smoothride, …] }
//   capture : un vrai écran d'une application de Noé             { t: 'capture', img: 'plouff-abonnement' }
//   carte   : une petite carte d'interface                       { t: 'carte', i: Icone, a: 'étiquette', v: 'valeur' }
//   notif   : une notification d'application                     { t: 'notif', i: Icone, n: 'titre', x: 'texte' }
//   tuile   : une icône sur un carré de couleur (dessin par défaut d'un thème, à éviter pour un article)
// `c` est la couleur de l'article (carte, notification, pastille), `mots` les deux mots fantômes.
// Les chiffres viennent de l'article ; les notifications sont des exemples d'écran, pas des résultats.
// Les captures sont dans public/assets/images/blog/ (300 px de large, le haut de l'écran).
// Jamais l'icône ni la capture de l'application confidentielle, ni celles de Calorie (règles du 09/11 et du 27/11).
const C = { violet: '#665dff', orange: '#ff6a3d', vert: '#12a36b', bleu: '#2f6bff', rose: '#ec4899', ambre: '#f5a524', noir: '#18181b', rouge: '#ef4444', claude: '#d97757' }

const LOGOS = {
  claude: { i: SiClaude, c: '#d97757' },
  openai: { i: SiOpenai, c: '#0d0d0d' },
  gemini: { i: SiGooglegemini, c: '#4e82ee' },
  appstore: { i: SiAppstore, c: '#0d96f6' },
  googleplay: { i: SiGoogleplay, c: '#34a853' },
  maps: { i: SiGooglemaps, c: '#4285f4' },
  trustpilot: { i: SiTrustpilot, c: '#00b67a' },
  stripe: { i: SiStripe, c: '#635bff' },
  instagram: { i: SiInstagram, c: '#e4405f' },
  youtube: { i: SiYoutube, c: '#ff0000' },
  glide: { i: SiGlide, c: '#0d0d0d' },
}

const APPS = {
  smoothride: '/assets/images/apps/smoothride.svg',
  bailora: '/assets/images/apps/bailora.webp',
  wakeup: '/assets/images/app-icons/wackupalarme.webp',
  plouff: '/assets/images/app-icons/plouffhabitudes.webp',
}

const COUVERTURES = {
  'creer-application-web-avec-claude': { c: C.claude, mots: ['WEB', 'CODE'], objet: { t: 'logos', l: [LOGOS.claude] }, pastille: 'La pire erreur' },
  'ce-que-j-ai-appris-20-applications': { c: C.violet, mots: ['+20', 'APPS'], objet: { t: 'icones', l: [APPS.smoothride, APPS.bailora, APPS.wakeup, APPS.plouff] }, pastille: 'Ce que j’ai appris' },
  'application-mobile-artisan': { c: C.orange, mots: ['DEVIS', 'CHANTIER'], objet: { t: 'carte', i: Hammer, a: 'Devis fait sur place', v: 'Envoyé' }, pastille: 'Utile ou pas ?' },
  'application-mobile-pour-entreprise': { c: C.bleu, mots: ['ÉQUIPE', 'CLIENTS'], objet: { t: 'logos', l: [LOGOS.appstore, LOGOS.googleplay] }, pastille: 'Ou sur ordinateur ?' },
  'application-mobile-salle-de-sport': { c: C.vert, mots: ['200', 'ADHÉRENTS'], objet: { t: 'notif', i: Dumbbell, n: 'Ta séance de ce soir', x: 'Rappel envoyé à tes adhérents' }, pastille: 'Le calcul' },
  'cahier-des-charges-application-mobile': { c: C.bleu, mots: ['CDC', 'OK'], objet: { t: 'carte', i: FileText, a: 'Cahier des charges', v: '1 page' }, pastille: 'Le modèle' },
  'combien-de-temps-creer-application-mobile': { c: C.orange, mots: ['DÉLAI', '2 MOIS'], objet: { t: 'logos', l: [LOGOS.appstore, LOGOS.googleplay] }, pastille: 'Environ 2 mois' },
  'application-avec-ia-rentable': { c: C.violet, mots: ['IA', 'MARGE'], objet: { t: 'logos', l: [LOGOS.openai, LOGOS.claude, LOGOS.gemini] }, pastille: 'Rentable ?' },
  'combien-de-clients-pour-rentabiliser-application': { c: C.vert, mots: ['CLIENTS', '€'], objet: { t: 'carte', i: Users, a: 'Ce que tu touches', v: '70 %' }, pastille: 'Le calcul' },
  'application-mobile-avec-claude': { c: C.claude, mots: ['STORE', 'CODE'], objet: { t: 'logos', l: [LOGOS.claude, LOGOS.appstore] }, pastille: 'Et après ?' },
  'lovable-base44-application-mobile': { c: C.rose, mots: ['LOVABLE', 'BASE44'], objet: { t: 'logos', l: [LOGOS.appstore] }, pastille: 'Sur l’App Store ?' },
  'creer-application-sans-savoir-coder': { c: C.bleu, mots: ['NO-CODE', 'IA'], objet: { t: 'logos', l: [LOGOS.glide, LOGOS.openai] }, pastille: '3 options' },
  'application-audience-revenus-recurrents': { c: C.rose, mots: ['AUDIENCE', '/MOIS'], objet: { t: 'logos', l: [LOGOS.instagram, LOGOS.youtube] }, pastille: 'Chaque mois' },
  'application-mobile-coach-formateur': { c: C.rose, mots: ['COACH', '/MOIS'], objet: { t: 'notif', i: HeartPulse, n: 'Programme du jour', x: 'Ta séance t’attend' }, pastille: 'Ton expertise' },
  'creer-application-avec-ia': { c: C.noir, mots: ['IA', '€ ?'], objet: { t: 'logos', l: [LOGOS.openai, LOGOS.claude] }, pastille: 'La pire idée' },
  'pourquoi-applications-ne-rapportent-rien': { c: C.rouge, mots: ['90 %', '?'], objet: { t: 'carte', i: TrendingDown, a: 'Revenus du mois', v: '0 €' }, pastille: '6 raisons' },
  'idee-application-business-rentable': { c: C.ambre, mots: ['IDÉE', '€'], objet: { t: 'notif', i: Lightbulb, n: 'Premier abonné', x: 'Ton idée a trouvé un client' }, pastille: 'En 6 étapes' },
  'application-par-abonnement': { c: C.violet, mots: ['/MOIS', 'ABO'], objet: { t: 'capture', img: 'plouff-abonnement' }, pastille: 'L’écran d’abonnement' },
  'modele-economique-application-mobile': { c: C.bleu, mots: ['FREEMIUM', 'ABO'], objet: { t: 'logos', l: [LOGOS.appstore, LOGOS.googleplay] }, pastille: 'Lequel choisir' },
  'combien-rapporte-application-mobile': { c: C.vert, mots: ['€', '/MOIS'], objet: { t: 'notif', i: TrendingUp, n: 'Nouveau paiement', x: 'Abonnement mensuel' }, pastille: 'Les vrais chiffres' },
  'rentabiliser-application-mobile': { c: C.ambre, mots: ['RENTABLE', '€'], objet: { t: 'capture', img: 'plouff-habitudes' }, pastille: '4 modèles' },
  'creation-application-mobile-toulouse': { c: C.rose, mots: ['TOULOUSE', '31'], objet: { t: 'logos', l: [LOGOS.maps] }, pastille: 'Occitanie' },
  'application-mobile-meilleur-investissement': { c: C.noir, mots: ['ACTIF', '2026'], objet: { t: 'carte', i: Landmark, a: 'Ton application', v: 'Un actif' }, pastille: 'Investissement' },
  'combien-coute-application-mobile': { c: C.violet, mots: ['PRIX', '€'], objet: { t: 'carte', i: Calculator, a: 'Ton devis', v: '10 000 €' }, pastille: 'Prix fixe' },
  'creer-application-mobile-guide': { c: C.bleu, mots: ['7', 'ÉTAPES'], objet: { t: 'capture', img: 'bailora-accueil' }, pastille: 'Dans le bon ordre' },
  'reprendre-application-mobile-existante': { c: C.orange, mots: ['AUDIT', 'CODE'], objet: { t: 'carte', i: Wrench, a: 'Audit du code', v: 'Récupérable ?' }, pastille: 'Reprise' },
  'faire-evoluer-application-mobile': { c: C.vert, mots: ['V2', 'REFONTE'], objet: { t: 'capture', img: 'smoothride-navigation' }, pastille: 'Évoluer ou refondre' },
  'mvp-application-mobile': { c: C.orange, mots: ['MVP', 'V1'], objet: { t: 'capture', img: 'wakeup-alarme' }, pastille: '1 à 2 mois' },
  'choisir-expert-application-mobile': { c: C.vert, mots: ['AGENCE', 'EXPERT'], objet: { t: 'logos', l: [LOGOS.trustpilot] }, pastille: 'Les questions à poser' },
}

const COUVERTURES_THEME = {
  'Monétisation': { c: C.vert, mots: ['€', '/MOIS'], objet: { t: 'tuile', i: TrendingUp } },
  'Budget': { c: C.violet, mots: ['PRIX', '€'], objet: { t: 'tuile', i: Calculator } },
  'Créer': { c: C.orange, mots: ['IDÉE', 'APP'], objet: { t: 'tuile', i: Rocket } },
  'Ton activité': { c: C.bleu, mots: ['CLIENTS', 'APP'], objet: { t: 'tuile', i: Users } },
  'Reprendre': { c: C.orange, mots: ['AUDIT', 'CODE'], objet: { t: 'tuile', i: Wrench } },
  'Toulouse': { c: C.rose, mots: ['TOULOUSE', '31'], objet: { t: 'tuile', i: MapPin } },
}

const COUVERTURE_DEFAUT = { c: C.violet, mots: ['APP', 'GUIDE'], objet: { t: 'tuile', i: BookOpen } }

// Un mot court s'affiche en très grand, un mot long plus petit : il reste entier dans le cadre.
const tailleMot = (mot) => Math.min(19, 62 / Math.max(mot.length, 1)).toFixed(1)

// La disposition (trois variantes) dépend du slug : elle ne change pas d'un affichage à l'autre.
const variante = (slug) => [...slug].reduce((s, c) => s + c.charCodeAt(0), 0) % 3

function ObjetCouverture({ objet }) {
  if (objet.t === 'logos') {
    return (
      <span className="couv-eventail" style={{ '--t': objet.l.length > 2 ? 15 : objet.l.length === 2 ? 17 : 19 }}>
        {objet.l.map((logo, n) => {
          const Logo = logo.i
          return <span key={n}><Logo style={{ color: logo.c }} /></span>
        })}
      </span>
    )
  }
  if (objet.t === 'icones') {
    return (
      <span className="couv-eventail" style={{ '--t': objet.l.length > 3 ? 14 : 16 }}>
        {objet.l.map((src) => <span key={src}><img src={src} alt="" width="120" height="120" loading="lazy" decoding="async" /></span>)}
      </span>
    )
  }
  if (objet.t === 'capture') {
    return (
      <span className="couv-telephone">
        <img src={`/assets/images/blog/capture-${objet.img}.webp`} alt="" width="300" height="440" loading="lazy" decoding="async" />
      </span>
    )
  }
  const Icone = objet.i
  if (objet.t === 'carte') {
    return (
      <span className="couv-carte">
        <span className="couv-carte-tete">
          <span className="couv-carte-puce"><Icone strokeWidth={2.4} /></span>
          <span className="couv-carte-etiquette">{objet.a}</span>
        </span>
        <span className="couv-carte-valeur">{objet.v}</span>
      </span>
    )
  }
  if (objet.t === 'notif') {
    return (
      <span className="couv-notif">
        <span className="couv-notif-icone"><Icone strokeWidth={2.3} /></span>
        <span>
          <span className="couv-notif-titre">{objet.n}</span>
          <span className="couv-notif-texte">{objet.x}</span>
        </span>
      </span>
    )
  }
  return (
    <span className="couv-tuile">
      <Icone strokeWidth={2.1} />
    </span>
  )
}

export function CouvertureArticle({ article, grande = false, className = '' }) {
  const c = COUVERTURES[article.slug] || COUVERTURES_THEME[article.categorie] || COUVERTURE_DEFAUT
  const capture = c.objet.t === 'capture'
  return (
    <div
      className={`couv couv-v${variante(article.slug)} ${grande ? 'couv-large' : ''} ${capture ? 'couv-a-capture' : ''} ${className}`}
      style={{ '--c': c.c }}
      aria-hidden="true"
    >
      {c.mots.map((mot, i) => (
        <span key={i} className={`couv-mot couv-mot-${i + 1}`} style={{ '--l': tailleMot(mot) }}>{mot}</span>
      ))}
      <span className={`couv-objet ${capture ? 'est-capture' : ''}`}><ObjetCouverture objet={c.objet} /></span>
      {c.pastille && <span className="couv-pastille">{c.pastille}</span>}
    </div>
  )
}

const dateLongue = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
export const dateCourte = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })

// AU-DESSUS DU TITRE : le thème, la date et le temps de lecture, en petites capitales (Noé, 20/12/2026 : « la date
// et le temps de lecture au-dessus », comme sur firstapp). Si l'article a été mis à jour, c'est cette date qu'on montre.
export function MetaHaut({ categorie, date, dateMaj, readTime }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] font-semibold tracking-[0.12em] uppercase text-grey mb-4">
      {categorie && <span className="text-brand">{categorie}</span>}
      {categorie && <span aria-hidden="true">·</span>}
      {dateMaj
        ? <span>Mis à jour le <time dateTime={dateMaj}>{dateLongue(dateMaj)}</time></span>
        : <time dateTime={date}>{dateLongue(date)}</time>}
      <span aria-hidden="true">·</span>
      <span>{readTime} de lecture</span>
    </p>
  )
}

// SOUS L'ACCROCHE : la photo et le nom, sur une seule ligne courte (Noé : la version d'avant était trop longue).
// Un clic mène à « Mon histoire » (Noé, 20/12/2026).
export function SignatureAuteur({ onNaviguer }) {
  return (
    <a
      href={lienInterne('/mon-histoire')}
      onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer('/mon-histoire') } }}
      className="group inline-flex items-center gap-3 mb-8"
    >
      <img
        src={mePhoto}
        alt="Noé Calmes"
        width="44"
        height="44"
        className="w-11 h-11 rounded-full object-cover shrink-0"
      />
      <span className="text-[0.92rem] leading-tight text-grey">
        <strong className="text-text font-semibold group-hover:text-brand transition-colors">Noé Calmes</strong> · Applications mobiles et web
      </span>
    </a>
  )
}

// La petite ligne d'auteur des cartes : photo, nom, temps de lecture.
export function AuteurCarte({ readTime, clair = false }) {
  return (
    <span className={`flex items-center gap-2 text-[0.8rem] ${clair ? 'text-white/75' : 'text-grey'}`}>
      <img src={mePhoto} alt="" width="22" height="22" loading="lazy" className="w-[22px] h-[22px] rounded-full object-cover shrink-0" />
      <span className={clair ? 'text-white font-medium' : 'text-text font-medium'}>Noé Calmes</span>
      {readTime && <span>· {readTime}</span>}
    </span>
  )
}

// Le sommaire sur le côté, sur ordinateur : il suit la lecture et montre la partie en cours.
export function SommaireLateral({ sections }) {
  const [actif, setActif] = useState(null)

  useEffect(() => {
    if (!sections.length) return undefined
    // La partie en cours : le dernier titre passé au-dessus du premier tiers de l'écran.
    const calculer = () => {
      const limite = window.innerHeight * 0.32
      let courant = null
      for (const { id } of sections) {
        const cible = document.getElementById(id)
        if (cible && cible.getBoundingClientRect().top <= limite) courant = id
      }
      setActif(courant)
    }
    calculer()
    window.addEventListener('scroll', calculer, { passive: true })
    window.addEventListener('resize', calculer)
    return () => {
      window.removeEventListener('scroll', calculer)
      window.removeEventListener('resize', calculer)
    }
  }, [sections])

  if (sections.length < 3) return null

  return (
    <nav aria-label="Sommaire de l'article" className="min-h-0 flex flex-col">
      <p className="shrink-0 text-grey text-[0.72rem] font-bold tracking-widest uppercase mb-3">Sommaire</p>
      <ol className="min-h-0 overflow-y-auto [scrollbar-width:thin] list-none m-0 p-0 flex flex-col gap-2 border-l border-card-border">
        {sections.map(({ id, texte }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className={`block -ml-px pl-3.5 border-l-2 text-[0.82rem] leading-snug transition-colors ${
                actif === id ? 'border-brand text-text font-semibold' : 'border-transparent text-grey hover:text-brand'
              }`}
            >
              {texte}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

// Le bloc d'appel du côté : toujours visible pendant la lecture, sur ordinateur.
export function CarteAppel({ onBookCall }) {
  return (
    <div className="shrink-0 rounded-[20px] bg-[#0e1c3f] p-5 text-white shadow-[0_14px_40px_rgba(3,52,117,0.18)]">
      <div className="flex items-center gap-2.5 mb-3">
        <img src={mePhoto} alt="" width="34" height="34" loading="lazy" className="w-[34px] h-[34px] rounded-full object-cover ring-2 ring-white/25" />
        <span className="text-white/70 text-[0.78rem] leading-tight">Noé Calmes<br />te répond lui-même</span>
      </div>
      <p className="font-heading text-[1.08rem] font-bold leading-[1.2] tracking-tight mb-1.5">Tu as un projet d&apos;application ?</p>
      <p className="text-white/70 text-[0.83rem] leading-relaxed mb-3.5">30 minutes, gratuit. Tu repars avec mes conseils et une fourchette de prix.</p>
      <button
        type="button"
        onClick={onBookCall}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0e1c3f] font-semibold text-[0.88rem] px-5 py-3 cursor-pointer hover:bg-white/90 transition-colors"
      >
        <CalendarCheck className="w-[17px] h-[17px]" aria-hidden="true" />
        Réserver mon appel gratuit
      </button>
    </div>
  )
}

// LE BOUTON D'APPEL QUI RESTE À L'ÉCRAN, ET LA FENÊTRE AU DÉFILEMENT.
//
// Le bouton apparaît après 600 px de défilement, en bas à droite. La fenêtre s'ouvre une seule fois par visite,
// quand le lecteur a passé 55 % de la page : il a lu, c'est le moment de lui proposer l'appel. Elle ne bloque pas
// la lecture (petite carte en bas, pas un écran plein), se ferme par la croix ou Échap, et ne revient pas dans la
// même visite (sessionStorage). Google pénalise les fenêtres qui couvrent la page à l'arrivée, pas celles-ci.
const CLE_FENETRE = 'nc-fenetre-appel'

const dejaVue = () => {
  try { return window.sessionStorage.getItem(CLE_FENETRE) === '1' } catch { return false }
}
const noterVue = () => {
  try { window.sessionStorage.setItem(CLE_FENETRE, '1') } catch { /* navigation privée : la fenêtre pourra revenir */ }
}

export function AppelFlottant({ onBookCall, seuil = 0.55, boutonSurGrandEcran = true }) {
  const [boutonVisible, setBoutonVisible] = useState(false)
  const [fenetre, setFenetre] = useState(false)

  useEffect(() => {
    const surDefilement = () => {
      setBoutonVisible(window.scrollY > 600)
      const hauteur = document.documentElement.scrollHeight - window.innerHeight
      // Sur une page courte, la fenêtre s'ouvrirait presque tout de suite : on ne la montre pas.
      if (hauteur < window.innerHeight * 1.5) return
      if (window.scrollY / hauteur >= seuil && !dejaVue()) {
        noterVue()
        setFenetre(true)
      }
    }
    surDefilement()
    window.addEventListener('scroll', surDefilement, { passive: true })
    return () => window.removeEventListener('scroll', surDefilement)
  }, [seuil])

  useEffect(() => {
    if (!fenetre) return undefined
    const surTouche = (e) => { if (e.key === 'Escape') setFenetre(false) }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [fenetre])

  const reserver = (e) => {
    setFenetre(false)
    noterVue()
    onBookCall?.(e)
  }

  return (
    <>
      <button
        type="button"
        onClick={reserver}
        tabIndex={boutonVisible && !fenetre ? 0 : -1}
        className={`appel-pastille ${boutonVisible && !fenetre ? 'est-visible' : ''} ${boutonSurGrandEcran ? '' : 'lg:hidden'} fixed right-4 bottom-5 md:right-6 md:bottom-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#0e1c3f] text-white font-semibold text-[0.86rem] md:text-[0.9rem] pl-4 pr-5 py-3 md:py-3.5 cursor-pointer shadow-[0_10px_30px_rgba(3,52,117,0.28)] hover:bg-[#15275a] transition-colors`}
      >
        <CalendarCheck className="w-[18px] h-[18px]" aria-hidden="true" />
        <span className="sm:hidden">Appel gratuit</span>
        <span className="hidden sm:inline">Réserver mon appel gratuit</span>
      </button>

      <div
        role="dialog"
        aria-label="Réserver un appel avec Noé"
        aria-hidden={!fenetre}
        className={`appel-fenetre ${fenetre ? 'est-ouverte' : ''} fixed z-50 left-3 right-3 bottom-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[23.5rem] rounded-[22px] bg-surface border border-card-border p-5 sm:p-6 shadow-[0_24px_70px_rgba(3,52,117,0.22)]`}
      >
        <button
          type="button"
          onClick={() => setFenetre(false)}
          tabIndex={fenetre ? 0 : -1}
          aria-label="Fermer"
          className="absolute right-3 top-3 w-9 h-9 rounded-full flex items-center justify-center text-grey hover:text-text hover:bg-card cursor-pointer transition-colors"
        >
          <X className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-3 mb-3.5 pr-9">
          <img src={mePhoto} alt="Noé Calmes" width="46" height="46" loading="lazy" className="w-[46px] h-[46px] rounded-full object-cover shrink-0" />
          <p className="text-[0.82rem] leading-snug text-grey"><strong className="block text-text text-[0.92rem] font-semibold">Noé Calmes</strong>C&apos;est moi qui te réponds.</p>
        </div>
        <p className="font-heading text-text text-[1.18rem] font-bold leading-[1.2] tracking-tight mb-2">Tu as un projet d&apos;application ?</p>
        <p className="text-[#4b5a70] text-[0.88rem] leading-relaxed mb-4">On en parle 30 minutes, gratuitement. Tu repars avec mes conseils et une fourchette de prix.</p>
        <button
          type="button"
          onClick={reserver}
          tabIndex={fenetre ? 0 : -1}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand text-surface font-semibold text-[0.92rem] px-5 py-3.5 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <CalendarCheck className="w-[18px] h-[18px]" aria-hidden="true" />
          Réserver mon appel gratuit
        </button>
        <p className="mt-3 text-center text-grey text-[0.76rem]">Je prends un seul nouveau projet par mois.</p>
      </div>
    </>
  )
}
