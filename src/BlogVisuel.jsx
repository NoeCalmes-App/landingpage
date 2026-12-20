// Le blog en plus visuel (20/12/2026).
//
// Noé : « vraiment visuel c'est mieux », avec pour modèle firstapp.fr/blog (une grande couverture par article,
// l'auteur avec sa photo, un sommaire sur le côté avec un bloc d'appel, un bouton de rendez-vous qui reste à
// l'écran), plus une fenêtre d'appel quand le lecteur a beaucoup défilé.
//
// LES COUVERTURES SONT DESSINÉES EN CODE, pas en images : un mot gris derrière, un petit objet au centre.
// Presque rien à télécharger (la page reste rapide), le même dessin sert sur une carte et en tête d'article. Elles sont décoratives (`aria-hidden`) : le titre reste le seul texte lu.
// Pour un nouvel article : ajouter une ligne à COUVERTURES ; sans ligne, il prend le dessin de son thème.
//
// Les mots et chiffres des couvertures viennent des articles eux-mêmes (aucun chiffre nouveau).
import { useEffect, useState } from 'react'
import {
  Hammer, Dumbbell, FileText, Users, HeartPulse, TrendingDown, Lightbulb, TrendingUp, MapPin, Landmark, Calculator, Wrench, Rocket, CalendarCheck, X, BookOpen,
} from 'lucide-react'
import { SiClaude, SiOpenai, SiAppstore, SiGoogleplay, SiGooglemaps, SiTrustpilot, SiInstagram, SiYoutube, SiGlide } from 'react-icons/si'
import { lienInterne } from './seo.js'
import './blog-visuel.css'

// La photo d'auteur du blog : celle que Noé a choisie le 20/12/2026 (image de sa vidéo, recadrée sur le visage).
const mePhoto = '/assets/images/profile/noe-auteur.webp'

// LES COUVERTURES, quatrième version (20/12/2026 au soir), calquée sur firstapp.fr/blog.
// Les retours de Noé, dans l'ordre : « ça fait généré, toutes la même couleur » ; « mêmes icônes, prends de vraies
// images » ; « pas en lettres partout, 2 icônes pas 10 » ; puis « c'est éclaté, pas beau ; pas d'écran
// d'application, en plus coupé ; un truc au milieu, derrière du texte ; inspire-toi vraiment de la DA de firstapp ».
//
// LA RÈGLE, pour chaque couverture, y compris celles des prochains articles :
//   - UN mot gris, court, en majuscules, droit, derrière (`mot`). À la place, trois signes (`symboles`).
//   - UN petit objet au centre, bien droit (`objet`), fait de vraies choses dès que possible :
//       logos  : un ou deux vrais logos d'outils cités dans l'article   { t: 'logos', l: [LOGOS.claude] }
//       icones : une ou deux vraies icônes d'applications de Noé        { t: 'icones', l: [APPS.smoothride] }
//       carte  : une petite carte d'interface                           { t: 'carte', i: Icone, a: 'étiquette', v: 'valeur' }
//       notif  : une notification d'application                         { t: 'notif', i: Icone, n: 'titre', x: 'texte' }
//       tuile  : une icône sur un carré de couleur (dessin par défaut d'un thème)
//   - Rien d'autre : pas de capture d'écran, pas d'étiquette, pas de rotation, jamais plus de deux logos.
// `c` est la couleur de la petite icône d'une carte ou d'une notification.
// Les chiffres viennent de l'article ; les notifications sont des exemples d'écran, pas des résultats.
// Jamais l'icône de l'application confidentielle ni celle de Calorie (règles du 09/11 et du 27/11).
const C = { violet: '#665dff', orange: '#ff6a3d', vert: '#12a36b', bleu: '#2f6bff', rose: '#ec4899', ambre: '#f5a524', noir: '#18181b', rouge: '#ef4444' }

