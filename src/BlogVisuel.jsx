// Le blog en plus visuel (20/12/2026).
//
// Noé : « vraiment visuel c'est mieux », avec pour modèle firstapp.fr/blog (une grande couverture par article,
// l'auteur avec sa photo, un sommaire sur le côté avec un bloc d'appel, un bouton de rendez-vous qui reste à
// l'écran), plus une fenêtre d'appel quand le lecteur a beaucoup défilé.
//
// LES COUVERTURES SONT DESSINÉES EN CODE, pas en images : trois mots fantômes, un objet de couleur, une pastille.
// Rien à télécharger (la page reste rapide), le même dessin sert sur une carte et en tête d'article, et il suit
// les couleurs du site. Elles sont décoratives (`aria-hidden`) : le titre reste le seul texte lu.
// Pour un nouvel article : ajouter une ligne à COUVERTURES ; sans ligne, il prend le dessin de son thème.
//
// Les mots et chiffres des couvertures viennent des articles eux-mêmes (aucun chiffre nouveau).
import { useEffect, useState } from 'react'
import {
  Bot, Award, Hammer, Building2, Dumbbell, FileText, Timer, Sparkles, Users, Wand2, Puzzle, Repeat, HeartPulse,
  Cpu, TrendingDown, Lightbulb, PieChart, TrendingUp, Coins, MapPin, Landmark, Calculator, ListChecks, Wrench,
  RefreshCw, Rocket, UserCheck, CalendarCheck, X, BookOpen,
} from 'lucide-react'
import './blog-visuel.css'

const mePhoto = '/assets/images/profile/me.webp'

const COUVERTURES = {
  'creer-application-web-avec-claude': { mots: ['CLAUDE', 'WEB', '€ ?'], icone: Bot, pastille: 'La pire erreur' },
  'ce-que-j-ai-appris-20-applications': { mots: ['20', 'APPS', '1,3 M'], icone: Award, pastille: 'Retour d’expérience' },
  'application-mobile-artisan': { mots: ['DEVIS', 'CHANTIER', '€'], icone: Hammer, pastille: 'Utile ou pas ?' },
  'application-mobile-pour-entreprise': { mots: ['ÉQUIPE', 'CLIENTS', '?'], icone: Building2, pastille: '4 cas' },
  'application-mobile-salle-de-sport': { mots: ['200', 'ADHÉRENTS', 'ABO'], icone: Dumbbell, pastille: 'Le calcul' },
  'cahier-des-charges-application-mobile': { mots: ['1 PAGE', 'CDC', 'OK'], icone: FileText, pastille: 'Le modèle' },
  'combien-de-temps-creer-application-mobile': { mots: ['2 MOIS', 'DÉLAI', '1 MOIS'], icone: Timer, pastille: 'Mobile ou web' },
  'application-avec-ia-rentable': { mots: ['IA', 'MARGE', '€'], icone: Sparkles, pastille: 'Rentable ?' },
  'combien-de-clients-pour-rentabiliser-application': { mots: ['CLIENTS', '70 %', '€'], icone: Users, pastille: 'Le calcul' },
  'application-mobile-avec-claude': { mots: ['CLAUDE', 'STORE', 'CODE'], icone: Bot, pastille: 'Et après ?' },
  'lovable-base44-application-mobile': { mots: ['LOVABLE', 'BASE44', 'STORE'], icone: Wand2, pastille: 'Mobile ?' },
  'creer-application-sans-savoir-coder': { mots: ['NO-CODE', 'IA', 'EXPERT'], icone: Puzzle, pastille: '3 options' },
  'application-audience-revenus-recurrents': { mots: ['AUDIENCE', 'ABONNÉS', '€'], icone: Repeat, pastille: 'Chaque mois' },
  'application-mobile-coach-formateur': { mots: ['COACH', 'SÉANCES', '/MOIS'], icone: HeartPulse, pastille: 'Ton expertise' },
  'creer-application-avec-ia': { mots: ['IA', 'CODE', '€ ?'], icone: Cpu, pastille: 'La pire idée' },
  'pourquoi-applications-ne-rapportent-rien': { mots: ['90 %', '0 €', '?'], icone: TrendingDown, pastille: '6 raisons' },
  'idee-application-business-rentable': { mots: ['IDÉE', 'CLIENTS', '€'], icone: Lightbulb, pastille: 'En 6 étapes' },
  'application-par-abonnement': { mots: ['/MOIS', 'ABO', '€'], icone: Repeat, pastille: 'Abonnement' },
  'modele-economique-application-mobile': { mots: ['FREEMIUM', 'ABO', 'PUB'], icone: PieChart, pastille: 'Lequel choisir' },
  'combien-rapporte-application-mobile': { mots: ['€', 'REVENUS', '/MOIS'], icone: TrendingUp, pastille: 'Les vrais chiffres' },
  'rentabiliser-application-mobile': { mots: ['€', 'RENTABLE', 'ABO'], icone: Coins, pastille: '4 modèles' },
  'creation-application-mobile-toulouse': { mots: ['TOULOUSE', '31', 'APP'], icone: MapPin, pastille: 'Occitanie' },
  'application-mobile-meilleur-investissement': { mots: ['ACTIF', '€', '2026'], icone: Landmark, pastille: 'Investissement' },
  'combien-coute-application-mobile': { mots: ['PRIX', 'DEVIS', '€'], icone: Calculator, pastille: 'Autour de 10 000 €' },
  'creer-application-mobile-guide': { mots: ['7', 'ÉTAPES', 'GO'], icone: ListChecks, pastille: 'Dans le bon ordre' },
  'reprendre-application-mobile-existante': { mots: ['AUDIT', 'CODE', 'V2'], icone: Wrench, pastille: 'Reprise' },
  'faire-evoluer-application-mobile': { mots: ['V2', 'REFONTE', '+'], icone: RefreshCw, pastille: 'Évoluer ou refondre' },
  'mvp-application-mobile': { mots: ['MVP', 'V1', 'GO'], icone: Rocket, pastille: '1 à 2 mois' },
  'choisir-expert-application-mobile': { mots: ['AGENCE', 'EXPERT', '?'], icone: UserCheck, pastille: 'Les questions' },
}