const LOGOS = {
  claude: { i: SiClaude, c: '#d97757' },
  openai: { i: SiOpenai, c: '#0d0d0d' },
  appstore: { i: SiAppstore, c: '#0d96f6' },
  googleplay: { i: SiGoogleplay, c: '#34a853' },
  maps: { i: SiGooglemaps, c: '#4285f4' },
  trustpilot: { i: SiTrustpilot, c: '#00b67a' },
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
  'creer-application-web-avec-claude': { mot: 'WEB', objet: { t: 'logos', l: [LOGOS.claude] } },
  'ce-que-j-ai-appris-20-applications': { mot: '+20', objet: { t: 'icones', l: [APPS.smoothride, APPS.bailora] } },
  'application-mobile-artisan': { c: C.orange, mot: 'ARTISAN', objet: { t: 'carte', i: Hammer, a: 'Devis fait sur place', v: 'Envoyé' } },
  'application-mobile-pour-entreprise': { c: C.bleu, mot: 'ÉQUIPE', objet: { t: 'notif', i: Users, n: 'Nouvelle demande', x: 'Envoyée à ton équipe' } },
  'application-mobile-salle-de-sport': { c: C.vert, mot: 'SPORT', objet: { t: 'notif', i: Dumbbell, n: 'Ta séance de ce soir', x: 'Rappel envoyé à tes adhérents' } },
  'cahier-des-charges-application-mobile': { c: C.bleu, mot: 'CAHIER', objet: { t: 'carte', i: FileText, a: 'Cahier des charges', v: '1 page' } },
  'combien-de-temps-creer-application-mobile': { c: C.orange, mot: 'DÉLAI', objet: { t: 'carte', i: CalendarCheck, a: 'Mise en ligne', v: '1 à 2 mois' } },
  'application-avec-ia-rentable': { mot: 'MARGE', objet: { t: 'logos', l: [LOGOS.openai, LOGOS.claude] } },
  'combien-de-clients-pour-rentabiliser-application': { c: C.vert, mot: 'CLIENTS', objet: { t: 'carte', i: Users, a: 'Ce que tu touches', v: '70 %' } },
  'application-mobile-avec-claude': { mot: 'MOBILE', objet: { t: 'logos', l: [LOGOS.claude, LOGOS.appstore] } },
  'lovable-base44-application-mobile': { mot: 'LOVABLE', objet: { t: 'logos', l: [LOGOS.appstore] } },
  'creer-application-sans-savoir-coder': { mot: 'NO-CODE', objet: { t: 'logos', l: [LOGOS.glide, LOGOS.openai] } },
  'application-audience-revenus-recurrents': { mot: 'AUDIENCE', objet: { t: 'logos', l: [LOGOS.instagram, LOGOS.youtube] } },
  'application-mobile-coach-formateur': { c: C.rose, mot: 'COACH', objet: { t: 'notif', i: HeartPulse, n: 'Programme du jour', x: 'Ta séance t’attend' } },
  'creer-application-avec-ia': { mot: 'IA', objet: { t: 'logos', l: [LOGOS.openai] } },
  'pourquoi-applications-ne-rapportent-rien': { c: C.rouge, mot: '90 %', objet: { t: 'carte', i: TrendingDown, a: 'Revenus du mois', v: '0 €' } },
  'idee-application-business-rentable': { c: C.ambre, mot: 'IDÉE', objet: { t: 'notif', i: Lightbulb, n: 'Premier abonné', x: 'Ton idée a trouvé un client' } },
  'application-par-abonnement': { mot: 'ABONNEMENT', objet: { t: 'icones', l: [APPS.plouff] } },
  'modele-economique-application-mobile': { symboles: ['€', '%', '+'], objet: { t: 'logos', l: [LOGOS.appstore, LOGOS.googleplay] } },
  'combien-rapporte-application-mobile': { c: C.vert, mot: '/MOIS', objet: { t: 'notif', i: TrendingUp, n: 'Nouveau paiement', x: 'Abonnement mensuel' } },
  'rentabiliser-application-mobile': { mot: 'REVENUS', objet: { t: 'icones', l: [APPS.wakeup] } },
  'creation-application-mobile-toulouse': { mot: 'TOULOUSE', objet: { t: 'logos', l: [LOGOS.maps] } },
  'application-mobile-meilleur-investissement': { c: C.noir, mot: 'ACTIF', objet: { t: 'carte', i: Landmark, a: 'Ton application', v: 'Un actif' } },
  'combien-coute-application-mobile': { c: C.violet, mot: 'PRIX', objet: { t: 'carte', i: Calculator, a: 'Ton devis', v: '10 000 €' } },
  'creer-application-mobile-guide': { mot: 'ÉTAPES', objet: { t: 'logos', l: [LOGOS.appstore, LOGOS.googleplay] } },
  'reprendre-application-mobile-existante': { c: C.orange, mot: 'AUDIT', objet: { t: 'carte', i: Wrench, a: 'Audit du code', v: 'Récupérable ?' } },
  'faire-evoluer-application-mobile': { mot: 'V2', objet: { t: 'icones', l: [APPS.smoothride] } },
  'mvp-application-mobile': { c: C.orange, mot: 'MVP', objet: { t: 'carte', i: Rocket, a: 'Première version', v: 'En ligne' } },
  'choisir-expert-application-mobile': { mot: 'EXPERT', objet: { t: 'logos', l: [LOGOS.trustpilot] } },
}

const COUVERTURES_THEME = {
  'Monétisation': { c: C.vert, mot: 'REVENUS', objet: { t: 'tuile', i: TrendingUp } },
  'Budget': { c: C.violet, mot: 'PRIX', objet: { t: 'tuile', i: Calculator } },
  'Créer': { c: C.orange, mot: 'IDÉE', objet: { t: 'tuile', i: Rocket } },
  'Ton activité': { c: C.bleu, mot: 'CLIENTS', objet: { t: 'tuile', i: Users } },
  'Reprendre': { c: C.orange, mot: 'AUDIT', objet: { t: 'tuile', i: Wrench } },
  'Toulouse': { c: C.rose, mot: 'TOULOUSE', objet: { t: 'tuile', i: MapPin } },
}

const COUVERTURE_DEFAUT = { c: C.violet, mot: 'GUIDE', objet: { t: 'tuile', i: BookOpen } }

// La taille du mot : il occupe la largeur de la couverture, quel que soit son nombre de lettres (chasse fixe,
// chaque lettre fait environ 0,6 fois la taille). Un mot très court est plafonné pour ne pas déborder en hauteur.
const tailleMot = (mot) => Math.min(30, 140 / Math.max(mot.length, 1)).toFixed(1)

function ObjetCouverture({ objet }) {
  if (objet.t === 'logos') {
    return (
      <span className="couv-logos" style={{ '--t': objet.l.length > 1 ? 14 : 16 }}>
        {objet.l.map((logo, n) => {
          const Logo = logo.i
          return <span key={n}><Logo style={{ color: logo.c }} /></span>
        })}
      </span>
    )
  }
  if (objet.t === 'icones') {
    return (
      <span className="couv-logos" style={{ '--t': objet.l.length > 1 ? 14 : 16 }}>
        {objet.l.map((src) => <span key={src}><img src={src} alt="" width="120" height="120" loading="lazy" decoding="async" /></span>)}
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
  return (
    <div className={`couv ${grande ? 'couv-large' : ''} ${c.symboles ? 'couv-a-symboles' : ''} ${className}`} style={c.c ? { '--c': c.c } : undefined} aria-hidden="true">
      {c.symboles
        ? c.symboles.map((signe, i) => <span key={i} className={`couv-symbole couv-symbole-${i + 1}`}>{signe}</span>)
        : c.mot && <span className="couv-mot" style={{ '--l': tailleMot(c.mot) }}>{c.mot}</span>}
      <span className="couv-objet"><ObjetCouverture objet={c.objet} /></span>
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

// LA BARRE DU HAUT QUI SE CACHE (Noé, 20/12/2026) : elle glisse hors de l'écran quand on descend, pour laisser la
// place à la lecture, et revient dès qu'on remonte un peu. Toujours visible en haut de page.
export function useBarreCachee() {
  const [cachee, setCachee] = useState(false)

  useEffect(() => {
    let dernier = window.scrollY
    const surDefilement = () => {
      const y = window.scrollY
      const ecart = y - dernier
      if (y < 120) setCachee(false)
      else if (ecart > 6) setCachee(true)
      else if (ecart < -6) setCachee(false)
      if (Math.abs(ecart) > 6 || y < 120) dernier = y
    }
    window.addEventListener('scroll', surDefilement, { passive: true })
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])

  return cachee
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