const COUVERTURES_THEME = {
  'Monétisation': { mots: ['€', 'REVENUS', '/MOIS'], icone: TrendingUp },
  'Budget': { mots: ['PRIX', 'DEVIS', '€'], icone: Calculator },
  'Créer': { mots: ['IDÉE', 'APP', 'GO'], icone: Rocket },
  'Ton activité': { mots: ['CLIENTS', 'MÉTIER', 'APP'], icone: Users },
  'Reprendre': { mots: ['AUDIT', 'CODE', 'V2'], icone: Wrench },
  'Toulouse': { mots: ['TOULOUSE', '31', 'APP'], icone: MapPin },
}

const COUVERTURE_DEFAUT = { mots: ['APP', 'GUIDE', '€'], icone: BookOpen }

// Un mot court s'affiche en très grand, un mot long plus petit : il reste entier dans le cadre.
const tailleMot = (mot) => Math.min(15, 68 / Math.max(mot.length, 1)).toFixed(1)

// La disposition (trois variantes) dépend du slug : elle ne change pas d'un affichage à l'autre.
const variante = (slug) => [...slug].reduce((s, c) => s + c.charCodeAt(0), 0) % 3

export function CouvertureArticle({ article, grande = false, className = '' }) {
  const c = COUVERTURES[article.slug] || COUVERTURES_THEME[article.categorie] || COUVERTURE_DEFAUT
  const Icone = c.icone
  return (
    <div className={`couv couv-v${variante(article.slug)} ${grande ? 'couv-large' : ''} ${className}`} aria-hidden="true">
      {c.mots.map((mot, i) => (
        <span key={i} className={`couv-mot couv-mot-${i + 1}`} style={{ '--l': tailleMot(mot) }}>{mot}</span>
      ))}
      <span className="couv-objet"><Icone strokeWidth={2.1} /></span>
      {c.pastille && <span className="couv-pastille">{c.pastille}</span>}
    </div>
  )
}

const dateLongue = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
export const dateCourte = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })

// « Écrit par Noé Calmes », avec sa photo, sous le titre de l'article (Noé, 20/12/2026).
export function SignatureAuteur({ date, dateMaj, readTime }) {
  return (
    <div className="flex items-center gap-3.5 mb-8">
      <img
        src={mePhoto}
        alt="Noé Calmes"
        width="48"
        height="48"
        className="w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-white shadow-[0_2px_10px_rgba(3,52,117,0.12)]"
      />
      <div className="min-w-0">
        <p className="text-[0.93rem] leading-tight text-grey">
          Écrit par <strong className="text-text font-semibold">Noé Calmes</strong>
          <span className="hidden sm:inline"> · plus de 20 applications publiées</span>
        </p>
        <p className="mt-1.5 text-[0.8rem] leading-snug text-grey">
          <time dateTime={date}>{dateLongue(date)}</time>
          {dateMaj && (
            <> · mis à jour le <time dateTime={dateMaj}>{dateLongue(dateMaj)}</time></>
          )}
          {' · '}{readTime} de lecture
        </p>
      </div>
    </div>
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
