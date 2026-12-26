import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import {
  ArrowRight,
  Bell,
  Building2,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarOff,
  CalendarPlus,
  CameraOff,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  Clock3,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Flag,
  Globe,
  House,
  Info,
  Landmark,
  LayoutDashboard,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Minus,
  Monitor,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Ticket,
  Trash2,
  Trees,
  TriangleAlert,
  UserRound,
  Users,
  WifiOff,
  X,
} from 'lucide-react'
import './nalyko-mockups.css'
import StatusBarIcons from './StatusBarIcons'
import { TelechargerTout } from './maquette-commun/Telechargement.jsx'
import { useTelechargerEcran } from './maquette-commun/capture.js'

// ============================================================
// NALYKO, MAQUETTE V2 · application mobile et site web · APP-2026-209
// Charte « Lagon et corail » en clair. Briefs validés par Noé : le mobile
// le 21/12/2026, le site le 22/12/2026.
// Les 20 écrans mobiles du cahier, leurs états, les éléments du modèle.
// Puis les 23 pages du site, en ordinateur et en téléphone (« LE SITE WEB »).
// Guide : nowork/documentation/guides/creation-maquette-v2.md
// Base : architecture de BailoraMockups.jsx (cadre, FLOWS, goTo).
//
// Ajouts hors cahier acceptés par Noé le 21/12/2026, sans développement
// de plus : le lien « Vous êtes coach ? » (ouvre le site, ni prix ni
// abonnement dans l'app), « Réserver à nouveau » (un lien vers la fiche),
// les états d'un événement. Restent dehors : favoris, carte, position.
// Les avis et les notes des coachs : essayés le 21/12/2026, RETIRÉS par Noé le
// 22/12/2026 (« pas de note »). Hors cahier et hors devis de toute façon. Le
// code reste derrière l'interrupteur AVIS, éteint. La confiance se dit
// autrement : chaque fiche est vérifiée par l'équipe avant d'apparaître.
// ============================================================

const U = (id, w = 700) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80`
// Un portrait cadré sur le visage, pour les pastilles.
const VISAGE = (id) => `https://images.unsplash.com/photo-${id}?w=200&h=200&fit=crop&crop=faces&q=80`
// Les trois univers de la charte se voient : bien-être, sport, médecine douce.
const PHOTO = {
  corde: U('1548690312-e3b507d8c110', 900),
  boxe: U('1517438322307-e67111335449', 900),
  coaching: U('1571019614242-c5c5dee9f50b', 900),
  pierres: U('1600334129128-685c5582fd35', 900),
  bol: U('1593811167562-9cef47bfc4d7', 900),
  posture: U('1575052814086-f385e2e2ad1b', 900),
  souffle: U('1506126613408-eca07ce68773', 900),
  course: U('1486218119243-13883505764c', 900),
  pilates: U('1518611012118-696072aa579a', 900),
  mer: U('1544367567-0f2fcb009e0b', 900),
  run: U('1552674605-db6ffd4facb5', 900),
}
const FACE = {
  clara: VISAGE('1548142813-c348350df52b'),
  marco: VISAGE('1507003211169-0a1dd7228f2d'),
  ines: VISAGE('1508214751196-bcfd4ca60f91'),
  thomas: VISAGE('1506794778202-cad84cf45f1d'),
  hugo: VISAGE('1500648767791-00dcc994a43e'),
  sarah: VISAGE('1494790108377-be9c29b29330'),
  paul: VISAGE('1472099645785-5658abf4ff4e'),
  lea: VISAGE('1438761681033-6461ffad8d80'),
}

// Les avis des coachs. Faux : aucune note ni aucun avis dans la maquette.
const AVIS = false

const COACHS = {
  clara: { nom: 'Clara Morel', metier: 'Yoga et Pilates', univers: 'bien-etre', quartier: 'Larvotto', prix: 80, note: '4,9', avis: 32, face: FACE.clara, slots: [['Auj.', '18:00'], ['Auj.', '19:30'], ['Dem.', '9:00']] },
  marco: { nom: 'Marco Valenti', metier: 'Coach sportif, course à pied', univers: 'sport', quartier: 'Fontvieille', prix: 90, note: '4,8', avis: 21, face: FACE.marco, slots: [['Dem.', '7:30'], ['Dem.', '12:30'], ['Jeu.', '18:00']] },
  ines: { nom: 'Inès Ferrand', metier: 'Sophrologie', univers: 'douce', quartier: 'La Condamine', prix: 70, note: '5,0', avis: 9, face: FACE.ines, slots: [['Auj.', '17:00'], ['Dem.', '10:00'], ['Dem.', '14:30']] },
  thomas: { nom: 'Thomas Leroy', metier: 'Massage bien-être', univers: 'bien-etre', quartier: 'Monte-Carlo', prix: 95, note: '4,7', avis: 14, face: FACE.thomas, slots: [['Dem.', '11:00'], ['Jeu.', '16:00'], ['Ven.', '9:30']] },
}
const UNIVERS = [
  { id: 'bien-etre', nom: 'Bien-être', photo: PHOTO.pierres, n: 5 },
  { id: 'sport', nom: 'Sport', photo: PHOTO.boxe, pos: '72% 40%', n: 4 },
  { id: 'douce', nom: 'Médecine douce', photo: PHOTO.bol, n: 3 },
]
const AVIS_CLARA = [
  { qui: 'Sophie L.', quand: 'Décembre', note: 5, texte: 'Clara prend le temps de corriger chaque posture. Je ressors détendue à chaque fois.' },
  { qui: 'Julien M.', quand: 'Décembre', note: 5, texte: 'Débutant complet, je me suis senti à l’aise dès la première séance.' },
  { qui: 'Nadia B.', quand: 'Novembre', note: 4, texte: 'Très bonne séance à domicile, ponctuelle et à l’écoute.' },
]
const EVENTS = {
  yoga: { titre: 'Yoga au lever du soleil', date: 'Dim. 17 janv. · 7:30', jour: ['Dim.', '17'], lieu: 'Plage du Larvotto', coach: 'clara', prix: 25, photo: PHOTO.mer },
  run: { titre: 'Run & Brunch', date: 'Sam. 23 janv. · 9:00', jour: ['Sam.', '23'], lieu: 'Port Hercule', coach: 'marco', prix: 35, photo: PHOTO.run },
  souffle: { titre: 'Atelier respiration', date: 'Jeu. 28 janv. · 19:00', jour: ['Jeu.', '28'], lieu: 'La Condamine', coach: 'ines', prix: 30, photo: PHOTO.souffle },
}
const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`

// Prototype cliquable : les vrais boutons mènent à la carte de l'écran suivant.
function goTo(id) {
  const el = document.getElementById(`mk-${id}`)
  // Une carte plus haute que la fenêtre (une page du site) se prend par le haut.
  if (el) el.scrollIntoView({ behavior: 'smooth', block: el.offsetHeight > window.innerHeight ? 'start' : 'center' })
}
const go = (id) => (id ? { onClick: () => goTo(id) } : {})

// Message éphémère : sa position s'écrit UNE fois, ici (le bas, au-dessus de
// la barre d'onglets). Ses durées sont celles du guide, elles ne se
// choisissent pas ; un message qui porte une action reste jusqu'à un geste.
const MESSAGE_POSITION = 'bas'
const MESSAGE_DUREE = { neutral: 3000, success: 2000, warning: 4000, danger: 6000 }

// ---------- Le cadre ----------

function StatusBar({ tone = 'dark' }) {
  return (
    <div className={`nk-statusbar${tone === 'light' ? ' nk-statusbar-light' : ''}${tone === 'solid' ? ' nk-statusbar-solid' : ''}${tone === 'brand' ? ' nk-statusbar-light nk-statusbar-brand' : ''}`}>
      <span>9:41</span>
      <div className="nk-status-icons"><StatusBarIcons /></div>
    </div>
  )
}

function PhoneFrame({ children, bar = 'dark', home = 'dark' }) {
  return (
    <div className="nk-phone-export">
      <div className="nk-screen">
        <StatusBar tone={bar} />
        {children}
        <div className={`nk-home-indicator${home === 'light' ? ' nk-home-indicator-light' : ''}`} />
      </div>
    </div>
  )
}

// ---------- La marque ----------

// Le signe de la piste E, validé le 14/12/2026 : le N d'un trait, une vague,
// et le soleil corail qui se lève derrière. Tracé repris de l'atelier
// d'identité (marque.js), sans retouche.
const ONDE = 'M13 77V50a18 18 0 0 1 36 0V59.5a17.5 17.5 0 0 0 35 0'
// Le corail s'écrit en clair : une variable CSS dans un attribut SVG sortait noire dans l'image téléchargée.
function Sign({ size = 22, wave = 'currentColor', sun = '#ff6a45' }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="96">
        <rect width="96" height="64" fill="#fff" />
        <path d={ONDE} fill="none" stroke="#000" strokeWidth="24" strokeLinecap="round" />
      </mask>
      <g mask={`url(#${id})`}><circle cx="65" cy="36.5" r="24" fill={sun} /></g>
      <path d={ONDE} fill="none" stroke={wave} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function Logo() {
  return <span className="nk-logo"><Sign size={24} />nalyko</span>
}

// Glyphes tiers : ceux de Bootstrap Icons, sans retouche.
function AppleMark({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43Zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282Z" />
    </svg>
  )
}
function GoogleMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="#4285F4" d="M15.68 8.18c0-.57-.05-1.12-.15-1.64H8v3.1h4.3a3.68 3.68 0 0 1-1.6 2.41v2h2.58c1.51-1.39 2.4-3.44 2.4-5.87Z" />
      <path fill="#34A853" d="M8 16c2.16 0 3.97-.72 5.29-1.94l-2.58-2a4.8 4.8 0 0 1-7.15-2.52H.9v2.07A8 8 0 0 0 8 16Z" />
      <path fill="#FBBC05" d="M3.56 9.54a4.8 4.8 0 0 1 0-3.08V4.39H.9a8 8 0 0 0 0 7.22l2.66-2.07Z" />
      <path fill="#EA4335" d="M8 3.18c1.22 0 2.31.42 3.17 1.24l2.3-2.3A8 8 0 0 0 .9 4.39l2.66 2.07A4.77 4.77 0 0 1 8 3.18Z" />
    </svg>
  )
}
function PayMark() {
  return <span className="nk-pay-mark"><AppleMark size={16} />Pay</span>
}

// ---------- Les composants ----------

function Btn({ children, tone = '', inline = false, goto, onClick, disabled = false }) {
  return (
    <button
      className={`nk-btn${tone ? ` nk-btn-${tone}` : ''}${inline ? ' nk-btn-inline' : ''}`}
      onClick={onClick || (goto ? () => goTo(goto) : undefined)}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
function LinkBtn({ children, tone = '', goto, onClick }) {
  return <button className={`nk-link${tone ? ` nk-link-${tone}` : ''}`} onClick={onClick || (goto ? () => goTo(goto) : undefined)}>{children}</button>
}
function IconBtn({ children, tone = '', goto, onClick, label }) {
  return <button className={`nk-icon-btn${tone ? ` nk-icon-btn-${tone}` : ''}`} aria-label={label} onClick={onClick || (goto ? () => goTo(goto) : undefined)}>{children}</button>
}
function Pill({ tone = 'neutral', children }) {
  return <span className={`nk-pill nk-pill-${tone}`}>{children}</span>
}
function Avatar({ src, size = 'md' }) {
  return <span className={`nk-avatar nk-avatar-${size}`}><img src={src} alt="" /></span>
}

function TopBar({ title, sub, back, close, right }) {
  return (
    <div className="nk-topbar">
      {back && <IconBtn goto={back} label="Retour"><ChevronLeft size={18} /></IconBtn>}
      {close && <IconBtn goto={close} label="Fermer"><X size={17} /></IconBtn>}
      {!back && !close && <span />}
      <div className="nk-topbar-title"><strong>{title}</strong>{sub && <small>{sub}</small>}</div>
      {right || <span />}
    </div>
  )
}
function Steps({ on, total = 2 }) {
  return <div className="nk-steps">{Array.from({ length: total }, (_, i) => <i key={i} className={i < on ? 'nk-step-on' : ''} />)}</div>
}

function TabBar({ active }) {
  const tabs = [
    { id: 'accueil', icon: <House size={17} />, label: 'Accueil', vers: 'accueil' },
    { id: 'evenements', icon: <Ticket size={17} />, label: 'Événements', vers: 'evenements' },
    { id: 'reservations', icon: <CalendarCheck size={17} />, label: 'Réservations', vers: 'reservations' },
    { id: 'profil', icon: <UserRound size={17} />, label: 'Profil', vers: 'profil' },
  ]
  return (
    <nav className="nk-tabbar">
      {tabs.map((t) => (
        <button key={t.id} className={`nk-tab${active === t.id ? ' nk-tab-on' : ''}`} {...go(t.vers)}>
          <span className="nk-tab-icon">{t.icon}</span>
          {t.label}
        </button>
      ))}
    </nav>
  )
}

function Section({ children, action, goto, small = false }) {
  return (
    <div className={`nk-section${small ? ' nk-section-sm' : ''}`}>
      <strong>{children}</strong>
      {action && (goto ? <LinkBtn goto={goto}>{action}</LinkBtn> : <span className="nk-row-value">{action}</span>)}
    </div>
  )
}
function Slot({ day, time, on = false, off = false, goto, onClick }) {
  return (
    <button className={`nk-slot${on ? ' nk-slot-on' : ''}${off ? ' nk-slot-off' : ''}`} onClick={onClick || (goto ? () => goTo(goto) : undefined)} disabled={off}>
      {day && <span>{day}</span>}{time}
    </button>
  )
}
function Field({ label, optional = false, value, placeholder, icon, focus = false, error, hint, trailing, area = false }) {
  return (
    <div className="nk-field">
      {label && <label>{label}{optional && <i> (facultatif)</i>}</label>}
      <div className={`nk-input${value ? '' : ' nk-input-empty'}${focus ? ' nk-input-focus' : ''}${error ? ' nk-input-error' : ''}${area ? ' nk-input-area' : ''}`}>
        {icon}
        <span>{value || placeholder}</span>
        {focus && <i className="nk-caret" />}
        {trailing}
      </div>
      {error && <div className="nk-field-error"><CircleAlert size={12} />{error}</div>}
      {hint && !error && <div className="nk-hint">{hint}</div>}
    </div>
  )
}
function Row({ icon, title, meta, value, trailing, goto, onClick, danger = false }) {
  const Tag = goto || onClick ? 'button' : 'div'
  return (
    <Tag className={`nk-row${icon ? '' : ' nk-row-plain'}${danger ? ' nk-row-danger' : ''}`} onClick={onClick || (goto ? () => goTo(goto) : undefined)}>
      {icon && <span className="nk-row-icon">{icon}</span>}
      <span className="nk-row-copy"><strong>{title}</strong>{meta && <small>{meta}</small>}</span>
      {trailing || <span className="nk-row-value">{value}{(goto || onClick) && <ChevronRight size={14} />}</span>}
    </Tag>
  )
}
function Fact({ label, value, total = false }) {
  return <div className={`nk-fact${total ? ' nk-fact-total' : ''}`}><span>{label}</span><strong>{value}</strong></div>
}
function Note({ tone = '', icon, title, text, children }) {
  return (
    <div className={`nk-note${tone ? ` nk-note-${tone}` : ''}`}>
      {icon}
      <div><strong>{title}</strong>{text && <small>{text}</small>}</div>
      {children}
    </div>
  )
}
function Conditions({ verbe = 'En continuant', onBrand = false }) {
  return <p className={`nk-legal${onBrand ? ' nk-legal-on-brand' : ''}`}>{verbe}, vous acceptez les <u>conditions d’utilisation</u> et la <u>politique de confidentialité</u>.</p>
}

const TOAST_ICON = { neutral: <Info size={16} />, success: <CircleCheck size={16} />, warning: <TriangleAlert size={16} />, danger: <CircleAlert size={16} /> }
// La croix : toujours sur l'erreur et sur tout message qui porte une action.
function Toast({ tone = 'neutral', text, action, onAction, onClose, place = 'tab' }) {
  const croix = tone === 'danger' || Boolean(action)
  return (
    <div className={`nk-toast nk-toast-${tone}${place === 'tab' ? '' : ` nk-toast-${place}`}${croix ? '' : ' nk-toast-pad'}`} role={tone === 'danger' ? 'alert' : 'status'} data-position={MESSAGE_POSITION}>
      {TOAST_ICON[tone]}
      <p>{text}</p>
      {action && <button className="nk-toast-action" onClick={onAction}>{action}</button>}
      {croix && <button className="nk-toast-close" aria-label="Fermer le message" onClick={onClose}><X size={15} /></button>}
    </div>
  )
}
// Un seul message à la fois : le nouveau remplace le précédent.
function useToast(place = 'tab') {
  const [t, setT] = useState(null)
  const timer = useRef(null)
  const hide = () => { clearTimeout(timer.current); setT(null) }
  const show = (tone, text, action) => {
    clearTimeout(timer.current)
    setT({ tone, text, action, k: Date.now() })
    if (!action) timer.current = setTimeout(() => setT(null), MESSAGE_DUREE[tone])
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  const node = t
    ? <Toast key={t.k} place={place} tone={t.tone} text={t.text} action={t.action?.label} onAction={() => { hide(); t.action?.run?.() }} onClose={hide} />
    : null
  return [node, show]
}

function Sheet({ title, onClose, goto, children, handle = true }) {
  return (
    <>
      <div className="nk-scrim" onClick={onClose || (goto ? () => goTo(goto) : undefined)} />
      <div className="nk-sheet">
        {handle && <div className="nk-sheet-handle" />}
        {title && (
          <div className="nk-sheet-head">
            <IconBtn label="Fermer" onClick={onClose} goto={goto}><ChevronDown size={18} /></IconBtn>
            <strong>{title}</strong>
            <span />
          </div>
        )}
        {children}
      </div>
    </>
  )
}
// Fenêtre de confirmation : le bouton qui renonce d'abord, le geste ensuite ;
// un geste destructif prend la couleur d'erreur.
function Dialog({ title, text, cancel = 'Annuler', confirm, danger = false, onCancel, onConfirm, children }) {
  return (
    <>
      <div className="nk-scrim" onClick={onCancel} />
      <div className="nk-dialog" role="alertdialog">
        <h2>{title}</h2>
        <p>{text}</p>
        {children || (
          <div className="nk-dialog-actions">
            <Btn tone="ghost" onClick={onCancel}>{cancel}</Btn>
            <Btn tone={danger ? 'danger' : ''} onClick={onConfirm}>{confirm}</Btn>
          </div>
        )}
      </div>
    </>
  )
}

function Keyboard({ go: label = 'suivant' }) {
  const rows = ['azertyuiop', 'qsdfghjklm']
  return (
    <div className="nk-keyboard" aria-hidden="true">
      {rows.map((r) => <div key={r}>{r.split('').map((k) => <i key={k}>{k}</i>)}</div>)}
      <div><i className="nk-key-wide">⇧</i>{'wxcvbn’'.split('').map((k) => <i key={k}>{k}</i>)}<i className="nk-key-wide">⌫</i></div>
      <div><i className="nk-key-wide">123</i><i className="nk-key-space">espace</i><i className="nk-key-go">{label}</i></div>
    </div>
  )
}

// Un QR code de démonstration : même allure qu'un vrai, sans rien encoder.
function Qr({ size = 132, seed = 7, label = 'QR code du billet' }) {
  const n = 25
  let s = seed * 9973
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648 }
  const eye = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7)
  const eyeOn = (x, y) => {
    const lx = x < 7 ? x : x - (n - 7)
    const ly = y < 7 ? y : y - (n - 7)
    const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6
    const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4
    return ring || core
  }
  let d = ''
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      const quiet = (x === 7 && y < 8) || (y === 7 && x < 8) || (x === n - 8 && y < 8) || (y === 7 && x >= n - 8) || (x === 7 && y >= n - 8) || (y === n - 8 && x < 8)
      const on = eye(x, y) ? eyeOn(x, y) : !quiet && rnd() > 0.52
      if (on) d += `M${x} ${y}h1v1h-1z`
    }
  }
  return (
    <div className="nk-qr">
      <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" aria-label={label}><path d={d} fill="currentColor" /></svg>
    </div>
  )
}

// La note d'un coach : une étoile et un chiffre, lisibles d'un coup d'œil.
function NoteCoach({ c }) {
  if (!AVIS || !c.note) return null
  return <span className="nk-rating"><Star size={11} fill="currentColor" strokeWidth={0} />{c.note}</span>
}
function Etoiles({ n, size = 11 }) {
  return (
    <span className="nk-stars" role="img" aria-label={`${n} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} fill="currentColor" strokeWidth={0} className={i <= n ? '' : 'nk-star-off'} />)}
    </span>
  )
}

function CoachCard({ id }) {
  const c = COACHS[id]
  return (
    <article className="nk-coach">
      <button className="nk-coach-head" {...go('fiche-coach')}>
        <Avatar src={c.face} size="lg" />
        <span className="nk-coach-copy">
          <strong>{c.nom}</strong>
          <span>{c.metier}</span>
          <small><MapPin size={11} />{c.quartier}{AVIS && c.note && <><b aria-hidden="true">·</b><NoteCoach c={c} /></>}</small>
        </span>
        <span className="nk-price">{c.prix} €<small> / h</small></span>
      </button>
      <div className="nk-slots">
        {c.slots.map(([day, time]) => <Slot key={day + time} day={day} time={time} goto="creneau" />)}
      </div>
    </article>
  )
}

function Poster({ id, etat, tone = 'photo', off = false, goto = 'evenement' }) {
  const e = EVENTS[id]
  return (
    <button className={`nk-poster${off ? ' nk-poster-off' : ''}`} {...go(goto)}>
      <img src={e.photo} alt="" />
      {etat && <span className="nk-poster-tags"><Pill tone={tone}>{etat}</Pill></span>}
      <span className="nk-poster-date">{e.date}</span>
      <span className="nk-poster-title">{e.titre}</span>
      <span className="nk-poster-meta"><span>{e.lieu} · avec {COACHS[e.coach].nom}</span><b>{e.prix} €</b></span>
    </button>
  )
}

function TicketCard({ id = 'yoga', nom = 'Camille Laurent', n = 1, total = 2, notch, etat }) {
  const e = EVENTS[id]
  return (
    <div className="nk-ticket" style={notch ? { '--notch': notch } : undefined}>
      <div className="nk-ticket-head">
        <img src={e.photo} alt="" />
        <span className="nk-poster-date">Pass événement</span>
        <span className="nk-poster-title">{e.titre}</span>
      </div>
      <div className="nk-ticket-cut" />
      <div className="nk-ticket-body">
        <Qr size={148} seed={n * 3 + id.length} />
        <strong>{nom}</strong>
        <small>Billet {n} sur {total}{etat ? ` · ${etat}` : ''}</small>
        <div className="nk-ticket-foot">
          <span><b className="nk-num">{e.date}</b>Ouverture 15 min avant</span>
          <span style={{ textAlign: 'right' }}><b>{e.lieu}</b>Monaco</span>
        </div>
      </div>
    </div>
  )
}

function Empty({ icon, title, text, children }) {
  return (
    <div className="nk-empty">
      <div className="nk-empty-mark">{icon}</div>
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  )
}
function Offline() {
  const [vu, setVu] = useState(true)
  if (!vu) return null
  return (
    <div className="nk-offline" role="status" style={{ marginTop: -10 }}>
      <WifiOff size={15} />
      <span>Pas de connexion. Ces informations peuvent dater.</span>
      <button aria-label="Fermer" onClick={() => setVu(false)}><X size={15} /></button>
    </div>
  )
}

// ============================================================
// PARCOURS 1 · DÉCOUVRIR (ouverture, accueil, filtres, fiche coach)
// ============================================================

const JOURS = [['Mar.', '12'], ['Mer.', '13'], ['Jeu.', '14'], ['Ven.', '15'], ['Sam.', '16'], ['Dim.', '17'], ['Lun.', '18']]
function Days({ on = 0, onPick }) {
  return (
    <div className="nk-days">
      {JOURS.map(([j, n], i) => (
        <button key={n} className={`nk-day${i === on ? ' nk-day-on' : ''}`} onClick={onPick ? () => onPick(i) : undefined}>
          <small>{j}</small><b>{n}</b>
        </button>
      ))}
    </div>
  )
}

// Trois écrans, une phrase et une photo chacun, passables à tout moment.
// Aucune question, aucune demande d'autorisation : on arrive sur l'accueil.
// Une seule idée par écran (Noé, 22 décembre 2026 : « on est perdu ») : le logo
// et « Move. Feel. Connect. » ne se montrent qu'une fois, sur le premier ; les
// univers se lisent dans la phrase, pas en étiquettes sur les photos ; le lien
// des coachs attend le dernier écran.
const OUVERTURES = [
  { titre: <>Votre coach,<br />près de chez vous.</>, texte: 'Bien-être, sport, médecine douce.', cta: 'Continuer', vers: 'ouverture-2' },
  { photo: PHOTO.coaching, pos: '28% 40%', titre: <>Un créneau libre,<br />c’est réservé.</>, texte: 'Vous choisissez l’heure, vous payez, c’est confirmé.', cta: 'Continuer', vers: 'ouverture-3' },
  { photo: PHOTO.course, pos: '62% 40%', titre: <>Des événements<br />à vivre ensemble.</>, texte: 'Prenez votre place, votre billet reste dans l’application.', cta: 'Découvrir les coachs', vers: 'accueil' },
]
function OuvertureScreen({ n }) {
  const o = OUVERTURES[n]
  return (
    <>
      <div className="nk-body nk-ouverture" style={{ paddingBottom: 'calc(var(--edge-bottom) + var(--control-primary) + 12px)' }}>
        {o.photo && <img className="nk-ouv-photo" src={o.photo} alt="" style={{ objectPosition: o.pos }} />}
        {o.photo && <div className="nk-ouv-fade" />}
        <div className="nk-ouv-top">
          {n === 0 ? <Logo /> : <span />}
          {n < 2 && <LinkBtn tone="on-brand" goto="accueil">Passer</LinkBtn>}
        </div>
        {n === 0 && (
          <div className="nk-ouv-bento">
            <figure className="nk-ouv-tile nk-ouv-tile-tall"><img src={PHOTO.corde} alt="" /></figure>
            <figure className="nk-ouv-tile"><img src={PHOTO.pierres} alt="" /></figure>
            <figure className="nk-ouv-tile"><img src={PHOTO.bol} alt="" /></figure>
          </div>
        )}
        {n === 1 && (
          <div className="nk-ouv-glass nk-ouv-glass-coach">
            <div className="nk-ouv-glass-head">
              <Avatar src={FACE.clara} />
              <span className="nk-row-copy"><strong>Clara Morel</strong><small>Yoga et Pilates</small></span>
              <NoteCoach c={COACHS.clara} />
            </div>
            <div className="nk-slots"><Slot time="18:00" on /><Slot time="19:30" /><Slot time="20:30" /></div>
          </div>
        )}
        {n === 2 && (
          <div className="nk-ouv-glass">
            <Qr size={36} seed={3} />
            <span className="nk-row-copy" style={{ paddingRight: 8 }}><strong>Run & Brunch</strong><small>Sam. 23 janv. · 2 billets</small></span>
          </div>
        )}
        <div className="nk-ouv-copy">
          {n === 0 && <p>Move. Feel. Connect.</p>}
          <h1 className="nk-display">{o.titre}</h1>
          <span>{o.texte}</span>
        </div>
        <div className="nk-ouv-foot">
          <div className="nk-dots">{[0, 1, 2].map((i) => <i key={i} className={i === n ? 'nk-dot-on' : ''} />)}</div>
          {n === 2 && <LinkBtn tone="on-brand">Vous êtes coach ?&nbsp;<u>Rejoindre Nalyko</u></LinkBtn>}
        </div>
      </div>
      <div className="nk-bottom"><Btn goto={o.vers}>{o.cta} <ArrowRight size={15} /></Btn></div>
    </>
  )
}

// L'accueil et ses états. Sans compte, on voit tout : les coachs de la ville,
// leurs prochains créneaux, les événements.
function AccueilScreen({ etat }) {
  const habitue = etat === 'habitue' || etat === 'jour-j'
  const [univers, setUnivers] = useState(null)
  const choisi = UNIVERS.find((u) => u.id === univers)
  const liste = Object.keys(COACHS).filter((id) => (univers ? COACHS[id].univers === univers : id !== 'thomas'))
  const avecUnivers = !['vide', 'zone'].includes(etat)
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-tab">
        {/* L'en-tête reprend le lagon de l'ouverture (Noé, 22 décembre 2026 : l'accueil
            crème paraissait fade juste après). Le reste de la page reste clair, pour lire. */}
        <div className={`nk-home-head${avecUnivers ? ' nk-home-head-lap' : ''}`}>
        {etat === 'hors-ligne' && <Offline />}
        <button className="nk-city" {...go('ville')}><MapPin size={14} />{etat === 'zone' ? 'Nice' : 'Monaco'}<ChevronDown size={14} /></button>
        <h1 className="nk-h1">{habitue ? 'Bonjour Camille' : 'Trouvez votre coach'}</h1>
        {etat === 'habitue' && (
          <button className="nk-next" style={{ marginTop: 12 }} {...go('reservation')}>
            <Avatar src={FACE.clara} />
            <span className="nk-next-copy"><small>Votre prochaine séance</small><strong>Yoga avec Clara Morel</strong><span>Jeudi 14 janv. · 18:00 · Studio Larvotto</span></span>
            <ChevronRight size={16} />
          </button>
        )}
        {etat === 'jour-j' && (
          <button className="nk-next" style={{ marginTop: 12 }} {...go('mes-billets')}>
            <span className="nk-next-icon"><Ticket size={18} /></span>
            <span className="nk-next-copy"><small>C’est aujourd’hui</small><strong>Yoga au lever du soleil</strong><span>7:30 · Plage du Larvotto · 2 billets</span></span>
            <ChevronRight size={16} />
          </button>
        )}
        <button className="nk-search" style={{ marginTop: 12 }} {...go('filtres')}>
          <Search size={16} /><span className="nk-search-label">Yoga, massage, un coach…</span>
          <span className="nk-icon-btn nk-icon-btn-soft"><SlidersHorizontal size={16} /></span>
        </button>
        </div>

        {etat === 'chargement' && (
          <>
            <div className="nk-cats nk-cats-lap">
              {[0, 1, 2].map((k) => <div key={k}><div className="nk-skeleton nk-skeleton-solid" style={{ height: 76, borderRadius: 16 }} /><div className="nk-skeleton" style={{ width: 48, height: 10, margin: '8px auto 0' }} /></div>)}
            </div>
            <div className="nk-skeleton" style={{ width: 148, height: 16, margin: '12px 0 8px' }} />
            {[0, 1].map((i) => (
              <div key={i} className="nk-coach" style={{ marginTop: i ? 8 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="nk-skeleton" style={{ width: 56, height: 56, borderRadius: '50%' }} />
                  <div style={{ flex: 1 }}>
                    <div className="nk-skeleton" style={{ width: '62%', height: 12 }} />
                    <div className="nk-skeleton" style={{ width: '84%', height: 10, marginTop: 8 }} />
                  </div>
                </div>
                <div className="nk-slots">{[0, 1, 2].map((k) => <div key={k} className="nk-skeleton" style={{ height: 38, borderRadius: 99 }} />)}</div>
              </div>
            ))}
          </>
        )}

        {etat === 'vide' && (
          <>
            <div className="nk-chips" style={{ marginTop: 12 }}>
              <span className="nk-chip nk-chip-on">Sophrologie <X size={12} /></span>
              <span className="nk-chip nk-chip-on">Dim. 17 <X size={12} /></span>
              <span className="nk-chip nk-chip-on">Larvotto <X size={12} /></span>
            </div>
            <Empty icon={<Search size={26} />} title="Aucun coach pour ces critères" text="Essayez une autre date ou un autre quartier : de nouveaux créneaux s’ouvrent chaque jour.">
              <Btn tone="secondary" goto="filtres">Modifier les filtres</Btn>
              <LinkBtn goto="accueil">Tout effacer</LinkBtn>
            </Empty>
          </>
        )}

        {etat === 'zone' && (
          <Empty icon={<MapPin size={26} />} title="Nalyko arrive bientôt à Nice" text="Aucun coach n’est encore disponible dans cette ville. Vos réservations et vos billets en cours restent valables.">
            <Btn goto="accueil">Voir les coachs de Monaco</Btn>
          </Empty>
        )}

        {!['chargement', 'vide', 'zone'].includes(etat) && (
          <>
            <div className="nk-cats nk-cats-lap">
              {UNIVERS.map((u) => (
                <button key={u.id} className={`nk-cat${univers === u.id ? ' nk-cat-on' : ''}`} aria-pressed={univers === u.id} onClick={() => setUnivers(univers === u.id ? null : u.id)}>
                  <img src={u.photo} alt="" style={u.pos ? { objectPosition: u.pos } : undefined} />
                  <span>{u.nom}</span>
                </button>
              ))}
            </div>
            {habitue && !choisi ? (
              <>
                <Section>Vos coachs</Section>
                <CoachCard id="clara" />
                {etat === 'habitue' && <CoachCard id="marco" />}
                <Section action="12 coachs">À découvrir</Section>
                <CoachCard id="ines" />
              </>
            ) : (
              <>
                <Section action={`${choisi ? choisi.n : 12} coachs`}>{choisi ? choisi.nom : 'Coachs disponibles'}</Section>
                {liste.map((id) => <CoachCard key={id} id={id} />)}
              </>
            )}
            <Section action="Tout voir" goto="evenements">Prochains événements</Section>
            <div className="nk-carousel">
              <Poster id="yoga" etat="Dernières places" />
              <Poster id="run" />
            </div>
          </>
        )}
      </div>
      <TabBar active="accueil" />
    </>
  )
}

// La ville se choisit dans l'en-tête de l'accueil. Jamais de position.
function VilleScreen() {
  return (
    <>
      <div className="nk-dim" style={{ position: 'absolute', inset: 0 }}><AccueilScreen /></div>
      <Sheet title="Votre ville" goto="accueil">
        <button className="nk-choice nk-choice-on" {...go('accueil')}><span className="nk-radio nk-radio-on" />Monaco</button>
        {['Beausoleil', 'Menton', 'Nice'].map((v) => (
          <button key={v} className="nk-choice" style={{ gridTemplateColumns: 'auto 1fr auto' }} {...go('etat-zone')}>
            <span className="nk-radio" />{v}<Pill>Bientôt</Pill>
          </button>
        ))}
        <p className="nk-hint" style={{ margin: '12px 0 16px', textAlign: 'center' }}>Vous pourrez changer de ville à tout moment.</p>
        <Btn goto="accueil">Valider</Btn>
      </Sheet>
    </>
  )
}

function FiltresScreen() {
  const [toast, show] = useToast('cta')
  const chip = (label, on = false, icon = null) => <button key={label} className={`nk-chip${on ? ' nk-chip-on' : ''}`}>{icon}{label}</button>
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-cta">
        <TopBar title="Filtres" close="accueil" right={<LinkBtn onClick={() => show('neutral', 'Filtres réinitialisés.')}>Réinitialiser</LinkBtn>} />
        <div className="nk-section nk-section-sm" style={{ marginTop: 0 }}><strong>Type de coaching</strong></div>
        <div className="nk-chips">
          {chip('Yoga', true)}{chip('Pilates', true)}{chip('Coaching sportif')}{chip('Course à pied')}{chip('Massage')}{chip('Sophrologie')}{chip('Réflexologie')}{chip('Naturopathie')}
        </div>
        <Section small action={<span className="nk-num">40 € à 120 €</span>}>Prix à l’heure</Section>
        <div className="nk-range"><i /><b style={{ left: '18%' }} /><b style={{ left: '74%' }} /></div>
        <Section small action="Janvier">Date et créneau</Section>
        <Days on={5} />
        <div className="nk-chips" style={{ marginTop: 8 }}>
          {chip('Matin', true)}{chip('Midi')}{chip('Après-midi')}{chip('Soir')}
        </div>
        <Section small>Quartier</Section>
        <div className="nk-chips">
          {chip('Monte-Carlo')}{chip('Larvotto', true)}{chip('La Condamine')}{chip('Fontvieille')}{chip('Monaco-Ville')}{chip('Moneghetti')}{chip('Jardin Exotique')}
        </div>
        <Section small>Lieu de séance</Section>
        <div className="nk-chips">
          {chip('En studio', true, <Building2 size={13} />)}{chip('À domicile', false, <House size={13} />)}{chip('En extérieur', true, <Trees size={13} />)}
        </div>
      </div>
      <div className="nk-bottom nk-bottom-solid"><Btn goto="accueil">Voir 4 coachs</Btn></div>
      {toast}
    </>
  )
}

// La fiche d'un coach reprend l'affiche de la charte, comme un événement :
// la photo fond dans le lagon, le nom en crème, le métier en corail.
function FicheCoachScreen() {
  const c = COACHS.clara
  const [toast, show] = useToast('cta')
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-flush nk-body-cta">
        <div className="nk-hero nk-hero-fade nk-hero-scrim" style={{ height: 316 }}>
          <img src={PHOTO.posture} alt="" style={{ height: '78%', objectPosition: '46% 50%' }} />
          <div className="nk-hero-top"><IconBtn tone="glass" goto="accueil" label="Retour"><ChevronLeft size={18} /></IconBtn><Pill tone="photo">1 / 4</Pill></div>
          <div className="nk-hero-copy nk-hero-coach">
            <Avatar src={c.face} size="lg" />
            <div>
              <span className="nk-poster-date">{c.metier} · {c.quartier}</span>
              <h1 className="nk-display" style={{ marginTop: 6 }}>{c.nom}</h1>
              <span className="nk-verified"><ShieldCheck size={12} />Coach vérifié par Nalyko</span>
            </div>
          </div>
        </div>
        <div className="nk-pad">
          <div className="nk-stats">
            {AVIS && <div><strong><Star size={13} fill="currentColor" strokeWidth={0} />{c.note}</strong><small>{c.avis} avis</small></div>}
            <div><strong>{c.prix} €</strong><small>l’heure</small></div>
            {!AVIS && <div><strong>1 h</strong><small>au minimum</small></div>}
            <div><strong>3 lieux</strong><small>de séance</small></div>
          </div>
          <div className="nk-chips" style={{ marginTop: 12, gap: 4 }}>
            <Pill tone="brand">Yoga doux</Pill><Pill tone="brand">Vinyasa</Pill><Pill tone="brand">Pilates au sol</Pill><Pill tone="brand">Prénatal</Pill>
          </div>
          <Section small action="Janvier">Prochains créneaux libres</Section>
          <Days on={0} />
          <div className="nk-slots" style={{ marginTop: 8 }}>
            <Slot time="18:00" goto="creneau" /><Slot time="19:30" goto="creneau" /><Slot time="20:30" goto="creneau" />
          </div>
          <Section small>Présentation</Section>
          <p className="nk-text">Professeure diplômée depuis dix ans, Clara adapte chaque séance à votre niveau et à votre énergie du jour. Seul ou à deux, en studio, chez vous ou face à la mer.</p>
          {AVIS && (
            <>
              <Section small action={`${c.avis} avis`}>Avis des clients</Section>
              <div className="nk-carousel">
                {AVIS_CLARA.map((a) => (
                  <article key={a.qui} className="nk-review">
                    <header><strong>{a.qui}</strong><Etoiles n={a.note} /></header>
                    <p>{a.texte}</p>
                    <footer>
                      <span>{a.quand} · après une séance</span>
                      <LinkBtn onClick={() => show('neutral', 'Merci. Notre équipe vérifie cet avis.')}>Signaler</LinkBtn>
                    </footer>
                  </article>
                ))}
              </div>
            </>
          )}
          <Section small>Lieux de séance</Section>
          <div className="nk-list">
            <Row icon={<Building2 size={15} />} title="En studio" meta="Studio Larvotto, 12 avenue Princesse Grace" />
            <Row icon={<House size={15} />} title="À domicile" meta="À Monaco, sur demande" />
            <Row icon={<Trees size={15} />} title="En extérieur" meta="Plage du Larvotto" />
          </div>
        </div>
      </div>
      <div className="nk-bottom nk-bottom-solid"><Btn goto="creneau">Réserver une séance</Btn></div>
      {toast}
    </>
  )
}

// ============================================================
// PARCOURS 2 · RÉSERVER (créneau, compte au moment de payer, paiement)
// Le prix suit le cahier : tarif horaire × durée, 1 h minimum, puis par
// tranches de 30 minutes. Le paiement passe par la feuille de Stripe :
// aucune donnée bancaire n'est saisie ni gardée par l'application.
// ============================================================

const HEURES = ['17:00', '18:00', '19:30']
const DUREES = [[60, '1 h'], [90, '1 h 30'], [120, '2 h'], [150, '2 h 30'], [180, '3 h']]
const LIEUX = [
  { id: 'studio', icon: <Building2 size={15} />, titre: 'En studio', meta: 'Studio Larvotto, 12 avenue Princesse Grace' },
  { id: 'domicile', icon: <House size={15} />, titre: 'À domicile', meta: 'Sur demande : le coach répond sous 24 h' },
  { id: 'exterieur', icon: <Trees size={15} />, titre: 'En extérieur', meta: 'Plage du Larvotto' },
]

// L'écran qui fait la réservation : tout se règle ici, le total suit en bas.
function CreneauScreen({ etat }) {
  const [jour, setJour] = useState(2)
  const [heure, setHeure] = useState(etat === 'pris' ? null : '18:00')
  const [d, setD] = useState(1)
  const [lieu, setLieu] = useState('studio')
  const [toast, show] = useToast('cta')
  const total = (COACHS.clara.prix * DUREES[d][0]) / 60
  const choisirJour = (i) => {
    setJour(i)
    // Le jour même, la séance n'est déjà plus remboursable : on le dit avant.
    if (i === 0) show('warning', 'Séance dans moins de 24 h : elle ne sera pas remboursable.')
  }
  return (
    <>
      <div className="nk-body nk-body-scroll" style={{ paddingBottom: 'calc(var(--edge-bottom) + var(--control-primary) + 56px)' }}>
        <TopBar title="Votre séance" sub="Étape 1 sur 2" back="fiche-coach" />
        <Steps on={1} />
        <div className="nk-person">
          <Avatar src={FACE.clara} />
          <div><strong>Clara Morel</strong><small>Yoga et Pilates · 80 € / h</small></div>
        </div>
        {etat === 'pris' && (
          <div style={{ marginTop: 12 }}>
            <Note tone="danger" icon={<CircleAlert size={15} />} title="Ce créneau vient d’être réservé" text="Vous n’avez pas été débité. Choisissez un autre horaire." />
          </div>
        )}
        <Section small action="Janvier">Jour</Section>
        <Days on={jour} onPick={choisirJour} />
        <Section small>Heure de début</Section>
        <div className="nk-slots">
          {HEURES.map((h) => (
            <Slot key={h} time={h} on={heure === h} off={etat === 'pris' && h === '18:00'} onClick={() => setHeure(h)} />
          ))}
        </div>
        <Section small>Durée</Section>
        <div className="nk-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="nk-hint">Par tranches de 30 min</span>
          <div className="nk-stepper">
            <IconBtn tone="soft" label="Moins" onClick={() => setD(Math.max(0, d - 1))}><Minus size={16} /></IconBtn>
            <b>{DUREES[d][1]}</b>
            <IconBtn tone="soft" label="Plus" onClick={() => setD(Math.min(DUREES.length - 1, d + 1))}><Plus size={16} /></IconBtn>
          </div>
        </div>
        <Section small>Lieu de séance</Section>
        {LIEUX.map((l) => (
          <button key={l.id} className={`nk-choice${lieu === l.id ? ' nk-choice-on' : ''}`} style={{ gridTemplateColumns: 'auto 1fr auto' }} onClick={() => setLieu(l.id)}>
            <span className="nk-row-icon">{l.icon}</span>
            <span className="nk-row-copy"><strong>{l.titre}</strong><small>{l.meta}</small></span>
            <span className={`nk-radio${lieu === l.id ? ' nk-radio-on' : ''}`} />
          </button>
        ))}
      </div>
      <div className="nk-bottom nk-bottom-solid">
        <div className="nk-bottom-row"><span>{JOURS[jour][0]} {JOURS[jour][1]} janv.{heure ? ` · ${heure}` : ''} · {DUREES[d][1]}</span><strong>{euros(total)}</strong></div>
        <Btn disabled={!heure} goto={lieu === 'domicile' ? 'recap-domicile' : 'compte-requis'}>Continuer</Btn>
      </div>
      {toast}
    </>
  )
}

// Le compte n'est demandé qu'ici, au moment de payer, et il se pose
// PAR-DESSUS la réservation : on ne perd rien de ce qu'on a choisi.
function CompteRequisScreen() {
  return (
    <>
      <div className="nk-dim" style={{ position: 'absolute', inset: 0 }}><CreneauScreen /></div>
      <Sheet title="Créez votre compte" goto="creneau">
        <p className="nk-lead" style={{ margin: '0 0 16px', textAlign: 'center' }}>Pour confirmer la séance et retrouver vos réservations. Votre choix est gardé.</p>
        <div className="nk-sheet-stack">
          <Btn tone="dark" goto="vos-infos"><AppleMark /> Continuer avec Apple</Btn>
          <Btn tone="ghost" goto="vos-infos"><GoogleMark /> Continuer avec Google</Btn>
          <Btn tone="ghost" goto="inscription"><Mail size={15} /> Continuer avec un e-mail</Btn>
        </div>
        <div style={{ margin: '4px 0 8px', textAlign: 'center' }}><LinkBtn goto="connexion">J’ai déjà un compte</LinkBtn></div>
        <Conditions />
      </Sheet>
    </>
  )
}

function SeanceResume({ lieu = 'Studio Larvotto', quand = 'Jeudi 14 janv. · 18:00 à 19:30' }) {
  return (
    <div className="nk-card">
      <div className="nk-person">
        <Avatar src={FACE.clara} />
        <div><strong>Yoga avec Clara Morel</strong><small className="nk-num">{quand}</small></div>
      </div>
      <div className="nk-facts" style={{ marginTop: 8 }}>
        <Fact label="Lieu" value={lieu} />
        <Fact label="Durée" value="1 h 30" />
        <Fact label="Tarif" value="80 € / h" />
        <Fact label="Total" value="120,00 €" total />
      </div>
    </div>
  )
}

// LE PAIEMENT, TEL QUE STRIPE LE FAIT (22/12/2026). Le récapitulatif est à
// nous et n'a qu'un bouton, « Payer ». Il ouvre la feuille de paiement de
// Stripe (PaymentSheet de flutter_stripe), habillée à nos couleurs : c'est
// ELLE qui propose Apple Pay ou Google Pay, la carte enregistrée, la nouvelle
// carte et la case pour la garder, qui dit « carte refusée » et qui ouvre
// l'écran de la banque (3D Secure). Aucun de ces écrans n'est à développer,
// et l'application ne voit jamais un numéro de carte. La feuille se ferme sur
// un paiement réussi (confirmation) ou parce qu'on l'a fermée (retour ici).
//
// Vérifié dans flutter_stripe 17 (22/12/2026). Ce qu'on règle : les couleurs
// (fond, champs, texte, erreur, bouton), UN arrondi, partagé par les champs
// et le bouton, et le mot du bouton (primaryButtonLabel). Ce qu'on ne règle
// pas : la disposition, les textes (écrits et traduits par Stripe) ni la
// police, qui reste celle du téléphone depuis Flutter. D'où StripeSheet :
// même fond et mêmes couleurs que nos feuilles, écriture du système, bouton
// au même arrondi que les champs. Rien de nous ne s'écrit dans cette feuille.
function StripeSheet({ title, goto, action, children }) {
  return (
    <>
      <div className="nk-scrim" onClick={goto ? () => goTo(goto) : undefined} />
      <div className="nk-sheet nk-stripe">
        <div className="nk-sheet-handle" />
        <div className="nk-stripe-head"><IconBtn label="Fermer" goto={goto}><X size={17} /></IconBtn>{action}</div>
        {title && <strong className="nk-stripe-title">{title}</strong>}
        {children}
      </div>
    </>
  )
}
function CarteMark({ marque = 'Visa' }) {
  return <span className="nk-card-mark">{marque}</span>
}
function ApplePayMark() {
  return <span className="nk-card-mark nk-card-mark-dark"><AppleMark size={11} />Pay</span>
}
function Marques() {
  return (
    <div className="nk-paymarks">
      <span><ApplePayMark /><CarteMark /><CarteMark marque="MC" /></span>
      <small><Lock size={12} />Paiement sécurisé par Stripe</small>
    </div>
  )
}
function RecapScreen({ etat }) {
  return (
    <>
      <div className="nk-body nk-body-scroll" style={{ paddingBottom: 'calc(var(--edge-bottom) + var(--control-primary) + 52px)' }}>
        <TopBar title="Récapitulatif" sub="Étape 2 sur 2" back="creneau" />
        <Steps on={2} />
        <SeanceResume />
        <div style={{ marginTop: 8 }}>
          <Note icon={<ShieldCheck size={15} />} title="Annulation gratuite jusqu’au mercredi 13 janv. à 18:00" text="Passé ce délai, la séance n’est plus remboursée." />
        </div>
        <Marques />
      </div>
      <div className="nk-bottom nk-bottom-solid">
        <p className="nk-legal">En payant, vous acceptez les <u>conditions générales de vente</u>.</p>
        <Btn goto="paiement">Payer 120,00 €</Btn>
      </div>
      {etat === 'abandon' && <Toast tone="neutral" place="recap" text="Paiement non terminé. Rien n’a été débité." />}
    </>
  )
}

// La feuille de Stripe pour quelqu'un qui revient : le moyen choisi la
// dernière fois sur ce téléphone est déjà coché.
function PaiementScreen() {
  const [choix, setChoix] = useState('visa')
  return (
    <>
      <div className="nk-dim" style={{ position: 'absolute', inset: 0 }}><RecapScreen /></div>
      <StripeSheet title="Sélectionnez votre moyen de paiement" goto="recap">
        <button className={`nk-choice${choix === 'visa' ? ' nk-choice-on' : ''}`} style={{ gridTemplateColumns: 'auto 1fr auto' }} onClick={() => setChoix('visa')}>
          <CarteMark />
          <span className="nk-row-copy"><strong>Visa ···· 4242</strong></span>
          <span className={`nk-radio${choix === 'visa' ? ' nk-radio-on' : ''}`} />
        </button>
        <button className={`nk-choice${choix === 'apple' ? ' nk-choice-on' : ''}`} style={{ gridTemplateColumns: 'auto 1fr auto' }} onClick={() => setChoix('apple')}>
          <ApplePayMark />
          <span className="nk-row-copy"><strong>Apple Pay</strong></span>
          <span className={`nk-radio${choix === 'apple' ? ' nk-radio-on' : ''}`} />
        </button>
        <button className="nk-choice" style={{ gridTemplateColumns: 'auto 1fr auto' }} {...go('paiement-carte')}>
          <span className="nk-row-icon"><CreditCard size={15} /></span>
          <span className="nk-row-copy"><strong>Nouvelle carte</strong></span>
          <ChevronRight size={14} />
        </button>
        <div className="nk-stripe-pay">
          {choix === 'apple'
            ? <Btn tone="dark" goto="confirmation">Payer avec&nbsp;<PayMark /></Btn>
            : <Btn goto="etat-banque">Payer 120,00 €</Btn>}
        </div>
      </StripeSheet>
    </>
  )
}
// La même feuille la première fois : Apple Pay en un geste, ou la carte.
// « Votre carte a été refusée. » est le texte exact de Stripe.
function PaiementCarteScreen({ etat }) {
  const refuse = etat === 'refuse'
  const [garder, setGarder] = useState(true)
  return (
    <>
      <div className="nk-dim" style={{ position: 'absolute', inset: 0 }}><RecapScreen /></div>
      <StripeSheet title="Ajoutez vos informations de paiement" goto="recap">
        {!refuse && (
          <>
            <Btn tone="dark" goto="confirmation">Payer avec&nbsp;<PayMark /></Btn>
            <div className="nk-divider">Ou payez par carte bancaire</div>
          </>
        )}
        <div className={`nk-stripe-card${refuse ? ' nk-stripe-card-error' : ''}`}>
          <div><CreditCard size={15} /><span className="nk-stripe-num">{refuse ? '4000 0000 0000 0002' : '4242 4242 4242 4242'}</span><CarteMark /></div>
          <div className="nk-stripe-split"><span>12 / 28</span><span>CVC ···</span></div>
          <div><span className="nk-muted">Pays</span><span className="nk-stripe-num">Monaco</span><ChevronDown size={15} /></div>
        </div>
        {refuse && <div className="nk-field-error" style={{ marginTop: 6 }}><CircleAlert size={12} />Votre carte a été refusée.</div>}
        <button className="nk-checkline" style={{ marginTop: 8 }} onClick={() => setGarder(!garder)}>
          <span className={`nk-checkbox${garder ? ' nk-checkbox-on' : ''}`}>{garder && <Check size={13} strokeWidth={3} />}</span>
          Enregistrer cette carte pour mes prochains paiements chez Nalyko
        </button>
        <div className="nk-stripe-pay"><Btn goto={refuse ? 'paiement-carte' : 'etat-banque'}>Payer 120,00 €</Btn></div>
      </StripeSheet>
    </>
  )
}
// L'écran de la banque (3D Secure) : Stripe l'ouvre et le referme tout seul.
// Il appartient à la banque du client : ni ses mots ni ses couleurs ne sont à nous.
function BanqueScreen() {
  return (
    <>
      <div className="nk-dim" style={{ position: 'absolute', inset: 0 }}><RecapScreen /></div>
      <StripeSheet goto="recap">
        <div className="nk-bank">
          <span className="nk-bank-mark"><Landmark size={20} /></span>
          <strong>Votre banque</strong>
          <p>Confirmez ce paiement dans l’application de votre banque, ou avec le code reçu par SMS.</p>
          <div className="nk-facts">
            <Fact label="Marchand" value="Nalyko" />
            <Fact label="Carte" value="Visa ···· 4242" />
            <Fact label="Montant" value="120,00 €" total />
          </div>
          <div className="nk-bank-wait"><i className="nk-spin" />En attente de votre validation</div>
        </div>
        <div className="nk-stripe-pay"><Btn tone="ghost" goto="confirmation">J’ai validé</Btn></div>
      </StripeSheet>
    </>
  )
}

// Le sommet émotionnel : c'est réservé. Les notifications se proposent ici,
// quand elles servent, et le bouton ouvre directement la fenêtre du téléphone.
function ConfirmationScreen({ domicile = false }) {
  const [notif, setNotif] = useState(false)
  const [toast, show] = useToast('cta')
  return (
    <>
      <div className="nk-body nk-body-brand nk-body-sun">
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}><IconBtn tone="on-brand" label="Fermer" goto="accueil-habitue"><X size={17} /></IconBtn></div>
        <div className="nk-check" style={{ alignSelf: 'center' }}>{domicile ? <Clock3 size={26} /> : <Check size={28} strokeWidth={3} />}</div>
        <h1 className="nk-display" style={{ marginTop: 20, textAlign: 'center' }}>{domicile ? 'Demande envoyée' : 'C’est réservé'}</h1>
        <p className="nk-lead" style={{ color: 'var(--on-brand-soft)', textAlign: 'center' }}>
          {domicile ? <>Clara vous répond sous 24 h.<br />Vous ne serez débité que si elle accepte.</> : <>Clara vous attend jeudi.<br />Votre reçu arrive par e-mail.</>}
        </p>
        <div className="nk-on-brand-card" style={{ marginTop: 20 }}>
          <div className="nk-person">
            <Avatar src={FACE.clara} />
            <div><strong>Yoga avec Clara Morel</strong><small className="nk-num">Jeudi 14 janv. · 18:00 à 19:30</small></div>
            {domicile && <Pill tone="warning">En attente</Pill>}
          </div>
          <div className="nk-facts" style={{ marginTop: 8 }}>
            <Fact label="Lieu" value={domicile ? 'À domicile' : 'Studio Larvotto'} />
            <Fact label={domicile ? 'Montant réservé' : 'Payé'} value="120,00 €" />
          </div>
        </div>
        {!domicile && (
          <div style={{ marginTop: 8 }}>
            <Btn tone="on-brand" onClick={() => show('success', 'Séance ajoutée à votre agenda.')}><CalendarPlus size={15} /> Ajouter à mon agenda</Btn>
          </div>
        )}
        <div style={{ marginTop: 8 }}>
          {notif ? (
            <Note tone="glass" icon={<CircleCheck size={16} />} title="Notifications activées" text={domicile ? 'Vous serez prévenu dès sa réponse.' : 'Vous recevrez un rappel la veille.'} />
          ) : (
            <Note tone="glass" icon={<Bell size={16} />} title={domicile ? 'Être prévenu de sa réponse' : 'Un rappel la veille ?'} text="Activez les notifications.">
              <Btn tone="on-brand" inline onClick={() => setNotif(true)}>Activer</Btn>
            </Note>
          )}
        </div>
      </div>
      <div className="nk-bottom">
        <Btn goto={domicile ? 'reservations' : 'reservation'}>{domicile ? 'Voir ma demande' : 'Voir ma réservation'}</Btn>
      </div>
      {toast}
    </>
  )
}

// À domicile : c'est une demande. La somme est seulement réservée sur la
// carte, débitée si le coach accepte. On le dit avant le bouton.
function RecapDomicileScreen() {
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-cta">
        <TopBar title="Votre demande" sub="Étape 2 sur 2" back="creneau" />
        <Steps on={2} />
        <SeanceResume lieu="À domicile" />
        <div style={{ marginTop: 12 }}>
          <Field label="Votre adresse" value="7 avenue Saint-Michel, Monaco" icon={<MapPin size={15} />} hint="Transmise à Clara pour qu’elle se déplace chez vous." />
        </div>
        <div style={{ marginTop: 12 }}>
          <Note icon={<Clock3 size={15} />} title="Vous ne serez débité que si Clara accepte" text="Votre carte est demandée maintenant : la somme est seulement réservée. Sans réponse sous 24 h, elle est libérée." />
        </div>
      </div>
      <div className="nk-bottom nk-bottom-solid"><Btn goto="demande-envoyee">Envoyer la demande</Btn></div>
    </>
  )
}

// ============================================================
// PARCOURS 3 · MES SÉANCES (retrouver, annuler, signaler, revenir)
// Règles du cahier : annulation gratuite jusqu'à 24 h avant, remboursement
// automatique ; signalement possible dans les 48 h après la fin.
// ============================================================

function Booking({ jour, titre, meta, pills, goto, past = false, thumb }) {
  return (
    <button className="nk-booking" {...go(goto)}>
      {thumb
        ? <img className="nk-thumb" src={thumb} alt="" />
        : <span className={`nk-date-tile${past ? ' nk-date-tile-past' : ''}`}><small>{jour[0]}</small><b>{jour[1]}</b></span>}
      <span className="nk-booking-copy">
        <strong>{titre}</strong>
        <small>{meta}</small>
        <span className="nk-booking-tags">{pills}</span>
      </span>
      <ChevronRight size={15} />
    </button>
  )
}

function ReservationsScreen({ onglet = 'seances', etat }) {
  const jourJ = etat === 'jour-j'
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-tab">
        <h1 className="nk-h1" style={{ marginTop: 8 }}>Réservations</h1>
        <div className="nk-segmented" style={{ marginTop: 12 }}>
          <button className={onglet === 'seances' ? 'nk-seg-on' : ''} {...go('reservations')}>Séances</button>
          <button className={onglet === 'billets' ? 'nk-seg-on' : ''} {...go('mes-billets')}>Billets</button>
        </div>

        {etat === 'sans-compte' && (
          <Empty icon={<CalendarCheck size={28} />} title="Vos séances, au même endroit" text="Réservez une première séance : vous la retrouverez ici, avec vos billets d’événements.">
            <Btn goto="accueil">Trouver un coach</Btn>
            <LinkBtn goto="connexion">J’ai déjà un compte</LinkBtn>
          </Empty>
        )}
        {etat === 'billets-vides' && (
          <Empty icon={<Ticket size={28} />} title="Aucun billet pour l’instant" text="Vos billets s’affichent ici, prêts à être présentés à l’entrée.">
            <Btn goto="evenements">Voir les événements</Btn>
          </Empty>
        )}

        {!etat && onglet === 'seances' && (
          <>
            <Section small>À venir</Section>
            <Booking jour={['Jeu.', '14']} titre="Yoga avec Clara Morel" meta="18:00 à 19:30 · Studio Larvotto" pills={<Pill tone="positive"><Check size={10} strokeWidth={3} />Confirmée</Pill>} goto="reservation" />
            <Booking jour={['Mar.', '19']} titre="Massage avec Thomas Leroy" meta="11:00 à 12:00 · À domicile" pills={<Pill tone="warning"><Clock3 size={10} />En attente de réponse</Pill>} goto="demande-envoyee" />
            <Section small>Passées</Section>
            <Booking past jour={['Lun.', '11']} titre="Course avec Marco Valenti" meta="12:30 à 13:30 · Port de Fontvieille" pills={<Pill>Terminée</Pill>} goto="reservation-passee" />
            <Booking past jour={['Déc.', '28']} titre="Sophrologie avec Inès Ferrand" meta="17:00 à 18:00 · La Condamine" pills={<Pill>Annulée, remboursée</Pill>} />
          </>
        )}

        {(jourJ || (!etat && onglet === 'billets')) && (
          <>
            <Section small>À venir</Section>
            <Booking thumb={EVENTS.yoga.photo} titre="Yoga au lever du soleil" meta={jourJ ? 'Aujourd’hui · 7:30 · Plage du Larvotto' : 'Dim. 17 janv. · 7:30 · Plage du Larvotto'} pills={<>{jourJ && <Pill tone="solid">C’est aujourd’hui</Pill>}<Pill tone="brand">2 billets</Pill></>} goto="billets" />
            <Booking thumb={EVENTS.run.photo} titre="Run & Brunch" meta="Sam. 23 janv. · 9:00 · Port Hercule" pills={<Pill tone="brand">1 billet</Pill>} goto="billets" />
            <Section small>Passés</Section>
            <Booking thumb={EVENTS.souffle.photo} titre="Atelier respiration" meta="Jeu. 10 déc. · La Condamine" pills={<Pill>Terminé</Pill>} />
            <Booking thumb={PHOTO.pilates} titre="Pilates au parc" meta="Sam. 28 nov. · Jardin Exotique" pills={<Pill>Annulé, remboursé</Pill>} />
          </>
        )}
      </div>
      <TabBar active="reservations" />
    </>
  )
}

function ReservationScreen({ etat, avis = false }) {
  const passee = etat === 'passee'
  const expiree = etat === 'expiree'
  const [ask, setAsk] = useState(false)
  const [avisOuvert, setAvisOuvert] = useState(avis)
  const [avisEnvoye, setAvisEnvoye] = useState(false)
  const [note, setNote] = useState(avis ? 4 : 0)
  const [annulee, setAnnulee] = useState(false)
  const [toast, show] = useToast(passee ? 'cta' : 'low')
  const c = passee ? COACHS.marco : expiree ? COACHS.thomas : COACHS.clara
  const aVenir = !passee && !expiree && !annulee
  return (
    <>
      <div className={`nk-body nk-body-scroll${passee || expiree ? ' nk-body-cta' : ''}`}>
        <TopBar title="Votre séance" back="reservations" />
        <div>
          {passee && <Pill>Terminée</Pill>}
          {expiree && <Pill tone="danger"><CircleAlert size={10} />Demande expirée</Pill>}
          {!passee && !expiree && (annulee ? <Pill>Annulée, remboursée</Pill> : <Pill tone="positive"><Check size={10} strokeWidth={3} />Confirmée</Pill>)}
        </div>
        <h1 className="nk-h1" style={{ marginTop: 8 }}>{passee ? 'Lundi 11 janvier' : expiree ? 'Mardi 19 janvier' : 'Jeudi 14 janvier'}</h1>
        <p className="nk-lead nk-num" style={{ marginTop: 4 }}>{passee ? '12:30 à 13:30 · 1 h' : expiree ? '11:00 à 12:00 · 1 h' : '18:00 à 19:30 · 1 h 30'}</p>

        {expiree && (
          <div style={{ marginTop: 12 }}>
            <Note tone="danger" icon={<CircleAlert size={15} />} title="Thomas n’a pas répondu à temps" text="Votre demande est annulée et vous n’avez pas été débité." />
          </div>
        )}

        <div className="nk-list" style={{ marginTop: 12 }}>
          <button className="nk-row" {...go('fiche-coach')}>
            <Avatar src={c.face} size="md" />
            <span className="nk-row-copy"><strong>{c.nom}</strong><small>{c.metier}</small></span>
            <span className="nk-row-value"><ChevronRight size={14} /></span>
          </button>
          {aVenir && <Row icon={<Phone size={15} />} title="Appeler Clara" meta="+377 6 12 00 34 56" onClick={() => show('neutral', 'L’appel s’ouvre dans votre téléphone.')} />}
        </div>
        <div className="nk-list" style={{ marginTop: 8 }}>
          <Row icon={passee ? <Trees size={15} /> : expiree ? <House size={15} /> : <Building2 size={15} />} title={passee ? 'En extérieur' : expiree ? 'À domicile' : 'Studio Larvotto'} meta={passee ? 'Port de Fontvieille' : expiree ? '7 avenue Saint-Michel, Monaco' : '12 avenue Princesse Grace, Monaco'} trailing={<span />} />
          <Row icon={<CreditCard size={15} />} title={expiree ? 'Non débité' : annulee ? 'Remboursé' : 'Payé'} meta={expiree ? 'La somme réservée est libérée' : 'Apple Pay'} trailing={<span className="nk-row-value nk-num" style={{ color: 'var(--text-primary)', fontWeight: 800 }}>{passee ? '90,00 €' : expiree ? '95,00 €' : '120,00 €'}</span>} />
        </div>

        {aVenir && (
          <>
            <div className="nk-list" style={{ marginTop: 8 }}>
              <Row icon={<CalendarPlus size={15} />} title="Ajouter à mon agenda" onClick={() => show('success', 'Séance ajoutée à votre agenda.')} />
            </div>
            <div style={{ marginTop: 8 }}>
              <Note icon={<ShieldCheck size={15} />} title="Annulation gratuite jusqu’au mercredi 13 janv. à 18:00" text="Passé ce délai, la séance n’est plus remboursée." />
            </div>
            <div style={{ textAlign: 'center' }}><LinkBtn tone="danger" onClick={() => setAsk(true)}>Annuler la séance</LinkBtn></div>
          </>
        )}
        {annulee && (
          <div style={{ marginTop: 8 }}>
            <Note tone="positive" icon={<CircleCheck size={15} />} title="Séance annulée" text="120,00 € vous sont remboursés sur votre moyen de paiement." />
          </div>
        )}
        {passee && (
          <div className="nk-list" style={{ marginTop: 8 }}>
            {AVIS && (avisEnvoye
              ? <Row icon={<Star size={15} />} title="Avis envoyé" meta="Publié après vérification par notre équipe" trailing={<span />} />
              : <Row icon={<Star size={15} />} title="Donner mon avis" meta="Votre note aide les autres clients" onClick={() => setAvisOuvert(true)} />)}
            <Row icon={<Flag size={15} />} title="Signaler un problème" meta="Possible jusqu’au mercredi 13 janv. à 13:30" goto="signaler" />
          </div>
        )}
      </div>
      {passee && <div className="nk-bottom nk-bottom-solid"><Btn goto="fiche-coach"><RotateCcw size={15} /> Réserver à nouveau</Btn></div>}
      {expiree && <div className="nk-bottom nk-bottom-solid"><Btn goto="fiche-coach">Choisir un autre créneau</Btn></div>}
      {ask && (
        <Dialog title="Annuler cette séance ?" text="Vous serez remboursé de 120,00 €, automatiquement." onCancel={() => setAsk(false)}>
          <div className="nk-dialog-actions nk-dialog-stack">
            <Btn tone="ghost" onClick={() => setAsk(false)}>Garder la séance</Btn>
            <Btn tone="danger" onClick={() => { setAsk(false); setAnnulee(true); show('success', 'Séance annulée. Remboursement lancé.') }}>Annuler la séance</Btn>
          </div>
        </Dialog>
      )}
      {avisOuvert && (
        <Sheet title={`Votre avis sur ${c.nom.split(' ')[0]}`} onClose={() => setAvisOuvert(false)}>
          <div className="nk-rate" role="radiogroup" aria-label="Votre note">
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} className={`nk-rate-star${i <= note ? ' nk-rate-on' : ''}`} role="radio" aria-checked={i === note} aria-label={`${i} sur 5`} onClick={() => setNote(i)}>
                <Star size={26} fill="currentColor" strokeWidth={0} />
              </button>
            ))}
          </div>
          <Field label="Votre commentaire" optional area placeholder="Ce qui vous a plu, ce qui pourrait être mieux" />
          <p className="nk-hint" style={{ margin: '8px 0 16px' }}>Seuls votre prénom et l’initiale de votre nom sont affichés. L’avis est publié après vérification par notre équipe.</p>
          <Btn disabled={!note} onClick={() => { setAvisOuvert(false); setAvisEnvoye(true); show('success', 'Merci, votre avis est envoyé.') }}>Envoyer mon avis</Btn>
        </Sheet>
      )}
      {toast}
    </>
  )
}

function SignalerScreen() {
  const [motif, setMotif] = useState(0)
  const [toast, show] = useToast('cta')
  const motifs = ['Le coach était absent', 'La séance a été écourtée', 'Autre']
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-cta">
        <TopBar title="Signaler un problème" close="reservation-passee" />
        <div className="nk-person">
          <Avatar src={FACE.marco} />
          <div><strong>Course avec Marco Valenti</strong><small className="nk-num">Lundi 11 janv. · 12:30 à 13:30</small></div>
        </div>
        <Section small>Que s’est-il passé ?</Section>
        {motifs.map((m, i) => (
          <button key={m} className={`nk-choice${motif === i ? ' nk-choice-on' : ''}`} onClick={() => setMotif(i)}>
            <span className={`nk-radio${motif === i ? ' nk-radio-on' : ''}`} />{m}
          </button>
        ))}
        <div style={{ marginTop: 16 }}>
          <Field label="Votre commentaire" area value="J’ai attendu vingt minutes sur place, personne n’est venu." hint="Transmis à Marco et à l’équipe Nalyko." />
        </div>
      </div>
      <div className="nk-bottom nk-bottom-solid"><Btn onClick={() => show('success', 'Signalement envoyé. Nous revenons vers vous.')}>Envoyer le signalement</Btn></div>
      {toast}
    </>
  )
}

// ============================================================
// PARCOURS 4 · ÉVÉNEMENTS (affiches, places, billets)
// L'affiche et le « pass événement » viennent du guide de la marque.
// Règles du cahier : billets nominatifs, QR code à usage unique, non
// remboursables (dit avant de payer), remboursés si l'événement est annulé.
// ============================================================

function EvenementsScreen({ etat }) {
  const jourJ = etat === 'jour-j'
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-tab">
        <h1 className="nk-h1" style={{ marginTop: 8 }}>Événements</h1>
        <p className="nk-lead" style={{ marginBottom: 16 }}>{jourJ ? 'Dimanche 17 janvier' : 'À Monaco, ce mois-ci'}</p>
        {jourJ ? (
          <>
            <Poster id="yoga" etat="En cours" tone="solid" />
            <Poster id="run" etat="Dernières places" />
            <Poster id="souffle" etat="Annulé" off />
          </>
        ) : (
          <>
            <Poster id="yoga" etat="Dernières places" />
            <Poster id="run" />
            <Poster id="souffle" etat="Complet" off goto="etat-complet" />
          </>
        )}
      </div>
      <TabBar active="evenements" />
    </>
  )
}

function EvenementScreen({ etat }) {
  const complet = etat === 'complet'
  const e = complet ? EVENTS.souffle : EVENTS.yoga
  const c = COACHS[e.coach]
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-flush" style={{ paddingBottom: 'calc(var(--edge-bottom) + var(--control-primary) + 56px)' }}>
        <div className="nk-hero nk-hero-fade" style={{ height: 292 }}>
          <img src={e.photo} alt="" style={complet ? { filter: 'grayscale(0.7)', opacity: 0.7 } : undefined} />
          <div className="nk-hero-top"><IconBtn tone="glass" goto="evenements" label="Retour"><ChevronLeft size={18} /></IconBtn>{complet && <Pill tone="photo">Complet</Pill>}</div>
          <div className="nk-hero-copy">
            <span className="nk-poster-date">{e.date}</span>
            <h1 className="nk-display" style={{ marginTop: 8 }}>{e.titre}</h1>
          </div>
        </div>
        <div className="nk-pad">
          <div className="nk-list" style={{ marginTop: 16 }}>
            <Row icon={<CalendarDays size={15} />} title={complet ? 'Jeudi 28 janvier' : 'Dimanche 17 janvier'} meta={complet ? '19:00 à 20:30' : '7:30 à 9:00'} trailing={<span />} />
            <Row icon={<MapPin size={15} />} title={e.lieu} meta="Monaco" trailing={<span />} />
            <button className="nk-row" {...go('fiche-coach')}>
              <Avatar src={c.face} size="md" />
              <span className="nk-row-copy"><strong>Avec {c.nom}</strong><small>{c.metier}</small></span>
              <span className="nk-row-value"><ChevronRight size={14} /></span>
            </button>
          </div>
          <Section small>À propos</Section>
          <p className="nk-text">{complet
            ? 'Une heure et demie pour apprendre à relâcher la pression par le souffle. Accessible à tous, en petit groupe.'
            : 'Une heure et demie de yoga doux face à la mer, au moment où le jour se lève. Tous niveaux, tapis fournis, thé chaud à la fin.'}</p>
          <div style={{ marginTop: 12 }}>
            {complet
              ? <Note tone="plain" icon={<Info size={15} />} title="Toutes les places sont prises" text="D’autres événements sont ouverts ce mois-ci." />
              : <Note tone="warning" icon={<Info size={15} />} title="Billets nominatifs, non remboursables" text="Si l’événement est annulé, vous êtes remboursé automatiquement." />}
          </div>
        </div>
      </div>
      <div className="nk-bottom nk-bottom-solid">
        <div className="nk-bottom-row"><span>{complet ? 'Complet' : '8 places restantes'}</span><strong>{e.prix} € <span>par place</span></strong></div>
        {complet ? <Btn tone="secondary" goto="evenements">Voir les autres événements</Btn> : <Btn goto="achat">Prendre ma place</Btn>}
      </div>
    </>
  )
}

// Achat de places : possible sans compte, les billets partent par e-mail.
function AchatScreen() {
  const [n, setN] = useState(2)
  const noms = [['Camille', 'Laurent'], ['Julie', 'Martin'], ['', ''], ['', '']]
  return (
    <>
      <div className="nk-body nk-body-scroll" style={{ paddingBottom: 'calc(var(--edge-bottom) + var(--control-primary) + 56px)' }}>
        <TopBar title="Vos places" back="evenement" />
        <div className="nk-person">
          <img className="nk-thumb" src={EVENTS.yoga.photo} alt="" />
          <div><strong>Yoga au lever du soleil</strong><small className="nk-num">Dim. 17 janv. · 7:30 · Plage du Larvotto</small></div>
        </div>
        <div className="nk-card" style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="nk-row-copy"><strong>Nombre de places</strong><small>25 € par place</small></div>
          <div className="nk-stepper">
            <IconBtn tone="soft" label="Moins" onClick={() => setN(Math.max(1, n - 1))}><Minus size={16} /></IconBtn>
            <b style={{ minWidth: 24 }}>{n}</b>
            <IconBtn tone="soft" label="Plus" onClick={() => setN(Math.min(4, n + 1))}><Plus size={16} /></IconBtn>
          </div>
        </div>
        {noms.slice(0, n).map(([p, nom], i) => (
          <div key={i}>
            <Section small action={i === 0 ? 'C’est vous' : null}>Billet {i + 1}</Section>
            <div className="nk-field-pair">
              <Field value={p} placeholder="Prénom" />
              <Field value={nom} placeholder="Nom" />
            </div>
          </div>
        ))}
        <Section small>Où envoyer les billets</Section>
        <Field value="camille.laurent@exemple.fr" icon={<Mail size={15} />} />
        <div style={{ marginTop: 8 }}><Field value="+377 6 12 34 56 78" icon={<Phone size={15} />} /></div>
        <div style={{ marginTop: 12 }}>
          <Note tone="warning" icon={<Info size={15} />} title="Billets nominatifs, non remboursables" text="Si l’événement est annulé, vous êtes remboursé automatiquement." />
        </div>
      </div>
      <div className="nk-bottom nk-bottom-solid">
        <div className="nk-bottom-row"><span>{n} {n > 1 ? 'places' : 'place'} · 25 € par place</span><span className="nk-paynote"><Lock size={11} />Stripe</span></div>
        <Btn goto="billets">Payer {euros(n * 25)}</Btn>
      </div>
    </>
  )
}

// Le billet : le « pass événement » de la charte. Le second dépasse à droite,
// il se fait glisser. Affiché en grand, prêt à être présenté à l'entrée.
function BilletsScreen() {
  const [toast, show] = useToast('cta')
  const telecharger = () => show('danger', 'Téléchargement impossible. Vérifiez votre connexion.', {
    label: 'Réessayer',
    run: () => show('success', 'Billets enregistrés dans vos fichiers.'),
  })
  return (
    <>
      <div className="nk-body nk-body-brand nk-body-cta">
        <div className="nk-topbar" style={{ marginBottom: 0 }}>
          <IconBtn tone="on-brand" label="Retour" goto="mes-billets"><ChevronLeft size={18} /></IconBtn>
          <div className="nk-topbar-title"><strong>Vos billets</strong><small style={{ color: 'var(--on-brand-soft)' }}>Envoyés aussi par e-mail</small></div>
          <IconBtn tone="on-brand" label="Télécharger en PDF" onClick={telecharger}><Download size={16} /></IconBtn>
        </div>
        <div className="nk-ticket-rail" style={{ marginTop: 'auto' }}>
          <TicketCard n={1} nom="Camille Laurent" />
          <TicketCard n={2} nom="Julie Martin" />
        </div>
        <div className="nk-dots" style={{ margin: '12px auto auto' }}><i className="nk-dot-on" /><i /></div>
      </div>
      <div className="nk-bottom"><Btn onClick={telecharger}><Download size={15} /> Télécharger en PDF</Btn></div>
      {toast}
    </>
  )
}

// ============================================================
// PARCOURS 5 · COMPTE (inscription, connexion, profil et réglages, aide)
// Le compte se crée au moment de payer. Apple, Google ou e-mail, puis UNE
// page de questions. Les écrans communs suivent le modèle d'application.
// ============================================================

// Un formulaire se montre clavier ouvert : c'est là qu'il casse d'habitude.
function InscriptionScreen() {
  return (
    <>
      <div className="nk-body" style={{ paddingBottom: 236 }}>
        <TopBar title="Créer un compte" back="compte-requis" />
        <Field label="E-mail" value="camille.laurent@exemple.fr" icon={<Mail size={15} />} />
        <Field label="Mot de passe" value="••••••••••" icon={<Lock size={15} />} focus trailing={<Eye size={16} />} hint="8 caractères au moins." />
        <div style={{ marginTop: 'auto' }}>
          <Conditions />
          <div style={{ marginTop: 8 }}><Btn goto="vos-infos">Créer mon compte</Btn></div>
        </div>
      </div>
      <Keyboard go="suivant" />
    </>
  )
}

function ConnexionScreen() {
  return (
    <>
      <div className="nk-body nk-body-cta">
        <TopBar title="Se connecter" back="profil-sans-compte" />
        <div className="nk-sheet-stack">
          <Btn tone="dark" goto="accueil-habitue"><AppleMark /> Continuer avec Apple</Btn>
          <Btn tone="ghost" goto="accueil-habitue"><GoogleMark /> Continuer avec Google</Btn>
        </div>
        <div className="nk-divider">ou</div>
        <Field label="E-mail" value="camille.laurent@exemple.fr" icon={<Mail size={15} />} />
        <Field label="Mot de passe" value="••••••••" icon={<Lock size={15} />} trailing={<Eye size={16} />} error="Mot de passe incorrect. Vérifiez-le ou réinitialisez-le." />
        <div style={{ marginTop: 4, textAlign: 'right' }}><LinkBtn goto="mot-de-passe">Mot de passe oublié ?</LinkBtn></div>
      </div>
      <div className="nk-bottom"><Btn goto="accueil-habitue">Se connecter</Btn></div>
    </>
  )
}

function MotDePasseScreen() {
  const [envoye, setEnvoye] = useState(false)
  return (
    <>
      <div className="nk-body nk-body-cta">
        <TopBar title="Mot de passe oublié" back="connexion" />
        <p className="nk-lead" style={{ margin: '0 0 16px' }}>Indiquez votre e-mail : vous recevez un lien pour choisir un nouveau mot de passe.</p>
        <Field label="E-mail" value="camille.laurent@exemple.fr" icon={<Mail size={15} />} />
        {envoye && (
          <div style={{ marginTop: 12 }}>
            <Note tone="positive" icon={<CircleCheck size={15} />} title="E-mail envoyé" text="Ouvrez le lien reçu à camille.laurent@exemple.fr. Pensez à regarder vos courriers indésirables." />
          </div>
        )}
      </div>
      <div className="nk-bottom">
        {envoye ? <Btn tone="secondary" goto="connexion">Retour à la connexion</Btn> : <Btn onClick={() => setEnvoye(true)}>Recevoir le lien</Btn>}
      </div>
    </>
  )
}

// La page de questions du modèle : une seule page, la raison sous chaque
// champ, « Terminer ». Ni « Se déconnecter » ni « Supprimer mon compte » ici.
function VosInfosScreen() {
  return (
    <>
      <div className="nk-body nk-body-cta">
        <TopBar title="Vos informations" />
        <h1 className="nk-h1">Dernière étape</h1>
        <p className="nk-lead" style={{ marginBottom: 16 }}>Trois informations, puis votre séance est confirmée.</p>
        <div className="nk-field-pair">
          <Field label="Prénom" value="Camille" />
          <Field label="Nom" value="Laurent" />
        </div>
        <div className="nk-hint" style={{ marginTop: 6 }}>Pour que votre coach sache qui il accueille.</div>
        <div style={{ marginTop: 12 }}>
          <Field label="Téléphone" value="+377 6 12 34 56 78" icon={<Phone size={15} />} hint="Votre coach vous joint en cas d’imprévu." />
        </div>
      </div>
      <div className="nk-bottom"><Btn goto="recap">Terminer</Btn></div>
    </>
  )
}

// Profil et paramètres. Les Réglages sont exigés par les stores : liens
// légaux, suppression du compte, autorisations, version.
function ProfilScreen({ sansCompte = false, feuille, fenetre }) {
  const [notif, setNotif] = useState(true)
  const [ask, setAsk] = useState(fenetre || null)
  const [toast, show] = useToast('tab')
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-tab">
        {sansCompte ? (
          <>
            <h1 className="nk-h1" style={{ marginTop: 8 }}>Profil</h1>
            <div className="nk-card" style={{ marginTop: 12 }}>
              <div className="nk-row-copy"><strong>Vous n’avez pas encore de compte</strong><small>Créez-le pour réserver une séance et retrouver vos réservations sur tous vos appareils.</small></div>
              <div className="nk-sheet-stack" style={{ marginTop: 12 }}>
                <Btn goto="compte-requis">Créer un compte</Btn>
                <Btn tone="secondary" goto="connexion">Se connecter</Btn>
              </div>
            </div>
          </>
        ) : (
          <div className="nk-profile-head" style={{ marginTop: 8 }}>
            <span className="nk-avatar nk-avatar-lg nk-initials">CL</span>
            <div><h1>Camille Laurent</h1><small>camille.laurent@exemple.fr</small></div>
          </div>
        )}

        {sansCompte ? (
          <>
            <div className="nk-group">Préférences</div>
            <div className="nk-list">
              <Row icon={<MapPin size={15} />} title="Ville" value="Monaco" goto="ville" />
            </div>
          </>
        ) : (
          <>
            <div className="nk-group">Mon compte</div>
            <div className="nk-list">
              <Row icon={<UserRound size={15} />} title="Mes informations" goto="infos" />
              <Row icon={<CreditCard size={15} />} title="Moyens de paiement" value="Visa ···· 4242" goto="moyens-paiement" />
              <Row icon={<MapPin size={15} />} title="Ville" value="Monaco" goto="ville" />
            </div>
            <div className="nk-group">Autorisations</div>
            <div className="nk-list">
              <Row icon={<Bell size={15} />} title="Notifications" meta="Confirmations, rappel de la veille, remboursements" trailing={<button className={`nk-toggle${notif ? ' nk-toggle-on' : ''}`} role="switch" aria-checked={notif} aria-label="Notifications" onClick={() => setNotif(!notif)} />} />
            </div>
          </>
        )}

        <div className="nk-group">Aide</div>
        <div className="nk-list">
          <Row icon={<CircleHelp size={15} />} title="Aide et contact" goto="aide" />
          <Row icon={<Sparkles size={15} />} title="Vous êtes coach ?" meta="Rejoindre Nalyko" trailing={<span className="nk-row-value"><ExternalLink size={14} /></span>} onClick={() => show('neutral', 'Le site de Nalyko s’ouvre dans le navigateur.')} />
        </div>

        <div className="nk-group">Informations légales</div>
        <div className="nk-list">
          <Row icon={<FileText size={15} />} title="Conditions générales" trailing={<span className="nk-row-value"><ExternalLink size={14} /></span>} onClick={() => show('neutral', 'La page s’ouvre dans le navigateur.')} />
          <Row icon={<ShieldCheck size={15} />} title="Politique de confidentialité" trailing={<span className="nk-row-value"><ExternalLink size={14} /></span>} onClick={() => show('neutral', 'La page s’ouvre dans le navigateur.')} />
          <Row icon={<Globe size={15} />} title="Mentions légales" trailing={<span className="nk-row-value"><ExternalLink size={14} /></span>} onClick={() => show('neutral', 'La page s’ouvre dans le navigateur.')} />
        </div>

        <div className="nk-list" style={{ marginTop: 20 }}>
          {sansCompte ? (
            <Row danger icon={<Trash2 size={15} />} title="Effacer les données de cet appareil" trailing={<span />} onClick={() => setAsk('effacer')} />
          ) : (
            <>
              <Row icon={<LogOut size={15} />} title="Se déconnecter" trailing={<span />} onClick={() => setAsk('deconnexion')} />
              <Row danger icon={<Trash2 size={15} />} title="Supprimer mon compte" trailing={<span />} onClick={() => setAsk('supprimer')} />
            </>
          )}
        </div>
        <p className="nk-version">Nalyko · version 1.0.0</p>
      </div>
      <TabBar active="profil" />

      {feuille === 'paiement' && <MoyensPaiementSheet />}
      {ask === 'deconnexion' && <Dialog title="Se déconnecter ?" text="Vos réservations et vos billets vous attendent à la prochaine connexion." confirm="Se déconnecter" onCancel={() => setAsk(null)} onConfirm={() => { setAsk(null); goTo('profil-sans-compte') }} />}
      {ask === 'supprimer' && <Dialog danger title="Supprimer votre compte ?" text="Vos informations, vos réservations passées et vos billets seront effacés. C’est définitif." confirm="Supprimer" onCancel={() => setAsk(null)} onConfirm={() => { setAsk(null); goTo('profil-sans-compte') }} />}
      {ask === 'bloquee' && (
        <Dialog title="Une séance est encore prévue" text="Annulez d’abord vos séances à venir : votre compte pourra ensuite être supprimé." onCancel={() => setAsk(null)}>
          <div className="nk-dialog-actions">
            <Btn tone="ghost" onClick={() => setAsk(null)}>Fermer</Btn>
            <Btn onClick={() => { setAsk(null); goTo('reservations') }}>Voir mes séances</Btn>
          </div>
        </Dialog>
      )}
      {ask === 'effacer' && <Dialog danger title="Effacer les données ?" text="Votre ville et vos réglages sur cet appareil seront remis à zéro." confirm="Effacer" onCancel={() => setAsk(null)} onConfirm={() => { setAsk(null); show('success', 'Données effacées.') }} />}
      {ask === 'cgu' && (
        <Dialog title="Nos conditions ont changé" text={<>Prenez un instant pour lire <u style={{ color: 'var(--brand)', fontWeight: 700 }}>les nouvelles conditions générales</u>. En continuant, vous les acceptez.</>}>
          <div className="nk-dialog-actions nk-dialog-stack">
            <Btn onClick={() => setAsk(null)}>Continuer</Btn>
            <LinkBtn tone="danger" onClick={() => setAsk('supprimer')}>Supprimer mon compte</LinkBtn>
          </div>
        </Dialog>
      )}
      {toast}
    </>
  )
}

// Les cartes enregistrées se gèrent dans l'écran tout fait de Stripe
// (ajout, retrait, carte par défaut) : rien à développer de notre côté.
function MoyensPaiementSheet() {
  const [defaut, setDefaut] = useState('visa')
  const cartes = [['visa', 'Visa', '4242'], ['mc', 'MC', '4444']]
  return (
    <StripeSheet title="Gérez votre moyen de paiement" goto="profil" action={<LinkBtn>Modifier</LinkBtn>}>
      {cartes.map(([id, marque, fin]) => (
        <button key={id} className={`nk-choice${defaut === id ? ' nk-choice-on' : ''}`} style={{ gridTemplateColumns: 'auto 1fr auto' }} onClick={() => setDefaut(id)}>
          <CarteMark marque={marque} />
          <span className="nk-row-copy"><strong>{marque === 'MC' ? 'Mastercard' : 'Visa'} ···· {fin}</strong></span>
          <span className={`nk-radio${defaut === id ? ' nk-radio-on' : ''}`} />
        </button>
      ))}
      <button className="nk-choice" style={{ gridTemplateColumns: 'auto 1fr auto' }} {...go('paiement-carte')}>
        <span className="nk-row-icon"><CreditCard size={15} /></span>
        <span className="nk-row-copy"><strong>Nouvelle carte</strong></span>
        <ChevronRight size={14} />
      </button>
      <div className="nk-stripe-pay"><Btn goto="profil">Confirmer</Btn></div>
    </StripeSheet>
  )
}

function InfosScreen() {
  const [toast, show] = useToast('cta')
  return (
    <>
      <div className="nk-body nk-body-cta">
        <TopBar title="Mes informations" back="profil" />
        <div className="nk-field-pair">
          <Field label="Prénom" value="Camille" />
          <Field label="Nom" value="Laurent" />
        </div>
        <div style={{ marginTop: 12 }}>
          <Field label="E-mail" value="camille.laurent@exemple.fr" icon={<Mail size={15} />} />
          <Field label="Téléphone" value="+377 6 12 34 56 78" icon={<Phone size={15} />} hint="Votre coach vous joint en cas d’imprévu." />
        </div>
        <div className="nk-list" style={{ marginTop: 16 }}>
          <Row icon={<Lock size={15} />} title="Changer de mot de passe" goto="mot-de-passe" />
        </div>
      </div>
      <div className="nk-bottom"><Btn onClick={() => show('success', 'Informations enregistrées.')}>Enregistrer</Btn></div>
      {toast}
    </>
  )
}

// Les réponses reprennent les règles du cahier, mot pour mot dans l'esprit.
const FAQ = [
  ['Comment annuler une séance ?', 'Ouvrez la séance dans Réservations, puis « Annuler la séance ». Jusqu’à 24 h avant, vous êtes remboursé en totalité, automatiquement. Ensuite, la séance n’est plus remboursée.'],
  ['Quand suis-je débité pour une séance à domicile ?', 'Seulement si le coach accepte votre demande. Il répond sous 24 h ; sans réponse, la demande s’annule et rien n’est débité.'],
  ['Où trouver mes billets ?', 'Dans Réservations, onglet Billets. Vous les recevez aussi par e-mail, en PDF.'],
  ['Un billet est-il remboursable ?', 'Non, sauf si l’événement est annulé : vous êtes alors remboursé automatiquement.'],
  ['Ma carte est-elle conservée ?', 'Seulement si vous le choisissez. Elle est alors gardée par Stripe, notre prestataire de paiement, jamais par Nalyko.'],
  ['Comment supprimer mon compte ?', 'Dans Profil, tout en bas, une fois vos séances à venir annulées.'],
]
function AideScreen() {
  const [ouvert, setOuvert] = useState(0)
  const [toast, show] = useToast('cta')
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-cta">
        <TopBar title="Aide et contact" back="profil" />
        <div className="nk-section nk-section-sm" style={{ marginTop: 0 }}><strong>Questions fréquentes</strong></div>
        <div className="nk-faq">
          {FAQ.map(([q, a], i) => (
            <div key={q}>
              <button aria-expanded={ouvert === i} onClick={() => setOuvert(ouvert === i ? -1 : i)}>
                {q}<ChevronDown size={15} style={{ transform: ouvert === i ? 'rotate(180deg)' : 'none' }} />
              </button>
              {ouvert === i && <p>{a}</p>}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <Note tone="plain" icon={<Mail size={15} />} title="Vous ne trouvez pas la réponse ?" text="Écrivez-nous : votre message part par e-mail, avec votre numéro de réservation si vous en avez une." />
        </div>
      </div>
      <div className="nk-bottom nk-bottom-solid"><Btn onClick={() => show('neutral', 'Votre messagerie s’ouvre, le message est prêt.')}><Mail size={15} /> Écrire à l’équipe</Btn></div>
      {toast}
    </>
  )
}

// ============================================================
// ÉLÉMENTS COMMUNS · montrés une fois (messages, fenêtres, interrupteurs)
// ============================================================

// Un message posé sur un vrai écran, pour la planche « Messages ».
function AvecMessage({ children, tone, text, action, place }) {
  return <>{children}<Toast tone={tone} text={text} action={action} place={place} /></>
}

// Les quatre situations de l'interrupteur « Notifications » des Réglages.
// Le toucher ouvre la fenêtre du téléphone tant qu'elle peut s'ouvrir ;
// après un refus définitif, une ligne mène aux réglages du téléphone.
function LigneNotif({ on = false, locked = false, meta }) {
  return (
    <Row icon={<Bell size={15} />} title="Notifications" meta={meta} trailing={<span className={`nk-toggle${on ? ' nk-toggle-on' : ''}${locked ? ' nk-toggle-locked' : ''}`} role="switch" aria-checked={on} aria-label="Notifications" />} />
  )
}
function AutorisationsScreen() {
  const [toast, show] = useToast('tab')
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-tab">
        <TopBar title="Autorisations" back="profil" />
        <div className="nk-group" style={{ marginTop: 0 }}>Pas encore activées</div>
        <div className="nk-list"><LigneNotif meta="Confirmations, rappel de la veille, remboursements" /></div>
        <div className="nk-group">Activées</div>
        <div className="nk-list"><LigneNotif on meta="Confirmations, rappel de la veille, remboursements" /></div>
        <div className="nk-group">Refusées sur ce téléphone</div>
        <div className="nk-list">
          <LigneNotif meta="Désactivées dans les réglages du téléphone" />
          <Row icon={<Smartphone size={15} />} title="Appuyez pour les activer dans les réglages du téléphone." trailing={<span className="nk-row-value"><ExternalLink size={14} /></span>} onClick={() => show('neutral', 'Les réglages du téléphone s’ouvrent.')} />
        </div>
        <div className="nk-group">Bloquées par le contrôle parental</div>
        <div className="nk-list"><LigneNotif locked meta="Ce téléphone ne permet pas de les activer" /></div>
      </div>
      <TabBar active="profil" />
      {toast}
    </>
  )
}

// La fenêtre du téléphone s'ouvre directement au toucher de « Activer » :
// aucun écran à nous avant elle. Son texte est celui d'iOS, on ne le choisit pas.
function NotifSystemeScreen() {
  return (
    <>
      <div className="nk-dim" style={{ position: 'absolute', inset: 0 }}><ConfirmationScreen /></div>
      <div className="nk-scrim" />
      <div className="nk-system-alert" role="alertdialog">
        <strong>« Nalyko » souhaite vous envoyer des notifications</strong>
        <p>Les notifications peuvent inclure des alertes, des sons et des pastilles d’icônes. Vous pouvez les configurer dans Réglages.</p>
        <div><button {...go('confirmation')}>Refuser</button><button {...go('confirmation')}>Autoriser</button></div>
      </div>
    </>
  )
}

// ============================================================
// LA PLANCHE DE CHARTE · en langage client
// Le client ne lit ni couleurs en code ni tailles : il lit ce que les
// choses veulent dire. Pas de logo ici, il se voit dans les écrans.
// ============================================================

function DirectionArtistique() {
  return (
    <section className="nk-flow" id="charte">
      <div className="nk-flow-head"><span>01</span><h2>La charte graphique</h2></div>
      <div className="nk-da">
        <div className="nk-da-grid">
          <div>
            <h3>Les couleurs, chacune a un sens</h3>
            <div className="nk-swatches">
              <div className="nk-swatch"><i style={{ background: 'var(--brand)' }} /><b>Lagon</b><span>la couleur de Nalyko</span></div>
              <div className="nk-swatch"><i style={{ background: 'var(--accent)' }} /><b>Corail</b><span>le bouton principal, un par écran</span></div>
              <div className="nk-swatch"><i style={{ background: 'var(--surface)' }} /><b>Crème</b><span>le fond, doux et lumineux</span></div>
              <div className="nk-swatch"><i style={{ background: 'var(--surface-soft)' }} /><b>Sable</b><span>un créneau libre</span></div>
              <div className="nk-swatch"><i style={{ background: 'var(--positive)' }} /><b>Vert</b><span>c’est confirmé</span></div>
              <div className="nk-swatch"><i style={{ background: 'var(--warning)' }} /><b>Ambre</b><span>à savoir avant de continuer</span></div>
              <div className="nk-swatch"><i style={{ background: 'var(--danger)' }} /><b>Rouge</b><span>une erreur, une suppression</span></div>
            </div>
          </div>
          <div>
            <h3>Les textes, une hiérarchie claire</h3>
            <div className="nk-type-scale">
              <div><b style={{ fontSize: 27, fontWeight: 800, letterSpacing: '-0.04em' }}>Votre séance</b><span>grand titre</span></div>
              <div><b style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.03em' }}>Trouvez votre coach</b><span>titre d’écran</span></div>
              <div><b style={{ fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em' }}>Coachs disponibles</b><span>titre de section</span></div>
              <div><b style={{ fontSize: 12, fontWeight: 500 }}>Le texte courant, ce que vous lisez le plus</b><span>lisible partout</span></div>
              <div><b style={{ fontSize: 10.5, fontWeight: 800 }}>Boutons et libellés</b><span>toujours nets</span></div>
            </div>
          </div>
          <div>
            <h3>Les boutons, trois niveaux</h3>
            <div className="nk-da-stack">
              <Btn>Action principale, une par écran</Btn>
              <Btn tone="secondary">Action secondaire</Btn>
              <LinkBtn>Action discrète</LinkBtn>
            </div>
          </div>
          <div>
            <h3>Les composants, les mêmes partout</h3>
            <div className="nk-da-sample">
              <div className="nk-slots"><Slot day="Auj." time="18:00" on /><Slot day="Auj." time="19:30" /><Slot day="Dem." time="9:00" /></div>
              <div className="nk-chips" style={{ marginTop: 12, gap: 4 }}>
                <Pill tone="positive"><Check size={10} strokeWidth={3} />Confirmée</Pill>
                <Pill tone="warning"><Clock3 size={10} />En attente de réponse</Pill>
                <Pill>Terminée</Pill>
              </div>
              <div style={{ marginTop: 12 }}><Field value="camille.laurent@exemple.fr" icon={<Mail size={15} />} /></div>
            </div>
          </div>
        </div>
        <div className="nk-da-states">
          <h3>Quatre situations prévues</h3>
          <div className="nk-da-states-grid">
            <div className="nk-state-mini">
              <h4>Ça charge</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="nk-skeleton" style={{ width: 40, height: 40, borderRadius: '50%' }} />
                <div style={{ flex: 1 }}><div className="nk-skeleton" style={{ width: '70%', height: 11 }} /><div className="nk-skeleton" style={{ width: '90%', height: 9, marginTop: 8 }} /></div>
              </div>
            </div>
            <div className="nk-state-mini">
              <h4>Rien à afficher</h4>
              <Note tone="plain" icon={<Search size={15} />} title="Aucun coach pour ces critères" text="Essayez une autre date." />
            </div>
            <div className="nk-state-mini">
              <h4>Une erreur</h4>
              <Note tone="danger" icon={<CircleAlert size={15} />} title="Paiement refusé" text="Rien n’a été débité." />
            </div>
            <div className="nk-state-mini">
              <h4>C’est réussi</h4>
              <Note tone="positive" icon={<CircleCheck size={15} />} title="Séance annulée" text="Vous êtes remboursé." />
            </div>
          </div>
          <a className="nk-da-link" onClick={() => document.getElementById('messages')?.scrollIntoView({ behavior: 'smooth' })}>Voir les messages de l’application <ArrowRight size={14} /></a>
        </div>
      </div>
    </section>
  )
}

// Ce qui a été décidé pour le projet, dit au client. Jamais le bloc
// technique de la fiche : il va à Noé, pas sur cette page.
const CHOIX = [
  [<LogIn size={17} />, 'On entre sans créer de compte', 'On découvre les coachs et les événements librement. Le compte n’est demandé qu’au moment de réserver.'],
  [<UserRound size={17} />, 'Apple, Google ou e-mail', 'Trois façons de créer son compte, en quelques secondes.'],
  [<Phone size={17} />, 'Trois questions, pas plus', 'Prénom, nom et téléphone : le coach sait qui il accueille et peut prévenir en cas d’imprévu.'],
  [<Bell size={17} />, 'Une seule autorisation', 'Les notifications, proposées après la première réservation, jamais au lancement. Ni position, ni contacts, ni photos.'],
  [<CreditCard size={17} />, 'Un paiement sécurisé par Stripe', 'Carte, Apple Pay ou Google Pay. La carte peut être gardée pour la prochaine fois : elle reste chez Stripe, jamais chez Nalyko.'],
  [<ShieldCheck size={17} />, 'Ni publicité, ni achat caché', 'On paie sa séance ou sa place, rien d’autre.'],
  [<FileText size={17} />, 'Les pages légales à portée de main', 'Conditions, confidentialité et mentions légales s’ouvrent depuis le profil. Le compte se supprime dans l’application.'],
  [<Sparkles size={17} />, 'Une porte pour les coachs', 'Un lien discret mène au site pour rejoindre Nalyko. L’application reste celle des clients.'],
]
function ChoixDuProjet({ n }) {
  return (
    <section className="nk-flow" id="choix">
      <div className="nk-flow-head"><span>{n}</span><h2>Les choix du projet</h2></div>
      <div className="nk-da">
        <div className="nk-choices">
          {CHOIX.map(([icon, titre, texte]) => (
            <div key={titre} className="nk-choice-card"><i>{icon}</i><h4>{titre}</h4><p>{texte}</p></div>
          ))}
        </div>
        <div className="nk-da-states">
          <h3>L’icône, sur iPhone et sur Android</h3>
          {/* Deux gabarits : sur Android le signe est plus petit, il doit tenir sous tous les masques des fabricants.
              Montrée en carré arrondi, la forme du Google Play et des Samsung : le rond n'est que celle des Pixel. */}
          <div className="nk-icons">
            <figure><div className="nk-app-icon" style={{ width: 96, height: 96, borderRadius: 22 }}><Sign size={63} wave="#fff4ec" /></div><figcaption>iPhone</figcaption></figure>
            <figure><div className="nk-app-icon" style={{ width: 96, height: 96, borderRadius: 29 }}><Sign size={58} wave="#fff4ec" /></div><figcaption>Android</figcaption></figure>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================
// LA PAGE · dossier de conception
// ============================================================

const FLOWS = [
  {
    n: '02',
    id: 'decouvrir',
    title: 'Découvrir',
    note: 'Trois écrans d’ouverture, puis l’accueil : on voit les coachs et leurs créneaux sans créer de compte.',
    mockups: [
      { id: 'ouverture-1', title: 'Ouverture, 1 sur 3', subtitle: 'Ce que fait l’application, en une phrase', screen: <OuvertureScreen n={0} />, bar: 'light', home: 'light', notes: ['On peut passer à tout moment', 'Aucune question'] },
      { id: 'ouverture-2', title: 'Ouverture, 2 sur 3', subtitle: 'Un créneau libre, c’est réservé', screen: <OuvertureScreen n={1} />, bar: 'light', home: 'light', notes: ['Un coach, ses créneaux libres'] },
      { id: 'ouverture-3', title: 'Ouverture, 3 sur 3', subtitle: 'Les événements et leurs billets', screen: <OuvertureScreen n={2} />, bar: 'light', home: 'light', notes: ['Un lien pour les coachs'] },
      { id: 'accueil', title: 'Accueil', subtitle: 'Les coachs de votre ville, leurs prochains créneaux', screen: <AccueilScreen />, bar: 'brand', scroll: true, notes: ['Un créneau se réserve d’un geste'] },
      { id: 'ville', title: 'Choisir sa ville', subtitle: 'Depuis l’en-tête de l’accueil', screen: <VilleScreen />, bar: 'light', notes: ['Jamais d’accès à la position'] },
      { id: 'filtres', title: 'Filtres', subtitle: 'Type, prix, date, quartier, lieu', screen: <FiltresScreen />, bar: 'solid', scroll: true, notes: ['Le nombre de coachs se met à jour'] },
      { id: 'fiche-coach', title: 'Fiche coach', subtitle: AVIS ? 'L’affiche du coach : avis, tarif, créneaux libres' : 'L’affiche du coach : tarif, lieux, créneaux libres', screen: <FicheCoachScreen />, bar: 'light', scroll: true, notes: ['Le bouton reste en bas'] },
    ],
  },
  {
    n: '03',
    id: 'reserver',
    title: 'Réserver',
    note: 'Deux étapes, le total toujours visible. Le compte n’est demandé qu’au moment de payer.',
    mockups: [
      { id: 'creneau', title: 'Choisir sa séance', subtitle: 'Jour, heure, durée et lieu sur un seul écran', screen: <CreneauScreen />, bar: 'solid', scroll: true, notes: ['Le total se met à jour'] },
      { id: 'compte-requis', title: 'Le compte, au moment de payer', subtitle: 'Par-dessus la réservation, rien n’est perdu', screen: <CompteRequisScreen />, notes: ['Apple, Google ou e-mail'] },
      { id: 'recap', title: 'Récapitulatif', subtitle: 'Un seul bouton pour payer', screen: <RecapScreen />, bar: 'solid', notes: ['La règle d’annulation avant de payer'] },
      { id: 'paiement-carte', title: 'Payer, la première fois', subtitle: 'Apple Pay en un geste, ou sa carte', screen: <PaiementCarteScreen />, notes: ['Feuille de Stripe, à vos couleurs', 'Ses textes, son écriture'] },
      { id: 'paiement', title: 'Payer, les fois suivantes', subtitle: 'Sa carte enregistrée est déjà choisie', screen: <PaiementScreen />, notes: ['Le dernier moyen utilisé est coché'] },
      { id: 'confirmation', title: 'C’est réservé', subtitle: 'La confirmation, l’agenda et le rappel de la veille', screen: <ConfirmationScreen />, bar: 'light', home: 'light', notes: ['Les notifications, au bon moment'] },
      { id: 'recap-domicile', title: 'Demande à domicile', subtitle: 'L’adresse, et un débit seulement si le coach accepte', screen: <RecapDomicileScreen />, bar: 'solid', notes: ['Somme réservée, pas débitée'] },
      { id: 'demande-envoyee', title: 'Demande envoyée', subtitle: 'En attente de la réponse du coach', screen: <ConfirmationScreen domicile />, bar: 'light', home: 'light', notes: ['Rien n’est débité pour l’instant'] },
    ],
  },
  {
    n: '04',
    id: 'seances',
    title: 'Mes séances',
    note: 'Ce qui fait revenir : la prochaine séance dès l’accueil, tout au même endroit, et « Réserver à nouveau » en un geste.',
    mockups: [
      { id: 'accueil-habitue', title: 'Accueil d’un habitué', subtitle: 'Sa prochaine séance, puis ses coachs', screen: <AccueilScreen etat="habitue" />, bar: 'brand', scroll: true, notes: ['Ses coachs en premier'] },
      { id: 'reservations', title: 'Réservations', subtitle: 'Séances à venir et passées, billets à côté', screen: <ReservationsScreen />, bar: 'solid', notes: ['L’état de chaque séance'] },
      { id: 'reservation', title: 'Séance à venir', subtitle: 'Le coach joignable, l’annulation claire', screen: <ReservationScreen />, bar: 'solid', notes: ['Cliquable : Annuler la séance'] },
      { id: 'reservation-passee', title: 'Séance passée', subtitle: 'Réserver à nouveau, ou signaler un problème', screen: <ReservationScreen etat="passee" />, bar: 'solid', notes: ['Retrouver son coach en un geste'] },
      AVIS && { id: 'avis', title: 'Donner son avis', subtitle: 'Une note, un mot, après la séance', screen: <ReservationScreen etat="passee" avis />, bar: 'solid', notes: ['Cliquable : la note', 'Publié après vérification'] },
      { id: 'signaler', title: 'Signaler un problème', subtitle: 'Un motif, un commentaire, c’est envoyé', screen: <SignalerScreen />, bar: 'solid', notes: ['Dans les 48 h après la séance'] },
    ],
  },
  {
    n: '05',
    id: 'evenements-parcours',
    title: 'Événements',
    note: 'Chaque événement a son affiche. Le billet reprend le pass de votre charte, avec son QR code.',
    mockups: [
      { id: 'evenements', title: 'Événements', subtitle: 'Les affiches, et les places qui partent', screen: <EvenementsScreen />, bar: 'solid', scroll: true, notes: ['Dernières places, Complet'] },
      { id: 'evenement', title: 'Fiche événement', subtitle: 'L’affiche, les informations, le prix', screen: <EvenementScreen />, bar: 'light', scroll: true, notes: ['Places restantes visibles'] },
      { id: 'achat', title: 'Achat de places', subtitle: 'Un nom par billet, possible sans compte', screen: <AchatScreen />, bar: 'solid', scroll: true, notes: ['Non remboursable : dit avant'] },
      { id: 'billets', title: 'Vos billets', subtitle: 'Le pass, prêt à être présenté à l’entrée', screen: <BilletsScreen />, bar: 'light', home: 'light', notes: ['Un QR code par personne'] },
      { id: 'mes-billets', title: 'Mes billets', subtitle: 'À venir et passés, dans Réservations', screen: <ReservationsScreen onglet="billets" />, bar: 'solid', notes: ['Disponibles sans connexion'] },
      { id: 'accueil-jour-j', title: 'Le jour de l’événement', subtitle: 'Le billet remonte tout seul en haut de l’accueil', screen: <AccueilScreen etat="jour-j" />, bar: 'brand', scroll: true, notes: ['Rien à chercher à l’entrée'] },
    ],
  },
  {
    n: '06',
    id: 'compte',
    title: 'Compte et profil',
    note: 'Un compte en quelques gestes, puis tout ce qui se règle : informations, cartes, notifications, aide.',
    mockups: [
      { id: 'inscription', title: 'Créer un compte par e-mail', subtitle: 'Deux champs, clavier ouvert', screen: <InscriptionScreen />, notes: ['Le bouton reste au-dessus du clavier'] },
      { id: 'vos-infos', title: 'Vos informations', subtitle: 'Une seule page, la raison sous chaque question', screen: <VosInfosScreen />, notes: ['Puis retour au paiement'] },
      { id: 'connexion', title: 'Se connecter', subtitle: 'L’erreur se dit sous le champ, en clair', screen: <ConnexionScreen />, notes: ['Apple, Google ou e-mail'] },
      { id: 'mot-de-passe', title: 'Mot de passe oublié', subtitle: 'Un e-mail, un lien', screen: <MotDePasseScreen />, notes: ['Cliquable : Recevoir le lien'] },
      { id: 'profil', title: 'Profil et paramètres', subtitle: 'Compte, autorisations, aide, pages légales', screen: <ProfilScreen />, bar: 'solid', scroll: true, notes: ['Suppression du compte en bas'] },
      { id: 'infos', title: 'Mes informations', subtitle: 'Modifier ses coordonnées', screen: <InfosScreen />, notes: ['Cliquable : Enregistrer'] },
      { id: 'moyens-paiement', title: 'Moyens de paiement', subtitle: 'Ses cartes enregistrées, ajouter, retirer', screen: <ProfilScreen feuille="paiement" />, notes: ['Écran tout fait de Stripe'] },
      { id: 'aide', title: 'Aide et contact', subtitle: 'Les réponses d’abord, puis écrire à l’équipe', screen: <AideScreen />, bar: 'solid', scroll: true, notes: ['Les questions s’ouvrent'] },
      { id: 'profil-sans-compte', title: 'Profil, sans compte', subtitle: 'L’application reste utilisable', screen: <ProfilScreen sansCompte />, bar: 'solid', scroll: true, notes: ['Créer un compte ou se connecter'] },
    ],
  },
  {
    n: '07',
    id: 'imprevus',
    title: 'Quand ça ne se passe pas comme prévu',
    note: 'Aucun écran blanc, aucun message technique : chaque cas dit ce qui se passe et quoi faire.',
    mockups: [
      { id: 'etat-chargement', title: 'Ça charge', subtitle: 'La forme de la page, avant son contenu', screen: <AccueilScreen etat="chargement" />, bar: 'brand', notes: ['Jamais de page vide'] },
      { id: 'etat-hors-ligne', title: 'Sans connexion', subtitle: 'Un bandeau en haut, la page reste lisible', screen: <AccueilScreen etat="hors-ligne" />, bar: 'brand', scroll: true, notes: ['Il part seul au retour du réseau'] },
      { id: 'etat-vide', title: 'Aucun coach pour ces filtres', subtitle: 'Une explication et une sortie', screen: <AccueilScreen etat="vide" />, bar: 'brand', notes: ['Cliquable : Modifier les filtres'] },
      { id: 'etat-zone', title: 'Ville pas encore ouverte', subtitle: 'Les réservations en cours restent valables', screen: <AccueilScreen etat="zone" />, bar: 'brand', notes: ['Retour à Monaco en un geste'] },
      { id: 'etat-creneau', title: 'Créneau pris par un autre', subtitle: 'Non débité, un autre horaire proposé', screen: <CreneauScreen etat="pris" />, bar: 'solid', scroll: true, notes: ['Les autres créneaux restent là'] },
      { id: 'etat-carte', title: 'Carte refusée', subtitle: 'La feuille reste ouverte, on réessaie', screen: <PaiementCarteScreen etat="refuse" />, notes: ['Rien n’est réservé ni débité'] },
      { id: 'etat-banque', title: 'Validation par la banque', subtitle: 'Son écran s’ouvre et se referme tout seul', screen: <BanqueScreen />, notes: ['Écran de la banque, pas le nôtre'] },
      { id: 'etat-paiement', title: 'Paiement abandonné', subtitle: 'On a fermé la feuille sans payer', screen: <RecapScreen etat="abandon" />, bar: 'solid', notes: ['Le créneau est rendu aux autres'] },
      { id: 'etat-demande', title: 'Demande à domicile expirée', subtitle: 'Le coach n’a pas répondu à temps', screen: <ReservationScreen etat="expiree" />, bar: 'solid', notes: ['Non débité, prévenu'] },
      { id: 'etat-complet', title: 'Événement complet', subtitle: 'L’achat est fermé, les autres sont proposés', screen: <EvenementScreen etat="complet" />, bar: 'light', scroll: true, notes: ['Complet, dit clairement'] },
      { id: 'etat-jour-j', title: 'En cours, annulé', subtitle: 'L’affiche dit où en est chaque événement', screen: <EvenementsScreen etat="jour-j" />, bar: 'solid', scroll: true, notes: ['Annulé : remboursé d’office'] },
      { id: 'etat-sans-compte', title: 'Réservations, sans compte', subtitle: 'Une invitation, pas un mur', screen: <ReservationsScreen etat="sans-compte" />, bar: 'solid', notes: ['Cliquable : Trouver un coach'] },
      { id: 'etat-billets-vides', title: 'Aucun billet', subtitle: 'Où ils apparaîtront, et comment en avoir', screen: <ReservationsScreen onglet="billets" etat="billets-vides" />, bar: 'solid', notes: ['Cliquable : Voir les événements'] },
    ],
  },
]

// Les éléments communs ferment la page : chacun est montré une fois.
const COMMUNS = [
  {
    n: '09',
    id: 'messages',
    title: 'Les messages de l’application',
    note: 'Un seul endroit, quatre tons. Ils passent en bas de l’écran et s’effacent seuls, sauf l’erreur.',
    mockups: [
      { id: 'message-info', title: 'Information', subtitle: 'Un simple constat', screen: <AvecMessage tone="neutral" text="Filtres réinitialisés."><AccueilScreen /></AvecMessage>, bar: 'brand', scroll: true },
      { id: 'message-succes', title: 'C’est fait', subtitle: 'Le geste a réussi', screen: <AvecMessage tone="success" text="Séance annulée. Remboursement lancé."><ReservationsScreen /></AvecMessage>, bar: 'solid', notes: ['Il disparaît seul'] },
      { id: 'message-attention', title: 'À savoir', subtitle: 'Une conséquence, avant de continuer', screen: <AvecMessage tone="warning" place="cta" text="Séance dans moins de 24 h : elle ne sera pas remboursable."><CreneauScreen /></AvecMessage>, bar: 'solid', scroll: true },
      { id: 'message-erreur', title: 'Ça n’a pas marché', subtitle: 'Il reste jusqu’à ce qu’on le ferme', screen: <AvecMessage tone="danger" place="cta" action="Réessayer" text="Téléchargement impossible. Vérifiez votre connexion."><BilletsScreen /></AvecMessage>, bar: 'light', home: 'light', notes: ['Réessayer, ou fermer'] },
      { id: 'message-action', title: 'Avec une action', subtitle: 'Après un refus, le chemin vers les réglages', screen: <AvecMessage tone="neutral" action="Réglages" text="Notifications désactivées sur ce téléphone."><ProfilScreen /></AvecMessage>, bar: 'solid', scroll: true },
    ],
  },
  {
    n: '10',
    id: 'fenetres',
    title: 'Fenêtres et autorisations',
    note: 'Une question avant chaque geste important. Le téléphone demande l’autorisation lui-même, au bon moment.',
    mockups: [
      { id: 'fenetre-confirmation', title: 'Une confirmation', subtitle: 'Avant de se déconnecter', screen: <ProfilScreen fenetre="deconnexion" />, bar: 'solid', notes: ['Annuler d’abord, le geste ensuite'] },
      { id: 'fenetre-destructive', title: 'Un geste définitif', subtitle: 'Supprimer son compte', screen: <ProfilScreen fenetre="supprimer" />, bar: 'solid', notes: ['Le rouge prévient'] },
      { id: 'fenetre-bloquee', title: 'Suppression impossible', subtitle: 'Une séance est encore prévue', screen: <ProfilScreen fenetre="bloquee" />, bar: 'solid', notes: ['On dit quoi faire'] },
      { id: 'fenetre-cgu', title: 'Nouvelles conditions', subtitle: 'Quand les conditions générales changent', screen: <ProfilScreen fenetre="cgu" />, bar: 'solid', notes: ['On peut refuser et partir'] },
      { id: 'fenetre-notifications', title: 'La demande du téléphone', subtitle: 'Elle s’ouvre après « Activer », jamais avant', screen: <NotifSystemeScreen />, bar: 'light', home: 'light', notes: ['Aucun écran intermédiaire'] },
      { id: 'autorisations', title: 'L’interrupteur des notifications', subtitle: 'Ses quatre situations, dans le profil', screen: <AutorisationsScreen />, bar: 'solid', notes: ['Il montre ce que le téléphone permet'] },
      { id: 'fenetre-session', title: 'Session terminée', subtitle: 'On le dit, sans alarmer', screen: <AvecMessage tone="neutral" text="Votre session a expiré. Reconnectez-vous."><ProfilScreen sansCompte /></AvecMessage>, bar: 'solid', scroll: true },
    ],
  },
]

// L'image d'un écran : le téléphone tel qu'il est affiché, trois fois plus fin.
const FINESSE = 3
// ============================================================
// LE SITE WEB · les 23 pages du cahier, sur ordinateur ET sur téléphone
// Brief validé par Noé le 22/12/2026 (« Lance les écrans »).
//
// Chaque page est UN composant, rendu deux fois : dans la fenêtre
// d'ordinateur (.nw-d, 1280 dessiné en 870) et dans le téléphone (.nw-m,
// 390 dessiné en 304). Les tokens par rôle changent de valeur selon le
// cadre : une page s'écrit une seule fois. Quand la STRUCTURE change (un
// tableau devient des cartes, le détail devient une page), le composant
// lit `useTel()`.
//
// Carte bancaire, pièce d'identité, abonnement : ce sont des pages de
// Stripe, à nos couleurs. Rien d'inventé : ni chiffres de preuve, ni
// témoignages, ni prix d'abonnement (« XX € » tant que le client n'a pas
// répondu). Aucune fonction hors cahier.
// ============================================================

// PROVISOIRE : le nom de domaine du site reste à choisir par le client.
const DOMAINE = 'nalyko.com'
const Support = createContext('d')
const useTel = () => useContext(Support) === 'm'
const act = ({ goto, onClick }) => (onClick ? { onClick } : go(goto))

function DeskFrame({ url, children }) {
  return (
    <div className="nw-desk nw-d">
      <div className="nw-chrome"><i /><i /><i /><span className="nw-url">{url}</span></div>
      <div className="nw-page"><Support.Provider value="d">{children}</Support.Provider></div>
    </div>
  )
}
// La même page sur téléphone : la barre d'adresse du navigateur est en bas.
function TelFrame({ url, tone, children }) {
  return (
    <div className="nk-phone-export">
      <div className="nw-tel-screen nw-m">
        <div className={`nw-tel-status${tone ? ` nw-tel-status-${tone}` : ''}`}><span>9:41</span><div className="nk-status-icons"><StatusBarIcons /></div></div>
        <div className="nw-page"><Support.Provider value="m">{children}</Support.Provider></div>
        <div className="nw-tel-url"><span>{url}</span><i /></div>
      </div>
    </div>
  )
}

// ---------- Les briques du site ----------

function WBtn({ children, tone = '', sm = false, wide = false, goto, onClick, disabled = false, label }) {
  return (
    <button className={`nw-btn${tone ? ` nw-btn-${tone}` : ''}${sm ? ' nw-btn-sm' : ''}${wide ? ' nw-btn-wide' : ''}`} aria-label={label} onClick={onClick || (goto ? () => goTo(goto) : undefined)} disabled={disabled}>
      {children}
    </button>
  )
}
function WLink({ children, tone = '', goto, onClick }) {
  return <button className={`nw-link${tone ? ` nw-link-${tone}` : ''}`} onClick={onClick || (goto ? () => goTo(goto) : undefined)}>{children}</button>
}
function WField({ label, optional = false, value, placeholder, error, help, focus = false, area = false, select = false, icon, trailing }) {
  return (
    <div className="nw-field">
      <span className="nw-label">{label}{optional && <em> (facultatif)</em>}</span>
      <div className={`nk-input${value ? '' : ' nk-input-empty'}${focus ? ' nk-input-focus' : ''}${error ? ' nk-input-error' : ''}${area ? ' nk-input-area' : ''}`}>
        {icon}
        <span>{value || placeholder}</span>
        {focus && <i className="nk-caret" />}
        {select && <ChevronDown size={14} />}
        {trailing}
      </div>
      {error ? <span className="nk-field-error"><CircleAlert size={12} />{error}</span> : help && <span className="nw-help">{help}</span>}
    </div>
  )
}
function WCheck({ on = false, radio = false, children, onClick }) {
  return (
    <button className="nw-checkline" role={radio ? 'radio' : 'checkbox'} aria-checked={on} onClick={onClick}>
      {radio ? <span className={`nk-radio${on ? ' nk-radio-on' : ''}`} /> : <span className={`nk-checkbox${on ? ' nk-checkbox-on' : ''}`}>{on && <Check size={11} strokeWidth={3} />}</span>}
      <span>{children}</span>
    </button>
  )
}
function Stepper({ n, setN, max = 8 }) {
  return (
    <span className="nw-stepper">
      <button className="nw-iconbtn" aria-label="Une place de moins" onClick={() => setN(Math.max(1, n - 1))} disabled={n <= 1}><Minus size={13} /></button>
      <b>{n}</b>
      <button className="nw-iconbtn" aria-label="Une place de plus" onClick={() => setN(Math.min(max, n + 1))} disabled={n >= max}><Plus size={13} /></button>
    </span>
  )
}
// Long formulaire en erreur : le récapitulatif en tête, chaque erreur redite contre son champ.
function ErrorSummary({ items }) {
  return (
    <div className="nw-errors" role="alert">
      <strong><CircleAlert size={14} />{items.length > 1 ? `${items.length} champs à corriger` : 'Un champ à corriger'}</strong>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  )
}
function Item({ icon, time, title, sub, right, goto, onClick }) {
  const Tag = goto || onClick ? 'button' : 'div'
  return (
    <Tag className="nw-item" {...act({ goto, onClick })}>
      {time && <span className="nw-time">{time}</span>}
      {icon && <span className="nw-item-icon">{icon}</span>}
      <span className="nw-grow"><strong>{title}</strong>{sub && <small>{sub}</small>}</span>
      {right}
    </Tag>
  )
}
function Stat({ label, value, sub }) {
  return <div className="nw-card nw-stat"><small>{label}</small><strong>{value}</strong>{sub && <span>{sub}</span>}</div>
}
function KV({ rows }) {
  return <div className="nw-kv">{rows.filter(Boolean).map(([k, v, total]) => <div key={k} className={total ? 'nw-total' : ''}><span>{k}</span><b className="nw-num">{v}</b></div>)}</div>
}
function WEmpty({ icon, title, text, children }) {
  return (
    <div className="nw-empty">
      <div className="nw-empty-mark">{icon}</div>
      <h2 className="nw-h2">{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  )
}
function Tabs({ items, on = 0 }) {
  const tel = useTel()
  // Sur téléphone, plus de trois onglets ne tiennent pas dans la largeur :
  // ils deviennent une liste déroulante, comme les rubriques de l'administration.
  if (tel && items.length > 3) {
    const [nom, n] = items[on]
    return <button className="nw-section-select nw-tabs-select" aria-label="Changer de vue"><span className="nw-line">{nom}{n != null && <b className="nw-count">{n}</b>}</span><ChevronDown size={14} /></button>
  }
  return (
    <div className="nw-tabs" role="tablist">
      {items.map(([nom, n, goto], i) => (
        <button key={nom} role="tab" aria-selected={i === on} className={`nw-tab${i === on ? ' nw-tab-on' : ''}`} {...go(goto)}>{nom}{n != null && <b>{n}</b>}</button>
      ))}
    </div>
  )
}
function Toolbar({ search, filters = [], children }) {
  return (
    <div className="nw-toolbar">
      <div className="nw-search"><Search size={13} />{search}</div>
      {filters.map((f) => <button key={f} className="nw-filter">{f}<ChevronDown size={12} /></button>)}
      {children}
    </div>
  )
}
function Pager({ texte }) {
  return (
    <div className="nw-pager">
      <span>{texte}</span>
      <span><WBtn tone="ghost" sm disabled>Précédent</WBtn><WBtn tone="ghost" sm>Suivant</WBtn></span>
    </div>
  )
}
// Un tableau sur ordinateur, les MÊMES lignes en cartes sur téléphone : rien
// ne défile de côté. `badge` est la colonne qui monte à droite du titre.
function Table({ head, grid, rows, badge, right = [] }) {
  const tel = useTel()
  if (tel) {
    return (
      <div className="nw-cards">
        {rows.map((r) => {
          const Tag = r.goto || r.onClick ? 'button' : 'div'
          return (
            <Tag key={r.key} className={`nw-rowcard${r.on ? ' nw-rowcard-on' : ''}`} {...act(r)}>
              <span className="nw-rowcard-top"><span>{r.cells[0]}</span>{badge != null && r.cells[badge]}</span>
              <span className="nw-rowcard-meta">
                {r.cells.map((c, i) => (i === 0 || i === badge || !head[i] || c == null ? null : <span key={head[i]}><small>{head[i]}</small>{c}</span>))}
              </span>
            </Tag>
          )
        })}
      </div>
    )
  }
  return (
    <div className="nw-table" role="table">
      <div className="nw-tr nw-th" style={{ gridTemplateColumns: grid }}>{head.map((h, i) => <span key={h || i} className={right.includes(i) ? 'nw-right' : ''}>{h}</span>)}</div>
      {rows.map((r) => {
        const Tag = r.goto || r.onClick ? 'button' : 'div'
        return (
          <Tag key={r.key} className={`nw-tr${r.on ? ' nw-tr-on' : ''}`} style={{ gridTemplateColumns: grid }} {...act(r)}>
            {r.cells.map((c, i) => <span key={head[i] || i} className={`${right.includes(i) ? 'nw-right' : ''}${i === 0 ? ' nw-cell-strong' : ''}`}>{c}</span>)}
          </Tag>
        )
      })}
    </div>
  )
}
const Ouvrir = <ChevronRight size={13} />
// La liste et, à côté, le détail de la ligne ouverte. Sur téléphone, le
// détail est une page : on y arrive par la ligne, on en revient par le lien.
function ListDetail({ list, panel, back, backTo }) {
  const tel = useTel()
  if (!panel) return list
  if (tel) return <><WLink goto={backTo}><ChevronLeft size={13} />{back}</WLink>{panel}</>
  return <div className="nw-cols nw-cols-panel">{list}{panel}</div>
}
function Panel({ title, badge, close, children, foot }) {
  const tel = useTel()
  return (
    <aside className="nw-panel">
      <div className="nw-panel-head">
        <strong className="nw-h2">{title}</strong>
        <span className="nw-line">{badge}{!tel && close && <button className="nw-more" aria-label="Fermer le détail" {...go(close)}><X size={13} /></button>}</span>
      </div>
      <div className="nw-panel-body">{children}</div>
      {foot && <div className="nw-panel-foot">{foot}</div>}
    </aside>
  )
}
function Modal({ title, text, children, actions }) {
  return (
    <>
      <div className="nw-scrim" />
      <div className="nw-modal" role="dialog" aria-modal="true" aria-label={title}>
        <h2 className="nw-h2">{title}</h2>
        {text && <p className="nw-small nw-muted nw-modal-text">{text}</p>}
        {children}
        <div className="nw-modal-actions">{actions}</div>
      </div>
    </>
  )
}
// Message du site : il vient du bas, se ferme par sa croix. Une erreur ne part pas seule.
function WToast({ tone = 'success', children }) {
  return (
    <div className={`nw-toast nw-toast-${tone}`} role={tone === 'danger' ? 'alert' : 'status'}>
      {tone === 'danger' ? <CircleAlert size={14} /> : <CircleCheck size={14} />}
      <p>{children}</p>
      <button aria-label="Fermer le message"><X size={13} /></button>
    </div>
  )
}

// ---------- A. Billetterie : public, pensée pour le téléphone ----------

function PublicTop({ on, compte = false, slim = false, hero = false }) {
  const tel = useTel()
  return (
    <header className={`nw-top${hero ? ' nw-top-hero' : ''}`}>
      <button className="nk-logo" aria-label="Nalyko, accueil" {...go('w-devenir-coach')}><Sign size={tel ? 24 : 20} />nalyko</button>
      {!tel && !slim && (
        <nav aria-label="Navigation principale">
          <button className={on === 'evenements' ? 'nw-on' : ''} {...go('w-evenements')}>Événements</button>
          {compte && <button className={on === 'billets' ? 'nw-on' : ''} {...go('w-mes-billets')}>Mes billets</button>}
          <button className={on === 'coach' ? 'nw-on' : ''} {...go('w-devenir-coach')}>Devenir coach</button>
        </nav>
      )}
      <div className="nw-top-right">
        {slim && <span className="nw-line nw-small nw-muted"><Lock size={12} />Paiement sécurisé</span>}
        {!slim && compte && <button className="nw-me" aria-label="Mon compte, Camille Laurent" {...go('w-mes-billets')}><i>CL</i>{!tel && 'Camille'}</button>}
        {/* L'application se télécharge depuis toutes les pages publiques (Noé, 26 décembre 2026). */}
        {!slim && !tel && <WBtn tone={hero ? 'onbrand' : 'soft'} sm goto="w-app"><Smartphone size={12} />Télécharger l’app</WBtn>}
        {!slim && tel && !compte && <WBtn tone={hero ? 'onbrand' : 'soft'} sm goto="w-app"><Download size={13} />L’app</WBtn>}
        {!slim && !compte && !tel && <WBtn tone={hero ? 'light' : 'ghost'} sm goto="w-connexion">Se connecter</WBtn>}
        {!slim && tel && <button className="nw-iconbtn" aria-label="Ouvrir le menu" {...go('w-menu')}><Menu size={16} /></button>}
      </div>
    </header>
  )
}
function PublicFoot() {
  return (
    <footer className="nw-foot">
      <span className="nk-logo"><Sign size={16} />nalyko</span>
      <nav aria-label="Informations">
        <WLink>Conditions d’utilisation</WLink>
        <WLink>Confidentialité</WLink>
        <WLink>Mentions légales</WLink>
        <WLink>Nous écrire</WLink>
        <WLink goto="w-app">Télécharger l’application</WLink>
      </nav>
    </footer>
  )
}

function EvenementsPage({ etat }) {
  return (
    <>
      <PublicTop on="evenements" />
      <div className="nw-content">
        <section className="nw-hero">
          <div className="nw-wrap nw-hero-intro">
            <p className="nw-kicker">Événements</p>
            <h1 className="nw-display">Bougez, respirez, rencontrez.</h1>
            <p className="nw-lead">Stages, ateliers et sorties près de chez vous. Prenez votre place en une minute, avec ou sans compte.</p>
          </div>
        </section>
        <section className="nw-wrap nw-sec nw-stack">
          {etat === 'vide' ? (
            <WEmpty icon={<CalendarDays size={20} />} title="Aucun événement pour le moment" text="Les prochaines dates s’affichent ici dès qu’elles sont ouvertes à la vente." />
          ) : (
            <>
              <div className="nw-line nw-between"><h2 className="nw-h2">Prochaines dates</h2>{etat !== 'chargement' && <span className="nw-small nw-muted">3 événements</span>}</div>
              {etat === 'chargement' ? (
                <div className="nw-posters" aria-busy="true"><span className="nw-skel nw-skel-poster" /><span className="nw-skel nw-skel-poster" /><span className="nw-skel nw-skel-poster" /></div>
              ) : (
                <div className="nw-posters">
                  <Poster id="yoga" etat="Dernières places" goto="w-evenement" />
                  <Poster id="run" goto="w-evenement" />
                  <Poster id="souffle" etat="Complet" off goto="w-evenement-complet" />
                </div>
              )}
            </>
          )}
        </section>
      </div>
      <PublicFoot />
    </>
  )
}

function BuyCard({ etat }) {
  const [n, setN] = useState(2)
  const e = EVENTS.yoga
  const ferme = ['complet', 'termine', 'annule'].includes(etat)
  return (
    <div className="nw-card nw-stack nw-buy">
      <div className="nw-line nw-between">
        <span><strong className="nw-h1 nw-num">{euros(e.prix)}</strong> <span className="nw-small nw-muted">par place</span></span>
        {etat === 'complet' && <Pill tone="neutral">Complet</Pill>}
        {etat === 'termine' && <Pill tone="neutral">Terminé</Pill>}
        {etat === 'annule' && <Pill tone="danger"><CircleAlert size={10} />Annulé</Pill>}
        {!ferme && <Pill tone="warning"><Clock3 size={10} />8 places restantes</Pill>}
      </div>
      {!ferme && (
        <>
          <div className="nw-line nw-between"><span className="nw-label">Nombre de places</span><Stepper n={n} setN={setN} /></div>
          <KV rows={[['Total', euros(n * e.prix), true]]} />
          <WBtn wide goto="w-achat">{n > 1 ? `Prendre mes ${n} places` : 'Prendre ma place'}</WBtn>
          <p className="nw-meta nw-muted">Billets nominatifs, non remboursables. Si l’événement est annulé, vous êtes remboursé.</p>
        </>
      )}
      {etat === 'complet' && <><Note tone="plain" icon={<Info size={14} />} title="Toutes les places sont prises" text="D’autres dates sont ouvertes à la vente." /><WBtn tone="ghost" wide goto="w-evenements">Voir les autres événements</WBtn></>}
      {etat === 'termine' && <><Note tone="plain" icon={<Info size={14} />} title="Cet événement est passé" text="Les prochaines dates sont dans la liste des événements." /><WBtn tone="ghost" wide goto="w-evenements">Voir les prochains événements</WBtn></>}
      {etat === 'annule' && <Note tone="danger" icon={<CircleAlert size={14} />} title="Cet événement est annulé" text="Tous les billets ont été remboursés. L’argent revient sur la carte sous 5 à 10 jours." />}
    </div>
  )
}

function EvenementPage({ etat }) {
  const tel = useTel()
  const e = EVENTS.yoga
  const c = COACHS[e.coach]
  return (
    <>
      <PublicTop on="evenements" />
      <div className="nw-content">
        <div className={`nw-cover${etat === 'termine' || etat === 'annule' ? ' nw-cover-off' : ''}`}>
          <img src={e.photo} alt="" />
          <div className="nw-wrap nw-stack nw-stack-sm">
            <p className="nw-kicker nw-kicker-accent">Dimanche 17 janvier · 7:30</p>
            <h1 className="nw-display">{e.titre}</h1>
            <p className="nw-line nw-small"><MapPin size={12} />{e.lieu}, Monaco</p>
          </div>
        </div>
        <div className="nw-wrap nw-sec">
          <div className="nw-cols nw-cols-main">
            {tel && <BuyCard etat={etat} />}
            <div className="nw-stack">
              <h2 className="nw-h2">À propos</h2>
              <p className="nw-text nw-measure">Une heure de yoga doux face à la mer, au moment où le soleil se lève sur le Larvotto. Tous niveaux. Venez avec votre tapis, nous nous occupons du thé.</p>
              <div className="nw-card nw-list">
                <Item icon={<CalendarDays size={14} />} title="Dimanche 17 janvier 2027" sub="De 7:30 à 8:30. Ouverture 15 minutes avant." />
                <Item icon={<MapPin size={14} />} title="Plage du Larvotto" sub="Avenue Princesse Grace, Monaco" />
                <Item icon={<Ticket size={14} />} title="Billet nominatif" sub="Un prénom et un nom par place, vérifiés à l’entrée." />
              </div>
              <h2 className="nw-h2">Avec</h2>
              <div className="nw-card nw-line">
                <Avatar src={c.face} size="lg" />
                <div className="nw-grow"><strong className="nw-h3">{c.nom}</strong><span className="nw-small nw-muted nw-block">{c.metier}</span></div>
              </div>
              <WLink goto="w-evenements"><ChevronLeft size={13} />Tous les événements</WLink>
            </div>
            {!tel && <BuyCard etat={etat} />}
          </div>
        </div>
      </div>
      <PublicFoot />
    </>
  )
}

function AchatPage({ etat }) {
  const tel = useTel()
  const err = etat === 'erreur'
  const juste = etat === 'places'
  const [n, setN] = useState(juste ? 1 : 2)
  const e = EVENTS.yoga
  const recap = (
    <div className="nw-card nw-stack nw-buy">
      <div className="nw-line">
        <span className="nw-thumb"><img src={e.photo} alt="" /></span>
        <div className="nw-grow"><strong className="nw-h3">{e.titre}</strong><span className="nw-small nw-muted nw-block">Dim. 17 janv. · 7:30 · {e.lieu}</span></div>
      </div>
      <KV rows={[[`${n} place${n > 1 ? 's' : ''} × ${euros(e.prix)}`, euros(n * e.prix)], ['Total', euros(n * e.prix), true]]} />
      <Note tone="warning" icon={<TriangleAlert size={14} />} title="Billets non remboursables" text="Sauf si l’événement est annulé : vous êtes alors remboursé automatiquement." />
      <WBtn wide goto={err ? undefined : 'w-stripe-billets'}>Payer {euros(n * e.prix)}</WBtn>
      <p className="nw-meta nw-muted">Le paiement se fait sur une page sécurisée de Stripe. En payant, vous acceptez les conditions de vente.</p>
    </div>
  )
  return (
    <>
      <PublicTop slim />
      <div className="nw-content">
        <div className="nw-wrap nw-sec">
          <div className="nw-cols nw-cols-main">
            <div className="nw-stack">
              <WLink goto="w-evenement"><ChevronLeft size={13} />Retour à l’événement</WLink>
              <h1 className="nw-h1">Vos places</h1>
              {err && <ErrorSummary items={['Billet 2 : indiquez le nom.', 'E-mail : il manque le « @ ».']} />}
              {juste && <Note tone="warning" icon={<TriangleAlert size={14} />} title="Il ne reste qu’une place" text="Quelqu’un vient de prendre les autres. Vous pouvez continuer avec 1 place." />}
              <div className="nw-card nw-line nw-between">
                <div><h2 className="nw-h2">Nombre de places</h2><p className="nw-small nw-muted nw-p0">{juste ? '1 place restante' : '8 places restantes'}</p></div>
                <Stepper n={n} setN={setN} max={juste ? 1 : 8} />
              </div>
              <div className="nw-card nw-form">
                <div><h2 className="nw-h2">Un nom par billet</h2><p className="nw-small nw-muted nw-p0">Il s’affiche à l’entrée, au moment du scan.</p></div>
                <div className="nw-cols nw-cols-2"><WField label="Billet 1, prénom" value="Camille" /><WField label="Billet 1, nom" value="Laurent" /></div>
                {n > 1 && <div className="nw-cols nw-cols-2"><WField label="Billet 2, prénom" value="Hugo" /><WField label="Billet 2, nom" placeholder="Nom" value={err ? '' : 'Laurent'} error={err && 'Indiquez le nom de cette personne.'} /></div>}
              </div>
              <div className="nw-card nw-form">
                <div className="nw-line nw-between nw-wrapline"><h2 className="nw-h2">Vos coordonnées</h2><span className="nw-small">Déjà un compte ? <WLink goto="w-connexion">Se connecter</WLink></span></div>
                <div className="nw-cols nw-cols-2"><WField label="Prénom" value="Camille" /><WField label="Nom" value="Laurent" /></div>
                <WField label="E-mail" value={err ? 'camille.laurentexemple.fr' : 'camille.laurent@exemple.fr'} error={err && 'Il manque le « @ ». Exemple : prenom@exemple.fr'} help="Vos billets sont envoyés à cette adresse." />
                <WField label="Téléphone" value="06 12 34 56 78" help="Pour vous prévenir si l’événement change." />
              </div>
              {tel && recap}
            </div>
            {!tel && recap}
          </div>
        </div>
      </div>
    </>
  )
}

// Page de paiement hébergée par Stripe (Checkout). Réglables : logo, couleur
// de fond, couleur du bouton, police. Disposition et textes : ceux de Stripe.
function StripeCheckout({ mode = 'billets', etat }) {
  const tel = useTel()
  const abo = mode === 'abonnement'
  const refuse = etat === 'refuse'
  return (
    <div className="nw-stripe">
      <div className="nw-stripe-side">
        <div className="nw-stack">
          <button className="nw-line nw-stripe-back" aria-label="Revenir sur Nalyko" {...go(abo ? 'w-abonnement' : 'w-achat')}><ChevronLeft size={14} /><span className="nw-stripe-logo"><Sign size={14} wave="#fff8f3" /></span><b>Nalyko</b></button>
          <div>
            <p className="nw-small nw-muted nw-p0">{abo ? 'S’abonner à Abonnement coach' : 'Yoga au lever du soleil, 2 places'}</p>
            <p className="nw-display nw-num nw-p0">{abo ? 'XX,00 €' : '50,00 €'}{abo && <span className="nw-small nw-muted"> par mois</span>}</p>
          </div>
          {!abo && !tel && <div className="nw-kv nw-kv-onbrand"><div><span>Place × 2</span><b className="nw-num">50,00 €</b></div><div><span>Total dû</span><b className="nw-num">50,00 €</b></div></div>}
        </div>
      </div>
      <div className="nw-stripe-main">
        <div className="nw-form nw-stripe-form">
          {tel && <><WBtn tone="dark" wide label="Payer avec Apple Pay"><PayMark /></WBtn><div className="nw-or">Ou payer par carte</div></>}
          {!tel && <h2 className="nw-h2">Payer par carte</h2>}
          <WField label="E-mail" value={abo ? 'clara.morel@exemple.fr' : 'camille.laurent@exemple.fr'} />
          <div className="nw-field">
            <span className="nw-label">Informations de la carte</span>
            <div className={`nk-stripe-card${refuse ? ' nk-stripe-card-error' : ''}`}>
              <div><CreditCard size={14} /><span className="nk-stripe-num">{refuse ? '4000 0000 0000 0002' : '1234 1234 1234 1234'}</span><CarteMark /></div>
              <div className="nk-stripe-split"><span>MM / AA</span><span>CVC</span></div>
            </div>
            {refuse && <span className="nk-field-error"><CircleAlert size={12} />Votre carte a été refusée.</span>}
          </div>
          <WField label="Nom du titulaire de la carte" placeholder="Nom complet" />
          <WField label="Pays ou région" value="Monaco" select />
          <WBtn wide goto={refuse ? undefined : abo ? 'w-attente' : 'w-billet-confirme'}>{abo ? 'S’abonner' : 'Payer'}</WBtn>
          <p className="nw-meta nw-muted nw-center">Propulsé par Stripe · Conditions · Confidentialité</p>
        </div>
      </div>
    </div>
  )
}

function BilletConfirmePage() {
  return (
    <>
      <PublicTop on="evenements" />
      <div className="nw-content">
        <section className="nw-done">
          <div className="nw-wrap">
            <div className="nk-check"><Check size={22} strokeWidth={3} /></div>
            <h1 className="nw-display">C’est réservé.</h1>
            <p className="nw-lead">Vos 2 billets sont aussi partis par e-mail, à camille.laurent@exemple.fr.</p>
            <div className="nw-tickets"><TicketCard n={1} total={2} nom="Camille Laurent" /><TicketCard n={2} total={2} nom="Hugo Laurent" /></div>
            <div className="nw-done-actions"><WBtn wide><Download size={14} />Télécharger les billets en PDF</WBtn></div>
          </div>
        </section>
        <section className="nw-wrap nw-sec">
          <div className="nw-card nw-line nw-between nw-wrapline">
            <div className="nw-grow"><h2 className="nw-h2">Retrouvez vos billets à tout moment</h2><p className="nw-small nw-muted nw-p0">Créez un compte dans l’application Nalyko avec la même adresse e-mail : vos billets s’y ajoutent tout seuls.</p></div>
            <WBtn tone="ghost" goto="w-connexion">J’ai déjà un compte</WBtn>
          </div>
        </section>
      </div>
      <PublicFoot />
    </>
  )
}

function BilletLigne({ id, n, noms }) {
  const e = EVENTS[id]
  return (
    <div className="nw-card nw-line nw-wrapline">
      <span className="nw-thumb nw-thumb-lg"><img src={e.photo} alt="" /></span>
      <div className="nw-grow">
        <p className="nw-kicker">{e.date}</p>
        <strong className="nw-h2 nw-block">{e.titre}</strong>
        <span className="nw-small nw-muted nw-block">{e.lieu} · {n} billet{n > 1 ? 's' : ''} · {noms}</span>
      </div>
      <span className="nw-actions"><WBtn tone="ghost" sm goto="w-billet-confirme"><Eye size={12} />Voir</WBtn><WBtn tone="ghost" sm><Download size={12} />PDF</WBtn></span>
    </div>
  )
}
function MesBilletsPage({ etat }) {
  if (etat === 'sans-compte') {
    return (
      <>
        <PublicTop on="billets" />
        <div className="nw-content">
          <div className="nw-wrap nw-narrow nw-sec nw-stack">
            <WEmpty icon={<Ticket size={20} />} title="Connectez-vous pour voir vos billets" text="Vos billets achetés avec un compte sont rangés ici, avec leur PDF.">
              <WBtn tone="brand" goto="w-connexion">Se connecter</WBtn>
            </WEmpty>
            <Note tone="plain" icon={<Mail size={14} />} title="Acheté sans compte ?" text="Vos billets sont dans l’e-mail de confirmation. Créez un compte avec la même adresse : ils s’ajouteront ici." />
          </div>
        </div>
        <PublicFoot />
      </>
    )
  }
  return (
    <>
      <PublicTop on="billets" compte />
      <div className="nw-content">
        <div className="nw-wrap nw-sec nw-stack">
          <h1 className="nw-h1">Mes billets</h1>
          <Tabs items={[['À venir', etat === 'vide' ? 0 : 2], ['Passés']]} />
          {etat === 'vide' ? (
            <WEmpty icon={<Ticket size={20} />} title="Aucun billet à venir" text="Vos prochains billets s’affichent ici dès votre achat.">
              <WBtn tone="brand" goto="w-evenements">Voir les événements</WBtn>
            </WEmpty>
          ) : (
            <div className="nw-stack">
              <BilletLigne id="yoga" n={2} noms="Camille Laurent, Hugo Laurent" />
              <BilletLigne id="run" n={1} noms="Camille Laurent" />
            </div>
          )}
        </div>
      </div>
      <PublicFoot />
    </>
  )
}

function MenuTelPage() {
  return (
    <>
      <header className="nw-top">
        <span className="nk-logo"><Sign size={24} />nalyko</span>
        <div className="nw-top-right"><button className="nw-iconbtn" aria-label="Fermer le menu" {...go('w-evenements')}><X size={16} /></button></div>
      </header>
      <nav className="nw-wrap nw-sec nw-stack" aria-label="Menu">
        <div className="nw-card nw-list">
          <Item icon={<CalendarDays size={15} />} title="Événements" right={Ouvrir} goto="w-evenements" />
          <Item icon={<Ticket size={15} />} title="Mes billets" right={Ouvrir} goto="w-mes-billets" />
          <Item icon={<Sparkles size={15} />} title="Devenir coach" right={Ouvrir} goto="w-devenir-coach" />
        </div>
        <WBtn tone="brand" wide goto="w-connexion">Se connecter</WBtn>
        <div className="nw-card nw-card-soft nw-stack nw-stack-sm">
          <div><strong className="nw-h3">Vous cherchez un coach ?</strong><p className="nw-small nw-muted nw-p0">Les séances se réservent dans l’application.</p></div>
          <Stores />
        </div>
      </nav>
    </>
  )
}
function IntrouvablePage() {
  return (
    <>
      <PublicTop />
      <div className="nw-content">
        <div className="nw-wrap nw-sec">
          <WEmpty icon={<Search size={20} />} title="Cette page n’existe pas" text="Le lien est peut-être ancien, ou l’adresse mal recopiée.">
            <WBtn tone="brand" goto="w-evenements">Voir les événements</WBtn>
          </WEmpty>
        </div>
      </div>
      <PublicFoot />
    </>
  )
}

// ---------- B. Devenir coach, inscription, connexion ----------

// La fiche du coach telle que l'application la montre : la preuve, c'est le produit.
function FicheApercu({ id = 'clara', photo = PHOTO.posture }) {
  const c = COACHS[id]
  return (
    <div className="nw-apercu">
      <span className="nw-apercu-photo"><img src={photo} alt="" /></span>
      <div className="nw-apercu-body">
        <div className="nw-line"><Avatar src={c.face} size="md" /><div className="nw-grow"><strong className="nw-h3">{c.nom}</strong><span className="nw-meta nw-muted nw-block">{c.metier} · {c.quartier}</span></div><span className="nk-verified"><ShieldCheck size={11} />Vérifié</span></div>
        <div className="nw-line nw-between"><span className="nw-meta nw-muted">Prochains créneaux</span><strong className="nw-small nw-num">{c.prix} € l’heure</strong></div>
        <div className="nw-chips">{c.slots.map(([j, h]) => <span key={j + h} className="nw-chip">{j} {h}</span>)}</div>
      </div>
    </div>
  )
}

// Les boutons des deux magasins : un lien chacun, rien d'autre.
function PlayMark({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      <path d="M3 1.7v12.6c0 .5.5.8.9.5l10.8-6.3a.6.6 0 0 0 0-1L3.9 1.2c-.4-.3-.9 0-.9.5z" />
    </svg>
  )
}
function Stores() {
  return (
    <div className="nw-stores">
      <button className="nw-store" aria-label="Télécharger dans l’App Store"><AppleMark size={17} /><span><small>Télécharger dans l’</small><b>App Store</b></span></button>
      <button className="nw-store" aria-label="Disponible sur Google Play"><PlayMark /><span><small>Disponible sur</small><b>Google Play</b></span></button>
    </div>
  )
}

// L'application montrée dans une page du site : le vrai écran, en plus petit.
// Une image : rien ne s'y clique, un lecteur d'écran ne la lit pas.
function AppPhone({ children, bar = 'dark', home = 'dark', className = '' }) {
  return (
    <div className={`nw-appphone${className ? ` ${className}` : ''}`} aria-hidden="true" inert>
      <div className="nw-appphone-in"><PhoneFrame bar={bar} home={home}>{children}</PhoneFrame></div>
    </div>
  )
}

const SEMAINE_TYPE = [
  ['Lun.', [['9:00', FACE.sarah], ['12:30'], ['18:00', FACE.paul]]],
  ['Mar.', [['9:00'], ['12:30', FACE.lea], ['18:00', FACE.hugo]]],
  ['Mer.', [['9:00', FACE.ines], ['12:30'], ['18:00']]],
  ['Jeu.', [['9:00', FACE.sarah], ['12:30', FACE.thomas], ['18:00', FACE.lea]]],
  ['Ven.', [['9:00'], ['12:30', FACE.paul], ['18:00', FACE.hugo]]],
]

// L'accueil du site (Noé, 26 décembre 2026 : « vraiment effet wow », et de quoi
// télécharger l'application pour celui qui cherche une séance). Le soleil du logo
// se lève derrière la fiche du coach : la promesse et le produit d'un seul regard.
function DevenirCoachPage() {
  const tel = useTel()
  const [ouverte, setOuverte] = useState(0)
  const questions = [
    ['Quand suis-je payé ?', '48 heures après la fin de la séance, par virement sur votre compte bancaire. Les frais bancaires de Stripe sont déduits du versement.'],
    ['Que se passe-t-il si un client annule ?', 'Plus de 24 heures avant, il est remboursé et votre créneau se libère. Moins de 24 heures avant, ou s’il ne vient pas, vous êtes payé.'],
    ['Puis-je me déplacer à domicile ?', 'Oui, si vous le proposez. Pour chaque demande à domicile, vous avez 24 heures pour accepter ou refuser.'],
    ['Qui peut s’inscrire ?', 'Les professionnels du bien-être, du sport et de la médecine douce. Chaque profil est vérifié par notre équipe avant d’apparaître dans l’application.'],
    ['Comment arrêter ?', 'Depuis votre espace, à tout moment. L’abonnement s’arrête à la fin du mois payé, et vos séances déjà réservées sont maintenues.'],
  ]
  return (
    <>
      <div className="nw-content">
        <section className="nw-land">
          <PublicTop on="coach" hero />
          <span className="nw-land-sun" aria-hidden="true" />
          <div className="nw-wrap nw-land-copy">
            <p className="nw-land-tag"><span className="nw-faces">{['clara', 'marco', 'ines'].map((id) => <Avatar key={id} src={FACE[id]} size="sm" />)}</span>{tel ? 'Bien-être, sport, médecine douce' : 'Pour les coachs bien-être, sport et médecine douce'}</p>
            <h1 className="nw-land-title">Plus de clients. <em>Des séances payées d’avance.</em></h1>
            <p className="nw-lead">Nalyko montre votre profil aux personnes qui cherchent un coach près de chez elles. Elles réservent et paient dans l’application. Vous êtes payé après chaque séance.</p>
            <div className="nw-land-cta"><WBtn wide goto="w-inscription">Créer mon profil coach<ArrowRight size={14} /></WBtn><WBtn tone="onbrand" wide goto="w-app">Je cherche un coach</WBtn></div>
            <p className="nw-meta nw-land-meta">Sans engagement. Résiliable à tout moment.</p>
          </div>
          <div className="nw-land-stage" aria-hidden="true">
            <figure className="nw-land-shot nw-land-shot-a"><img src={PHOTO.boxe} alt="" /><figcaption>Sport</figcaption></figure>
            <figure className="nw-land-shot nw-land-shot-b"><img src={PHOTO.bol} alt="" /><figcaption>Médecine douce</figcaption></figure>
            <AppPhone bar="light"><FicheCoachScreen /></AppPhone>
            <div className="nw-float nw-land-float-a"><span className="nw-item-icon"><CalendarCheck size={14} /></span><div><strong>Nouvelle réservation</strong><small>Camille L. · demain à 9:00</small></div></div>
            <div className="nw-float nw-land-float-b"><span className="nw-item-icon"><Landmark size={14} /></span><div><strong>Versement en route</strong><small>Séance de lundi · jeudi sur votre compte</small></div></div>
          </div>
        </section>

        <section className="nw-wrap nw-facts">
          {[
            ['1 min', 'pour créer votre compte'],
            ['48 h', 'après la séance, votre argent arrive sur votre compte'],
            ['24 h', 'avant la séance : passé ce délai, une annulation vous est payée'],
          ].map(([n, texte]) => <div key={n} className="nw-fact"><b>{n}</b><span>{texte}</span></div>)}
        </section>

        <section className="nw-wrap nw-sec nw-stack">
          <div className="nw-land-head">
            <p className="nw-kicker">Pourquoi Nalyko</p>
            <h2 className="nw-land-h">Vous donnez vos séances. Nalyko s’occupe du reste.</h2>
          </div>
          <div className="nw-bento">
            <div className="nw-bento-card nw-bento-big">
              <div className="nw-stack nw-stack-sm">
                <h3 className="nw-h2">Des clients près de chez vous</h3>
                <p className="nw-small nw-muted nw-p0">Votre profil apparaît dans l’application, dans votre univers : bien-être, sport ou médecine douce.</p>
              </div>
              <div className="nw-bento-fiche">
                <p className="nw-meta nw-muted nw-p0">Votre fiche, telle que vos clients la voient</p>
                <FicheApercu />
              </div>
            </div>
            <div className="nw-bento-card">
              <div className="nw-stack nw-stack-sm">
                <h3 className="nw-h2">Un agenda qui se remplit seul</h3>
                <p className="nw-small nw-muted nw-p0">Vous donnez vos disponibilités. Vos clients choisissent un créneau libre, sans échange de messages.</p>
              </div>
              <div className="nw-week" aria-hidden="true">
                {SEMAINE_TYPE.map(([jour, creneaux]) => (
                  <div key={jour}>
                    <small>{jour}</small>
                    {creneaux.map(([h, face]) => <span key={h} className={`nw-week-slot${face ? ' nw-week-on' : ''}`}>{face && <img src={face} alt="" />}{h}</span>)}
                  </div>
                ))}
              </div>
            </div>
            <div className="nw-bento-card">
              <div className="nw-stack nw-stack-sm">
                <h3 className="nw-h2">Un paiement garanti</h3>
                <p className="nw-small nw-muted nw-p0">Le client paie à la réservation. Vous recevez votre argent 48 heures après la séance.</p>
              </div>
              <div className="nw-pay" aria-hidden="true">
                {[[FACE.sarah, 'Sophie L.', 'Lundi · 18:00'], [FACE.paul, 'Paul G.', 'Mardi · 12:30']].map(([face, nom, quand]) => (
                  <div key={nom} className="nw-pay-row"><Avatar src={face} size="sm" /><span className="nw-grow"><strong>{nom}</strong><small>{quand}</small></span><b className="nw-num">80 €</b><Pill tone="positive"><Check size={10} strokeWidth={3} />Payé</Pill></div>
                ))}
                <div className="nw-pay-foot"><Landmark size={13} />Versement jeudi sur votre compte</div>
              </div>
            </div>
          </div>
        </section>

        <section className="nw-band-soft">
          <div className="nw-wrap nw-sec nw-stack">
            <div className="nw-land-head">
              <p className="nw-kicker">Comment ça marche</p>
              <h2 className="nw-land-h">En ligne en trois étapes</h2>
            </div>
            <div className="nw-steps3">
              {[
                ['Créez votre profil', 'Photos, présentation, spécialités, tarif et lieux de séance.'],
                ['Recevez les réservations', 'Chaque séance arrive dans votre espace et par e-mail, déjà payée.'],
                ['Soyez payé', '48 heures après la séance, sur votre compte bancaire.'],
              ].map(([titre, texte], i) => <div key={titre} className="nw-step3"><b>{i + 1}</b><h3 className="nw-h2">{titre}</h3><p className="nw-small nw-muted nw-p0">{texte}</p></div>)}
            </div>
          </div>
        </section>

        <section className="nw-app-band" id="mk-w-app">
          <div className="nw-wrap nw-app-grid">
            <div className="nw-app-copy">
              <p className="nw-kicker">L’application</p>
              <h2 className="nw-land-h">Vous cherchez un coach ? Tout se passe dans l’application.</h2>
              <ul className="nw-bullets">
                <li><Check size={12} strokeWidth={3} />Les coachs près de chez vous, vérifiés par Nalyko</li>
                <li><Check size={12} strokeWidth={3} />Un créneau libre, réservé et payé dans l’application</li>
                <li><Check size={12} strokeWidth={3} />Vos séances et vos billets d’événements au même endroit</li>
              </ul>
              <div className="nw-app-get">
                {!tel && <div className="nw-app-qr"><Qr size={54} seed={11} label="QR code pour télécharger l’application" /><span>Scannez pour<br />télécharger</span></div>}
                <Stores />
              </div>
            </div>
            <div className="nw-app-phones">
              <AppPhone bar="brand"><ConfirmationScreen /></AppPhone>
              <AppPhone bar="brand"><AccueilScreen /></AppPhone>
            </div>
          </div>
        </section>

        <section className="nw-wrap nw-sec">
          <div className="nw-cols nw-cols-2 nw-cols-mid">
            <div className="nw-stack">
              <p className="nw-kicker">L’abonnement</p>
              <h2 className="nw-land-h">Un seul abonnement, tout compris</h2>
              <p className="nw-lead">Vous gardez le prix de vos séances. Seuls les frais bancaires de Stripe sont déduits de chaque versement.</p>
            </div>
            <div className="nw-card nw-card-brand nw-stack">
              <div><p className="nw-small nw-muted nw-p0">Abonnement coach</p><p className="nw-display nw-num nw-p0">XX € <span className="nw-small nw-muted">par mois</span></p></div>
              <ul className="nw-bullets">
                <li><Check size={12} strokeWidth={3} />Votre profil visible dans l’application</li>
                <li><Check size={12} strokeWidth={3} />Réservations et paiements en ligne</li>
                <li><Check size={12} strokeWidth={3} />Planning, disponibilités et absences</li>
                <li><Check size={12} strokeWidth={3} />Vos clients et leur historique</li>
                <li><Check size={12} strokeWidth={3} />Sans engagement, résiliable à tout moment</li>
              </ul>
              <WBtn wide goto="w-inscription">Créer mon profil coach</WBtn>
            </div>
          </div>
        </section>

        <section className="nw-wrap nw-narrow nw-sec nw-stack">
          <h2 className="nw-land-h">Questions fréquentes</h2>
          <div className="nw-faq">
            {questions.map(([q, r], i) => (
              <div key={q} className="nw-faq-item">
                <button aria-expanded={ouverte === i} onClick={() => setOuverte(ouverte === i ? -1 : i)}>{q}{ouverte === i ? <Minus size={13} /> : <Plus size={13} />}</button>
                {ouverte === i && <p>{r}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="nw-wrap nw-sec">
          <div className="nw-band nw-band-photo">
            <img src={PHOTO.coaching} alt="" />
            <div><h2 className="nw-land-h">Prêt à recevoir vos premiers clients ?</h2><p className="nw-lead">Créez votre compte, puis laissez-vous guider.</p></div>
            <WBtn wide goto="w-inscription">Créer mon profil coach{!tel && <ArrowRight size={14} />}</WBtn>
          </div>
        </section>
      </div>
      <PublicFoot />
    </>
  )
}

function AuthShell({ children, photo = PHOTO.pilates, titre, texte }) {
  const tel = useTel()
  return (
    <>
      <header className="nw-top">
        <button className="nk-logo" aria-label="Nalyko" {...go('w-devenir-coach')}><Sign size={tel ? 24 : 20} />nalyko</button>
      </header>
      <div className="nw-auth">
        <div className="nw-wrap nw-auth-form"><div className="nw-auth-col nw-stack">{children}</div></div>
        {!tel && (
          <div className="nw-auth-side">
            <img src={photo} alt="" />
            <h2 className="nw-h1">{titre}</h2>
            <p className="nw-small nw-p0">{texte}</p>
          </div>
        )}
      </div>
    </>
  )
}
function Sociaux({ verbe = 'Continuer' }) {
  return (
    <>
      <div className="nw-stack nw-stack-sm">
        <WBtn tone="dark" wide><AppleMark size={13} />{verbe} avec Apple</WBtn>
        <WBtn tone="ghost" wide><GoogleMark />{verbe} avec Google</WBtn>
      </div>
      <div className="nw-or">ou avec votre e-mail</div>
    </>
  )
}

function InscriptionPage({ etat }) {
  const err = etat === 'erreur'
  const deja = etat === 'deja'
  const zone = etat === 'zone'
  return (
    <AuthShell titre="Votre profil devant ceux qui cherchent un coach." texte="Trois étapes après votre compte : votre profil, vos paiements, votre abonnement. Vous pouvez vous arrêter et reprendre.">
      <div><h1 className="nw-h1">Créez votre compte coach</h1><p className="nw-small nw-muted nw-p0">Déjà un compte ? <WLink goto="w-connexion">Se connecter</WLink></p></div>
      {err && <ErrorSummary items={['Nom : indiquez votre nom.', 'Téléphone : il manque des chiffres.', 'Mot de passe : 8 caractères au moins.']} />}
      {!err && !deja && !zone && <Sociaux />}
      <div className="nw-form">
        <div className="nw-cols nw-cols-2 nw-cols-keep"><WField label="Prénom" value="Clara" /><WField label="Nom" placeholder="Nom" value={err ? '' : 'Morel'} error={err && 'Indiquez votre nom.'} /></div>
        <WField label="E-mail" value="clara.morel@exemple.fr" error={deja && 'Un compte existe déjà avec cette adresse.'} />
        {deja && <div className="nw-line nw-wrapline"><WBtn tone="brand" sm goto="w-connexion">Me connecter</WBtn><WLink goto="w-mdp-oublie">Mot de passe oublié ?</WLink></div>}
        <WField label="Téléphone" value={err ? '06 12 34' : '06 12 34 56 78'} error={err && 'Il manque des chiffres. Exemple : 06 12 34 56 78'} help="Vos clients le voient après avoir réservé." />
        <WField label="Où exercez-vous ?" value={zone ? 'France' : 'Monaco'} select />
        {zone && <Note tone="plain" icon={<Globe size={14} />} title="Bientôt disponible dans votre région" text="Pour l’instant, Nalyko est ouvert aux coachs de Monaco. L’inscription ouvrira en France plus tard." />}
        <WField label="Mot de passe" value={err ? '••••••' : '••••••••••'} error={err && '8 caractères au moins.'} help="8 caractères au moins." trailing={<Eye size={14} />} />
        <WBtn wide goto={err || deja ? undefined : 'w-email'} disabled={zone}>Créer mon compte</WBtn>
        <p className="nw-meta nw-muted nw-p0">En créant un compte, vous acceptez les <u>conditions d’utilisation</u> et la <u>politique de confidentialité</u>.</p>
      </div>
    </AuthShell>
  )
}

function ConnexionPage({ etat }) {
  const faux = etat === 'faux'
  return (
    <AuthShell photo={PHOTO.mer} titre="Content de vous revoir." texte="Un seul compte pour l’application et le site.">
      <div><h1 className="nw-h1">Connexion</h1><p className="nw-small nw-muted nw-p0">Vous êtes coach et n’avez pas de compte ? <WLink goto="w-inscription">Créer mon profil</WLink></p></div>
      {etat === 'expiree' && <Note tone="warning" icon={<Clock3 size={14} />} title="Votre session a expiré" text="Reconnectez-vous pour reprendre où vous en étiez. Rien n’est perdu." />}
      {faux && <div className="nw-errors" role="alert"><strong><CircleAlert size={14} />E-mail ou mot de passe incorrect</strong></div>}
      <Sociaux verbe="Se connecter" />
      <div className="nw-form">
        <WField label="E-mail" value="clara.morel@exemple.fr" />
        <WField label="Mot de passe" value={faux ? '' : '••••••••••'} placeholder="Votre mot de passe" focus={faux} trailing={<Eye size={14} />} />
        <div className="nw-line nw-between"><span /><WLink goto="w-mdp-oublie">Mot de passe oublié ?</WLink></div>
        <WBtn wide goto={faux ? undefined : 'w-coach-tableau'}>Se connecter</WBtn>
      </div>
    </AuthShell>
  )
}

function MotDePasseOubliePage({ etat }) {
  const envoye = etat === 'envoye'
  return (
    <AuthShell photo={PHOTO.mer} titre="Un lien, et c’est reparti." texte="Pensez à regarder aussi vos courriers indésirables.">
      <WLink goto="w-connexion"><ChevronLeft size={13} />Retour à la connexion</WLink>
      {envoye ? (
        <WEmpty icon={<Mail size={20} />} title="Regardez vos e-mails" text="Si un compte existe avec clara.morel@exemple.fr, un lien pour choisir un nouveau mot de passe vient de partir.">
          <WLink>Renvoyer le lien</WLink>
        </WEmpty>
      ) : (
        <>
          <div><h1 className="nw-h1">Mot de passe oublié</h1><p className="nw-small nw-muted nw-p0">Indiquez votre adresse : nous vous envoyons un lien pour en choisir un nouveau.</p></div>
          <div className="nw-form"><WField label="E-mail" value="clara.morel@exemple.fr" focus /><WBtn wide goto="w-mdp-envoye">Recevoir le lien</WBtn></div>
        </>
      )}
    </AuthShell>
  )
}

function EmailAConfirmerPage() {
  return (
    <AuthShell titre="Plus qu’un clic." texte="Ensuite : votre profil, vos paiements, votre abonnement.">
      <WEmpty icon={<Mail size={20} />} title="Confirmez votre adresse e-mail" text="Nous venons d’envoyer un lien à clara.morel@exemple.fr. Ouvrez-le pour continuer.">
        <WBtn tone="brand" goto="w-profil">J’ai cliqué sur le lien</WBtn>
        <WLink>Renvoyer l’e-mail</WLink>
        <WLink goto="w-inscription">Modifier mon adresse</WLink>
      </WEmpty>
    </AuthShell>
  )
}

// ---------- C. Mise en route du coach : 3 étapes, puis la validation ----------

const ETAPES = ['Profil et tarifs', 'Paiements', 'Abonnement']
function MiseEnRoute({ etape, fait = etape - 1, children, etroit = false }) {
  const tel = useTel()
  return (
    <>
      <header className="nw-top">
        <span className="nk-logo"><Sign size={tel ? 24 : 20} />nalyko</span>
        <div className="nw-top-right"><span className="nw-line nw-small nw-muted"><CircleCheck size={12} />{tel ? 'Enregistré' : 'Tout est enregistré'}</span>{!tel && <WBtn tone="ghost" sm>Reprendre plus tard</WBtn>}</div>
      </header>
      <div className="nw-content">
        <div className={`nw-wrap nw-sec nw-stack${etroit ? ' nw-narrow' : ''}`}>
          <ol className="nw-steps" aria-label="Étapes de la mise en route">
            {ETAPES.map((nom, i) => {
              const done = i < fait
              const on = i === etape - 1 && !done
              return <li key={nom} className={`nw-step${done ? ' nw-step-done' : on ? ' nw-step-on' : ''}`} aria-current={on ? 'step' : undefined}><i>{done ? <Check size={10} strokeWidth={3} /> : i + 1}</i>{nom}</li>
            })}
          </ol>
          {children}
        </div>
      </div>
    </>
  )
}

function ProfilPage({ etat }) {
  const tel = useTel()
  const lourde = etat === 'photo'
  const [domicile, setDomicile] = useState(true)
  const [univers, setUnivers] = useState('Bien-être')
  const apercu = (
    <div className="nw-stack nw-stack-sm nw-buy">
      <p className="nw-meta nw-muted nw-p0">Ce que verront vos clients</p>
      <FicheApercu />
      <p className="nw-meta nw-muted nw-p0">L’aperçu suit ce que vous écrivez.</p>
    </div>
  )
  return (
    <MiseEnRoute etape={1}>
      <div><h1 className="nw-h1">Votre profil et vos tarifs</h1><p className="nw-small nw-muted nw-p0">C’est ce que vos clients voient avant de réserver. Vous pourrez tout modifier ensuite.</p></div>
      <div className="nw-cols nw-cols-main">
        <div className="nw-stack">
          <div className="nw-card nw-form">
            <div><h2 className="nw-h2">Photos</h2><p className="nw-small nw-muted nw-p0">La première est votre photo principale. Montrez-vous en séance.</p></div>
            <div className="nw-photos">
              <span><img src={PHOTO.posture} alt="" /></span>
              <span><img src={PHOTO.pilates} alt="" /></span>
              <span><img src={PHOTO.mer} alt="" /></span>
              <button className="nw-photo-add"><Plus size={16} />Ajouter</button>
            </div>
            {lourde && <span className="nk-field-error"><CircleAlert size={12} />« seance-plage.heic » dépasse 10 Mo. Choisissez une photo plus légère.</span>}
          </div>
          <div className="nw-card nw-form">
            <h2 className="nw-h2">Présentation</h2>
            <WField label="Quelques lignes sur vous" area value="Professeure de yoga et de Pilates depuis 9 ans. Je travaille le souffle, la posture et la détente, à votre rythme, que vous débutiez ou non." help="Votre parcours, votre façon de travailler, pour qui." />
            <div className="nw-field">
              <span className="nw-label">Votre univers</span>
              <div className="nw-chips" role="radiogroup" aria-label="Votre univers">{['Bien-être', 'Sport', 'Médecine douce'].map((u) => <button key={u} role="radio" aria-checked={univers === u} className={`nw-chip${univers === u ? ' nw-chip-on' : ''}`} onClick={() => setUnivers(u)}>{u}</button>)}</div>
            </div>
            <div className="nw-field">
              <span className="nw-label">Vos spécialités</span>
              <div className="nw-chips"><span className="nw-chip nw-chip-on">Yoga<X size={11} /></span><span className="nw-chip nw-chip-on">Pilates<X size={11} /></span><button className="nw-chip"><Plus size={11} />Ajouter</button></div>
            </div>
          </div>
          <div className="nw-card nw-form">
            <h2 className="nw-h2">Tarif</h2>
            <WField label="Tarif pour une heure" value="80" trailing={<span className="nw-muted">€ TTC</span>} help="Une séance dure 1 heure au moins, puis par tranches de 30 minutes. Le prix se calcule tout seul." />
          </div>
          <div className="nw-card nw-form">
            <h2 className="nw-h2">Lieux de séance</h2>
            <WField label="Adresse ou salle" value="Studio Larvotto, av. Princesse Grace" /><WField label="Quartier" value="Larvotto" select />
            <WCheck on={domicile} onClick={() => setDomicile(!domicile)}>Je me déplace aussi au domicile de mes clients</WCheck>
            {domicile && <WField label="Zone de déplacement" optional value="Monaco, Beausoleil, Cap-d’Ail" help="Pour chaque demande à domicile, vous acceptez ou refusez." />}
          </div>
          {tel && apercu}
          <div className="nw-line nw-between"><WLink goto="w-email"><ChevronLeft size={13} />Retour</WLink><WBtn wide goto="w-paiements">Continuer</WBtn></div>
        </div>
        {!tel && apercu}
      </div>
    </MiseEnRoute>
  )
}

const STRIPE_ETATS = {
  rien: { pill: ['neutral', 'Pas commencé'], titre: 'Activez vos paiements', texte: 'Vous allez sur une page de Stripe, puis vous revenez ici.', bouton: 'Continuer chez Stripe' },
  incomplet: { pill: ['warning', 'À compléter'], titre: 'Il manque une information', texte: 'Stripe attend encore votre pièce d’identité. Vos réponses déjà données sont gardées.', bouton: 'Reprendre chez Stripe' },
  verification: { pill: ['brand', 'En cours de vérification'], titre: 'Stripe vérifie vos documents', texte: 'Cela peut prendre quelques jours. Nous vous prévenons par e-mail. En attendant, continuez votre mise en route.' },
  valide: { pill: ['positive', 'Activé'], titre: 'Vos paiements sont activés', texte: 'Vos versements arriveront sur le compte se terminant par 4821.' },
}
function PaiementsPage({ etat = 'rien' }) {
  const s = STRIPE_ETATS[etat]
  const icones = { rien: <Landmark size={16} />, incomplet: <TriangleAlert size={16} />, verification: <Clock3 size={16} />, valide: <CircleCheck size={16} /> }
  return (
    <MiseEnRoute etape={2} fait={etat === 'valide' ? 2 : 1} etroit>
      <div><h1 className="nw-h1">Recevoir vos paiements</h1><p className="nw-small nw-muted nw-p0 nw-measure">Vos clients paient par carte. Notre partenaire Stripe vérifie votre identité, puis verse votre argent sur votre compte bancaire, 48 heures après chaque séance.</p></div>
      <div className={`nw-card nw-stack${etat === 'valide' ? ' nw-card-ok' : ''}`}>
        <div className="nw-line nw-between nw-statehead"><span className="nw-line"><span className="nw-item-icon">{icones[etat]}</span><h2 className="nw-h2">{s.titre}</h2></span><Pill tone={s.pill[0]}>{s.pill[1]}</Pill></div>
        <p className="nw-small nw-muted nw-p0">{s.texte}</p>
        {s.bouton && <WBtn wide goto="w-stripe-connect">{s.bouton}<ExternalLink size={13} /></WBtn>}
      </div>
      {(etat === 'rien' || etat === 'incomplet') && (
        <div className="nw-card nw-stack nw-stack-sm">
          <h2 className="nw-h2">À préparer</h2>
          <ul className="nw-bullets">
            <li><Check size={12} strokeWidth={3} />Une pièce d’identité (carte ou passeport)</li>
            <li><Check size={12} strokeWidth={3} />L’IBAN du compte qui recevra vos versements</li>
            <li><Check size={12} strokeWidth={3} />L’adresse de votre activité</li>
            <li><Check size={12} strokeWidth={3} />En société : son numéro d’immatriculation</li>
          </ul>
          <p className="nw-meta nw-muted nw-p0">Nalyko ne voit ni votre pièce d’identité ni votre IBAN : ils restent chez Stripe.</p>
        </div>
      )}
      <div className="nw-line nw-between">
        <WLink goto="w-profil"><ChevronLeft size={13} />Retour</WLink>
        {etat === 'rien' || etat === 'incomplet' ? <WLink goto="w-abonnement">Continuer et y revenir plus tard</WLink> : <WBtn wide tone={etat === 'valide' ? '' : 'brand'} goto="w-abonnement">Continuer</WBtn>}
      </div>
    </MiseEnRoute>
  )
}

// Inscription du coach chez Stripe (Connect), page hébergée : nom, couleur et
// icône de Nalyko. L'ordre des questions et les textes sont ceux de Stripe.
function StripeConnectPage() {
  const tel = useTel()
  return (
    <div className="nw-stripe">
      <div className="nw-stripe-side">
        <div className="nw-stack">
          <span className="nw-line"><span className="nw-stripe-logo"><Sign size={14} wave="#fff8f3" /></span><b>Nalyko</b></span>
          <p className="nw-h1 nw-p0">Nalyko fait appel à Stripe pour vous verser vos paiements.</p>
          {!tel && <ul className="nw-bullets"><li><Check size={12} strokeWidth={3} />Vos informations personnelles</li><li><span className="nw-dot" />Votre activité</li><li><span className="nw-dot" />Votre compte bancaire</li><li><span className="nw-dot" />Vérification</li></ul>}
        </div>
      </div>
      <div className="nw-stripe-main">
        <div className="nw-form nw-stripe-form">
          <div><h2 className="nw-h2">Vérifiez vos informations personnelles</h2><p className="nw-small nw-muted nw-p0">Ces informations servent à confirmer votre identité.</p></div>
          <div className="nw-cols nw-cols-2 nw-cols-keep"><WField label="Prénom" value="Clara" /><WField label="Nom" value="Morel" /></div>
          <WField label="Date de naissance" placeholder="JJ / MM / AAAA" />
          <WField label="Adresse du domicile" placeholder="Adresse" />
          <WField label="Numéro de téléphone" value="06 12 34 56 78" />
          <WBtn wide goto="w-paiements-verification">Continuer</WBtn>
          <WLink goto="w-paiements-incomplet">Enregistrer pour plus tard</WLink>
          <p className="nw-meta nw-muted nw-center">Propulsé par Stripe · Conditions · Confidentialité</p>
        </div>
      </div>
    </div>
  )
}

function AbonnementPage() {
  return (
    <MiseEnRoute etape={3} fait={2} etroit>
      <div><h1 className="nw-h1">Votre abonnement</h1><p className="nw-small nw-muted nw-p0">Dernière étape. Ensuite, notre équipe valide votre profil et il apparaît dans l’application.</p></div>
      <div className="nw-card nw-card-brand nw-stack">
        <div className="nw-line nw-between"><div><p className="nw-small nw-muted nw-p0">Abonnement coach</p><p className="nw-display nw-num nw-p0">XX € <span className="nw-small nw-muted">par mois</span></p></div><span className="nk-pill nw-pill-onbrand">Essai gratuit : XX jours</span></div>
        <ul className="nw-bullets">
          <li><Check size={12} strokeWidth={3} />Votre profil visible dans l’application</li>
          <li><Check size={12} strokeWidth={3} />Réservations et paiements en ligne</li>
          <li><Check size={12} strokeWidth={3} />Planning, disponibilités et absences</li>
          <li><Check size={12} strokeWidth={3} />Vos clients et leur historique</li>
        </ul>
      </div>
      <div className="nw-card nw-list">
        <Item icon={<RotateCcw size={14} />} title="Sans engagement" sub="Vous résiliez quand vous voulez, depuis votre espace. L’abonnement s’arrête à la fin du mois payé." />
        <Item icon={<CreditCard size={14} />} title="Paiement par carte, chaque mois" sub="Sur une page sécurisée de Stripe. Vos factures sont dans votre espace." />
      </div>
      <div className="nw-line nw-between"><WLink goto="w-paiements"><ChevronLeft size={13} />Retour</WLink><WBtn wide goto="w-stripe-abonnement">Continuer vers le paiement<ExternalLink size={13} /></WBtn></div>
    </MiseEnRoute>
  )
}

function AttentePage({ etat = 'attente' }) {
  const E = {
    attente: { icon: <Clock3 size={22} />, pill: ['brand', 'En cours de validation'], titre: 'Votre profil est en cours de validation', texte: 'Notre équipe vérifie chaque profil avant de le montrer dans l’application. Nous vous écrivons dès que c’est fait.' },
    valide: { icon: <Check size={22} strokeWidth={3} />, pill: ['positive', 'En ligne'], titre: 'Votre profil est en ligne', texte: 'Vos clients peuvent vous trouver et réserver. Chaque réservation arrive dans votre espace et par e-mail.' },
    corriger: { icon: <TriangleAlert size={22} />, pill: ['warning', 'À corriger'], titre: 'Un point à corriger avant la mise en ligne', texte: 'Corrigez-le, puis renvoyez votre profil : nous le regardons à nouveau.' },
  }[etat]
  return (
    <MiseEnRoute etape={3} fait={3} etroit>
      <div className="nw-card nw-stack nw-center nw-statut">
        <span className={`nw-statut-mark nw-statut-${etat}`}>{E.icon}</span>
        <Pill tone={E.pill[0]}>{E.pill[1]}</Pill>
        <h1 className="nw-h1">{E.titre}</h1>
        <p className="nw-small nw-muted nw-p0">{E.texte}</p>
        {etat === 'corriger' && <blockquote className="nw-quote"><small>Message de l’équipe Nalyko</small>Votre photo principale est floue. Remplacez-la par un portrait net, pris de face.</blockquote>}
        {etat === 'attente' && <WBtn tone="brand" wide goto="w-coach-planning">Préparer mon planning</WBtn>}
        {etat === 'valide' && <WBtn wide goto="w-coach-tableau">Ouvrir mon espace</WBtn>}
        {etat === 'corriger' && <WBtn wide goto="w-profil">Corriger mon profil</WBtn>}
      </div>
      {etat === 'attente' && (
        <div className="nw-card nw-list">
          <Item icon={<CalendarDays size={14} />} title="Réglez vos disponibilités" sub="Vos créneaux seront prêts le jour où votre profil passe en ligne." right={Ouvrir} goto="w-coach-planning" />
          <Item icon={<UserRound size={14} />} title="Relisez votre profil" sub="Vous pouvez encore le modifier." right={Ouvrir} goto="w-profil" />
        </div>
      )}
    </MiseEnRoute>
  )
}

// ---------- D. Espace coach : chaque écran répond à une question ----------

const NAV_COACH = [
  ['tableau', 'Tableau de bord', LayoutDashboard, 'w-coach-tableau', 'Accueil'],
  ['planning', 'Planning', CalendarDays, 'w-coach-planning'],
  ['reservations', 'Réservations', CalendarCheck, 'w-coach-reservations', null, 2],
  ['clients', 'Clients', Users, 'w-coach-clients'],
]
const NAV_ADMIN = [
  ['tableau', 'Tableau de bord', LayoutDashboard, 'w-admin-tableau'],
  ['coachs', 'Coachs', Users, 'w-admin-coachs', null, 3],
  ['particuliers', 'Particuliers', UserRound, 'w-admin-particuliers'],
  ['reservations', 'Réservations', CalendarCheck, 'w-admin-reservations', null, 2],
  ['evenements', 'Événements', Ticket, 'w-admin-evenements'],
  ['paiements', 'Paiements', Landmark, 'w-admin-paiements'],
  ['reglages', 'Réglages', Settings, 'w-admin-reglages'],
]
// Navigation persistante : la rubrique ouverte est marquée, le compte et le rôle restent visibles.
function Espace({ role = 'coach', on, banner, children }) {
  const tel = useTel()
  const admin = role === 'admin'
  const nav = admin ? NAV_ADMIN : NAV_COACH
  if (tel) {
    const [, nom, Icon] = nav.find((x) => x[0] === on) || nav[0]
    return (
      <>
        <div className="nw-appbar">
          <span className="nk-logo"><Sign size={22} />nalyko</span>
          <Pill tone="brand">{admin ? 'Administration' : 'Coach'}</Pill>
          <span className="nw-grow" />
          <button className="nw-me" aria-label={admin ? 'Mon compte, administrateur' : 'Mon compte, Clara Morel'} {...go(admin ? undefined : 'w-coach-compte')}><i>{admin ? 'AD' : 'CM'}</i><ChevronDown size={12} /></button>
        </div>
        {admin ? (
          <button className="nw-section-select" aria-label="Changer de rubrique"><span className="nw-line"><Icon size={15} />{nom}</span><ChevronDown size={14} /></button>
        ) : (
          <nav className="nw-appnav" aria-label="Espace coach">
            {nav.map((x) => {
              const Icone = x[2]
              return <button key={x[0]} className={x[0] === on ? 'nw-on' : ''} aria-current={x[0] === on ? 'page' : undefined} {...go(x[3])}><Icone size={16} />{x[4] || x[1]}</button>
            })}
          </nav>
        )}
        {banner}
        <main className="nw-main">{children}</main>
      </>
    )
  }
  return (
    <div className="nw-app">
      <aside className="nw-side">
        <span className="nk-logo"><Sign size={20} />nalyko</span>
        <nav className="nw-nav" aria-label={admin ? 'Administration' : 'Espace coach'}>
          {nav.map((x) => {
            const Icone = x[2]
            return <button key={x[0]} className={x[0] === on ? 'nw-on' : ''} aria-current={x[0] === on ? 'page' : undefined} {...go(x[3])}><Icone size={13} />{x[1]}{x[5] && <b>{x[5]}</b>}</button>
          })}
        </nav>
        <div className="nw-side-foot">
          {!admin && (
            <nav className="nw-nav" aria-label="Mon compte">
              <button {...go('w-profil')}><UserRound size={13} />Mon profil</button>
              <button {...go('w-mes-billets')}><Ticket size={13} />Mes billets</button>
              <button {...go('w-stripe-portail')}><CreditCard size={13} />Mon abonnement<ExternalLink size={10} /></button>
              <button><CircleHelp size={13} />Aide</button>
            </nav>
          )}
          <div className="nw-account">
            {admin ? <span className="nw-ini">AD</span> : <Avatar src={FACE.clara} size="md" />}
            <div><strong>{admin ? 'Équipe Nalyko' : 'Clara Morel'}</strong><small>{admin ? 'Administrateur' : 'Coach · profil en ligne'}</small></div>
          </div>
          <nav className="nw-nav"><button {...go('w-connexion')}><LogOut size={13} />Se déconnecter</button></nav>
        </div>
      </aside>
      <div className="nw-app-body">{banner}<main className="nw-main">{children}</main></div>
    </div>
  )
}
function Tete({ titre, sous, children }) {
  return <div className="nw-main-head"><div><h1 className="nw-h1">{titre}</h1>{sous && <p>{sous}</p>}</div>{children && <div className="nw-actions">{children}</div>}</div>
}
function Bloc({ titre, n, lien, goto, children, flush = false }) {
  return (
    <section className={`nw-card${flush ? ' nw-card-flush' : ''}`}>
      <div className="nw-card-head"><h2 className="nw-h2 nw-line">{titre}{n != null && <span className="nw-count">{n}</span>}</h2>{lien && <WLink goto={goto}>{lien}</WLink>}</div>
      {children}
    </section>
  )
}

function CoachTableau({ etat }) {
  const premier = etat === 'premier'
  const banner = etat === 'impaye' && (
    <div className="nw-banner" role="alert">
      <CircleAlert size={15} />
      <span><strong>Le paiement de votre abonnement n’est pas passé.</strong> Votre profil n’est plus visible dans l’application. Vos séances déjà réservées sont maintenues.</span>
      <WBtn tone="brand" sm goto="w-stripe-portail">Mettre à jour ma carte</WBtn>
    </div>
  )
  return (
    <Espace on="tableau" banner={banner}>
      <Tete titre="Bonjour Clara" sous="Mardi 12 janvier" />
      {premier ? (
        <>
          <div className="nw-card nw-card-brand nw-stack nw-stack-sm">
            <span className="nk-pill nw-pill-onbrand"><CircleCheck size={10} />Profil en ligne</span>
            <h2 className="nw-h1">Vos clients peuvent maintenant vous trouver</h2>
            <p className="nw-small nw-muted nw-p0">Vos premières réservations arriveront ici, et par e-mail.</p>
          </div>
          <Bloc titre="Pour bien démarrer">
            <div className="nw-list">
              <Item icon={<CalendarDays size={14} />} title="Vérifiez vos disponibilités" sub="Sans créneau ouvert, personne ne peut réserver." right={Ouvrir} goto="w-coach-planning" />
              <Item icon={<UserRound size={14} />} title="Relisez votre profil" sub="C’est lui qui donne envie de réserver." right={Ouvrir} goto="w-profil" />
            </div>
          </Bloc>
        </>
      ) : (
        <>
          <section className="nw-stack nw-stack-sm">
            <h2 className="nw-h2 nw-line">À traiter<span className="nw-count">2</span></h2>
            <div className="nw-cols nw-cols-2">
              <div className="nw-card nw-stack nw-stack-sm">
                <div className="nw-line nw-between nw-wrapline"><Pill tone="danger"><Flag size={10} />Signalement</Pill><span className="nw-meta nw-strong">Répondre avant aujourd’hui 14:00</span></div>
                <div><strong className="nw-h3">Julien Marchand</strong><span className="nw-small nw-muted nw-block">Séance du samedi 9 janvier. Votre versement est suspendu.</span></div>
                <div><WBtn tone="brand" sm goto="w-coach-signalement">Répondre</WBtn></div>
              </div>
              <div className="nw-card nw-stack nw-stack-sm">
                <div className="nw-line nw-between nw-wrapline"><Pill tone="warning"><House size={10} />Demande à domicile</Pill><span className="nw-meta nw-strong">Répondre avant mercredi 18:00</span></div>
                <div><strong className="nw-h3">Camille Laurent</strong><span className="nw-small nw-muted nw-block">Jeudi 14 janvier, 18:00 à 19:00, à Monte-Carlo.</span></div>
                <div><WBtn tone="brand" sm goto="w-coach-demande">Voir la demande</WBtn></div>
              </div>
            </div>
          </section>
          <div className="nw-cols nw-cols-main">
            <Bloc titre="Aujourd’hui" lien="Voir le planning" goto="w-coach-planning">
              <div className="nw-list">
                <Item time="9:00" title="Sophie Lemaire" sub="1 h · Studio Larvotto" right={<Pill tone="positive">Confirmée</Pill>} goto="w-coach-reservation" />
                <Item time="12:30" title="Nadia Benali" sub="1 h 30 · à domicile, Fontvieille" right={<Pill tone="positive">Confirmée</Pill>} goto="w-coach-reservation" />
                <Item time="18:00" title="Paul Girard" sub="1 h · Studio Larvotto" right={<Pill tone="positive">Confirmée</Pill>} goto="w-coach-reservation" />
              </div>
            </Bloc>
            <div className="nw-stack">
              <div className="nw-card nw-card-brand nw-stat">
                <small>À recevoir</small>
                <strong>196,50 €</strong>
                <span>2 séances. Prochain versement jeudi 14 janvier.</span>
              </div>
              <div className="nw-cols nw-cols-2 nw-cols-keep">
                <Stat label="Versé ce mois-ci" value="628,40 €" />
                <Stat label="Séances à venir" value="6" />
              </div>
            </div>
          </div>
          <Bloc titre="Dernières réservations" lien="Toutes les réservations" goto="w-coach-reservations">
            <Table
              head={['Client', 'Séance', 'Lieu', 'Montant', 'État']}
              grid="1.3fr 1.2fr 1fr 80px 110px"
              badge={4}
              right={[3]}
              rows={[
                { key: 'lea', cells: ['Léa Fontaine', 'Sam. 16 janv. · 10:00', 'Studio Larvotto', '120,00 €', <Pill key="p" tone="positive">Confirmée</Pill>], goto: 'w-coach-reservation' },
                { key: 'paul', cells: ['Paul Girard', 'Ven. 15 janv. · 9:00', 'Studio Larvotto', '80,00 €', <Pill key="p" tone="positive">Confirmée</Pill>], goto: 'w-coach-reservation' },
                { key: 'camille', cells: ['Camille Laurent', 'Jeu. 14 janv. · 18:00', 'À domicile', '80,00 €', <Pill key="p" tone="warning">Demande</Pill>], goto: 'w-coach-demande' },
              ]}
            />
          </Bloc>
        </>
      )}
    </Espace>
  )
}

const SEMAINE = [
  ['Lundi', ['9:00 à 12:00', '14:00 à 19:00']],
  ['Mardi', ['9:00 à 13:00', '17:00 à 20:00']],
  ['Mercredi', []],
  ['Jeudi', ['9:00 à 12:00', '14:00 à 19:00']],
  ['Vendredi', ['9:00 à 13:00']],
  ['Samedi', ['9:00 à 12:00']],
  ['Dimanche', []],
]
function CoachPlanning({ etat }) {
  const tel = useTel()
  const vide = etat === 'vide'
  return (
    <Espace on="planning">
      <Tete titre="Planning et disponibilités" sous="Vos clients ne peuvent réserver que dans ces créneaux.">
        {!tel && <WBtn goto="w-coach-planning">Enregistrer</WBtn>}
      </Tete>
      {vide && <Note tone="warning" icon={<TriangleAlert size={14} />} title="Aucun créneau ouvert" text="Tant que vous n’ouvrez aucun jour, personne ne peut réserver de séance avec vous." />}
      <div className="nw-cols nw-cols-main">
        <div className="nw-stack">
          <Bloc titre="Semaine type">
            <div className="nw-list">
              {SEMAINE.map(([jour, plages]) => {
                const ouvert = !vide && plages.length > 0
                return (
                  <div key={jour} className="nw-day-row">
                    <span><span className={`nk-toggle${ouvert ? ' nk-toggle-on' : ''}`} role="switch" aria-checked={ouvert} aria-label={jour} />{jour}</span>
                    <span className="nw-ranges">
                      {ouvert ? plages.map((p) => <span key={p} className="nw-range">{p}<X size={10} /></span>) : <span className="nw-range nw-range-off">Fermé</span>}
                      {ouvert && (tel
                        ? <button className="nw-range nw-range-add" aria-label={`Ajouter une plage le ${jour.toLowerCase()}`}><Plus size={12} />Ajouter</button>
                        : <button className="nw-more" aria-label={`Ajouter une plage le ${jour.toLowerCase()}`}><Plus size={13} /></button>)}
                    </span>
                    {ouvert ? <button className="nw-more" aria-label={`Copier le ${jour.toLowerCase()} vers d’autres jours`}><Copy size={12} /></button> : <span />}
                  </div>
                )
              })}
            </div>
          </Bloc>
          <Bloc titre="Exceptions et absences">
            <div className="nw-list">
              <Item icon={<CalendarClock size={14} />} title="Samedi 16 janvier" sub="Ouvert de 9:00 à 11:00 seulement" right={<button className="nw-more" aria-label="Modifier l’exception du 16 janvier"><Pencil size={12} /></button>} />
              <Item icon={<CalendarOff size={14} />} title="Du 8 au 14 février" sub="Absent. Aucune réservation possible." right={<button className="nw-more" aria-label="Modifier l’absence du 8 au 14 février"><Pencil size={12} /></button>} />
            </div>
            <div className="nw-line nw-wrapline nw-top-gap"><WBtn tone="ghost" sm><Plus size={12} />Une exception</WBtn><WBtn tone="ghost" sm goto="w-coach-absence"><Plus size={12} />Une absence</WBtn></div>
          </Bloc>
          {tel && <WBtn wide>Enregistrer</WBtn>}
        </div>
        <Bloc titre="Séances réservées">
          {vide ? <p className="nw-small nw-muted nw-p0">Aucune séance réservée pour l’instant.</p> : (
            <>
              <div className="nw-list">
                <Item time="Mar." title="9:00 · Sophie Lemaire" sub="Studio Larvotto" right={<Lock size={12} />} />
                <Item time="Mar." title="12:30 · Nadia Benali" sub="À domicile" right={<Lock size={12} />} />
                <Item time="Mar." title="18:00 · Paul Girard" sub="Studio Larvotto" right={<Lock size={12} />} />
                <Item time="Ven." title="9:00 · Paul Girard" sub="Studio Larvotto" right={<Lock size={12} />} />
                <Item time="Sam." title="10:00 · Léa Fontaine" sub="Studio Larvotto" right={<Lock size={12} />} />
              </div>
              <p className="nw-meta nw-muted nw-top-gap">Une séance réservée reste prévue, même si vous fermez son créneau. Pour l’annuler, passez par Réservations.</p>
            </>
          )}
        </Bloc>
      </div>
      {etat === 'absence' && (
        <Modal title="Ajouter une absence" text="Pendant ces jours, vos créneaux sont fermés. Les séances déjà réservées restent prévues." actions={<><WBtn tone="ghost" goto="w-coach-planning">Annuler</WBtn><WBtn tone="brand" goto="w-coach-planning">Ajouter l’absence</WBtn></>}>
          <div className="nw-cols nw-cols-2 nw-cols-keep"><WField label="Du" value="8 févr. 2027" icon={<CalendarDays size={13} />} /><WField label="Au" value="14 févr. 2027" icon={<CalendarDays size={13} />} /></div>
        </Modal>
      )}
    </Espace>
  )
}

const RESAS = {
  camille: { client: 'Camille Laurent', date: 'Jeu. 14 janv. · 18:00', lieu: 'À domicile', montant: '80,00 €', etat: ['warning', 'Demande à domicile'], goto: 'w-coach-demande' },
  julien: { client: 'Julien Marchand', date: 'Sam. 9 janv. · 10:00', lieu: 'Studio Larvotto', montant: '80,00 €', etat: ['danger', 'Signalement'], goto: 'w-coach-signalement' },
  sophie: { client: 'Sophie Lemaire', date: 'Mar. 12 janv. · 9:00', lieu: 'Studio Larvotto', montant: '80,00 €', etat: ['positive', 'Confirmée'], goto: 'w-coach-reservation' },
  nadia: { client: 'Nadia Benali', date: 'Mar. 12 janv. · 12:30', lieu: 'À domicile', montant: '120,00 €', etat: ['positive', 'Confirmée'], goto: 'w-coach-reservation' },
  paul: { client: 'Paul Girard', date: 'Mar. 12 janv. · 18:00', lieu: 'Studio Larvotto', montant: '80,00 €', etat: ['positive', 'Confirmée'], goto: 'w-coach-reservation' },
  paul2: { client: 'Paul Girard', date: 'Ven. 15 janv. · 9:00', lieu: 'Studio Larvotto', montant: '80,00 €', etat: ['positive', 'Confirmée'], goto: 'w-coach-reservation' },
  lea: { client: 'Léa Fontaine', date: 'Sam. 16 janv. · 10:00', lieu: 'Studio Larvotto', montant: '120,00 €', etat: ['positive', 'Confirmée'], goto: 'w-coach-reservation' },
  marc: { client: 'Marc Dupuis', date: 'Jeu. 7 janv. · 17:00', lieu: 'Studio Larvotto', montant: '80,00 €', etat: ['neutral', 'Versée le 11 janv.'], goto: 'w-coach-versee' },
  anna: { client: 'Anna Rossi', date: 'Mer. 6 janv. · 9:00', lieu: 'À domicile', montant: '80,00 €', etat: ['neutral', 'Demande expirée'], goto: 'w-coach-expiree' },
  sophie0: { client: 'Sophie Lemaire', date: 'Mar. 5 janv. · 9:00', lieu: 'Studio Larvotto', montant: '80,00 €', etat: ['neutral', 'Versée le 8 janv.'], goto: 'w-coach-versee' },
}
const VUES_RESA = {
  liste: { tab: 1, lignes: ['sophie', 'nadia', 'paul', 'paul2', 'lea'] },
  confirmee: { tab: 1, lignes: ['sophie', 'nadia', 'paul', 'paul2', 'lea'], ouverte: 'sophie' },
  annuler: { tab: 1, lignes: ['sophie', 'nadia', 'paul', 'paul2', 'lea'], ouverte: 'sophie' },
  rembourser: { tab: 1, lignes: ['sophie', 'nadia', 'paul', 'paul2', 'lea'], ouverte: 'sophie' },
  demande: { tab: 0, lignes: ['julien', 'camille'], ouverte: 'camille' },
  signalement: { tab: 0, lignes: ['julien', 'camille'], ouverte: 'julien' },
  versee: { tab: 2, lignes: ['marc', 'anna', 'sophie0'], ouverte: 'marc' },
  expiree: { tab: 2, lignes: ['marc', 'anna', 'sophie0'], ouverte: 'anna' },
}
function ResaPanel({ vue }) {
  const [agenda, setAgenda] = useState(vue === 'confirmee')
  const fermer = 'w-coach-reservations'
  if (vue === 'demande') {
    return (
      <Panel title="Camille Laurent" badge={<Pill tone="warning">Demande à domicile</Pill>} close={fermer} foot={<><WBtn wide goto="w-coach-reservations">Accepter la demande</WBtn><WBtn tone="ghost" wide goto="w-coach-reservations">Refuser</WBtn></>}>
        <KV rows={[['Séance', 'Jeu. 14 janv. · 18:00 à 19:00'], ['Adresse', '8 bd des Moulins, Monte-Carlo'], ['Téléphone', '06 12 34 56 78'], ['Prix', '80,00 €']]} />
        <Note tone="warning" icon={<Clock3 size={14} />} title="Répondez avant mercredi 13 janvier, 18:00" text="Sans réponse, la demande s’annule et la carte de votre cliente n’est pas débitée." />
        <p className="nw-meta nw-muted nw-p0">Le créneau est bloqué pour vos autres clients jusqu’à votre réponse. Vous pouvez refuser, même s’il est libre.</p>
      </Panel>
    )
  }
  if (vue === 'signalement') {
    return (
      <Panel title="Julien Marchand" badge={<Pill tone="danger">Signalement</Pill>} close={fermer} foot={<><WBtn tone="brand" wide goto="w-coach-reservations">Envoyer ma version</WBtn><WBtn tone="ghost" wide goto="w-coach-reservations">Accepter le remboursement</WBtn></>}>
        <KV rows={[['Séance', 'Sam. 9 janv. · 10:00 à 11:00'], ['Prix', '80,00 €']]} />
        <blockquote className="nw-quote"><small>Julien Marchand, dimanche 10 janvier</small>La séance a commencé avec 25 minutes de retard et s’est terminée à l’heure prévue.</blockquote>
        <Note tone="warning" icon={<Clock3 size={14} />} title="Répondez avant aujourd’hui, 14:00" text="Votre versement de 78,55 € est suspendu. Sans réponse de votre part, notre équipe décide." />
        <WField label="Votre version" area placeholder="Expliquez ce qui s’est passé. Notre équipe lit les deux versions avant de décider." />
      </Panel>
    )
  }
  if (vue === 'expiree') {
    return (
      <Panel title="Anna Rossi" badge={<Pill tone="neutral">Demande expirée</Pill>} close={fermer}>
        <KV rows={[['Séance demandée', 'Mer. 6 janv. · 9:00 à 10:00'], ['Lieu', 'À domicile, Fontvieille']]} />
        <Note tone="plain" icon={<Info size={14} />} title="Vous n’avez pas répondu à temps" text="La demande s’est annulée toute seule. La carte de votre cliente n’a pas été débitée, et le créneau est de nouveau libre." />
      </Panel>
    )
  }
  if (vue === 'versee') {
    return (
      <Panel title="Marc Dupuis" badge={<Pill tone="neutral">Versée le 11 janv.</Pill>} close={fermer} foot={<WBtn tone="ghost" wide disabled>Rembourser</WBtn>}>
        <KV rows={[['Séance', 'Jeu. 7 janv. · 17:00 à 18:00'], ['Lieu', 'Studio Larvotto'], ['Téléphone', '06 45 67 89 01']]} />
        <KV rows={[['Prix payé', '80,00 €'], ['Frais bancaires', '− 1,45 €'], ['Versé sur votre compte', '78,55 €', true]]} />
        <Note tone="plain" icon={<Info size={14} />} title="Séance déjà versée" text="Le remboursement ne passe plus par Nalyko. Arrangez-vous directement avec votre client." />
      </Panel>
    )
  }
  return (
    <Panel title="Sophie Lemaire" badge={<Pill tone="positive">Confirmée</Pill>} close={fermer}
      foot={<>
        <WBtn tone="ghost" wide onClick={() => setAgenda(!agenda)}><CalendarPlus size={13} />Ajouter à mon agenda<ChevronDown size={12} /></WBtn>
        {agenda && <div className="nw-menu" role="menu"><button role="menuitem">Google Agenda</button><button role="menuitem">Apple (iPhone, Mac)</button><button role="menuitem">Outlook</button></div>}
        <WBtn tone="ghost" wide goto="w-coach-rembourser">Rembourser</WBtn>
        <WBtn tone="danger" wide goto="w-coach-annuler">Annuler la séance</WBtn>
      </>}>
      <KV rows={[['Séance', 'Mar. 12 janv. · 9:00 à 10:00'], ['Lieu', 'Studio Larvotto'], ['Téléphone', '06 23 45 67 89']]} />
      <KV rows={[['Prix payé', '80,00 €'], ['Frais bancaires', '− 1,45 €'], ['Vous recevez', '78,55 €', true]]} />
      <Note tone="plain" icon={<Landmark size={14} />} title="Versement prévu jeudi 14 janvier" text="48 heures après la séance, s’il n’y a pas de signalement." />
    </Panel>
  )
}
function CoachReservations({ vue = 'liste' }) {
  const v = VUES_RESA[vue]
  const list = (
    <div className="nw-stack">
      <Toolbar search="Rechercher un client" filters={['Tous les lieux']} />
      <Table
        head={v.ouverte ? ['Client', 'Séance', 'État', ''] : ['Client', 'Séance', 'Lieu', 'Montant', 'État', '']}
        grid={v.ouverte ? '1fr 1.25fr 108px 14px' : '1.3fr 1.3fr 1.1fr 80px 130px 14px'}
        badge={v.ouverte ? 2 : 4}
        right={v.ouverte ? [] : [3]}
        rows={v.lignes.map((k) => {
          const r = RESAS[k]
          const pill = <Pill key="p" tone={r.etat[0]}>{r.etat[1]}</Pill>
          return { key: k, on: k === v.ouverte, goto: r.goto, cells: v.ouverte ? [r.client, r.date, pill, Ouvrir] : [r.client, r.date, r.lieu, r.montant, pill, Ouvrir] }
        })}
      />
      <Pager texte={`${v.lignes.length} réservation${v.lignes.length > 1 ? 's' : ''}`} />
    </div>
  )
  return (
    <Espace on="reservations">
      <Tete titre="Réservations" />
      <Tabs on={v.tab} items={[['À traiter', 2, 'w-coach-demande'], ['À venir', 5, 'w-coach-reservations'], ['Passées', null, 'w-coach-versee']]} />
      <ListDetail list={list} panel={v.ouverte && <ResaPanel vue={vue} />} back="Réservations" backTo="w-coach-reservations" />
      {vue === 'annuler' && (
        <Modal title="Annuler la séance de mardi 9:00 ?" text="Sophie Lemaire est remboursée en totalité et prévenue par e-mail. Votre créneau redevient libre." actions={<><WBtn tone="ghost" goto="w-coach-reservation">Garder la séance</WBtn><WBtn tone="danger" goto="w-coach-reservations">Annuler la séance</WBtn></>}>
          <WField label="Motif, envoyé à votre cliente" area value="Je suis souffrante. Je vous propose de reporter à jeudi, même heure." />
        </Modal>
      )}
      {vue === 'rembourser' && <RembourserModal qui="Sophie Lemaire" retour="w-coach-reservation" />}
    </Espace>
  )
}
function RembourserModal({ qui, montant = '80,00 €', retour }) {
  const [partiel, setPartiel] = useState(false)
  return (
    <Modal title={`Rembourser ${qui}`} text="L’argent revient sur sa carte sous 5 à 10 jours. Elle est prévenue par e-mail." actions={<><WBtn tone="ghost" goto={retour}>Annuler</WBtn><WBtn tone="brand" goto={retour}>Rembourser {partiel ? '40,00 €' : montant}</WBtn></>}>
      <div className="nw-stack nw-stack-sm" role="radiogroup" aria-label="Montant du remboursement">
        <WCheck radio on={!partiel} onClick={() => setPartiel(false)}>En totalité, {montant}</WCheck>
        <WCheck radio on={partiel} onClick={() => setPartiel(true)}>En partie</WCheck>
        {partiel && <WField label="Montant à rembourser" value="40,00" trailing={<span className="nw-muted">€</span>} help={`${montant} au plus.`} />}
      </div>
    </Modal>
  )
}

const CLIENTS = [
  ['sophie', 'Sophie Lemaire', '06 23 45 67 89', '8', 'Mar. 12 janv.'],
  ['paul', 'Paul Girard', '06 34 56 78 90', '5', 'Mar. 12 janv.'],
  ['nadia', 'Nadia Benali', '06 56 78 90 12', '4', 'Mar. 12 janv.'],
  ['julien', 'Julien Marchand', '06 67 89 01 23', '3', 'Sam. 9 janv.'],
  ['marc', 'Marc Dupuis', '06 45 67 89 01', '2', 'Jeu. 7 janv.'],
  ['lea', 'Léa Fontaine', '06 78 90 12 34', '1', 'Sam. 19 déc.'],
]
function CoachClients({ vue = 'liste' }) {
  const fiche = vue === 'fiche'
  const list = (
    <div className="nw-stack">
      <Toolbar search="Rechercher un client" />
      <Table
        head={fiche ? ['Client', 'Téléphone', 'Séances', ''] : ['Client', 'Téléphone', 'Séances', 'Dernière séance', '']}
        grid={fiche ? '1.3fr 1.1fr 60px 14px' : '1.4fr 1.1fr 80px 1fr 14px'}
        right={[2]}
        rows={CLIENTS.map(([k, nom, tel, n, dernier]) => ({ key: k, on: fiche && k === 'sophie', goto: 'w-coach-client', cells: fiche ? [nom, tel, n, Ouvrir] : [nom, tel, n, dernier, Ouvrir] }))}
      />
      <Pager texte="6 clients" />
    </div>
  )
  const panel = fiche && (
    <Panel title="Sophie Lemaire" close="w-coach-clients" foot={<WBtn tone="ghost" wide><Phone size={13} />Appeler le 06 23 45 67 89</WBtn>}>
      <KV rows={[['Téléphone', '06 23 45 67 89'], ['Première séance', '14 oct. 2026'], ['Séances', '8']]} />
      <h3 className="nw-h3">Historique</h3>
      <div className="nw-list">
        <Item title="Mar. 12 janv. · 9:00" sub="Studio Larvotto · 80,00 €" right={<Pill tone="positive">Confirmée</Pill>} />
        <Item title="Mar. 5 janv. · 9:00" sub="Studio Larvotto · 80,00 €" right={<Pill tone="neutral">Versée</Pill>} />
        <Item title="Mar. 22 déc. · 9:00" sub="Studio Larvotto · 80,00 €" right={<Pill tone="neutral">Versée</Pill>} />
        <Item title="Mar. 15 déc. · 9:00" sub="À domicile · 80,00 €" right={<Pill tone="neutral">Remboursée</Pill>} />
      </div>
    </Panel>
  )
  return (
    <Espace on="clients">
      <Tete titre="Clients" sous="Les personnes qui ont réservé une séance avec vous." />
      {vue === 'vide' ? (
        <div className="nw-card"><WEmpty icon={<Users size={20} />} title="Pas encore de client" text="Dès qu’une personne réserve une séance avec vous, elle apparaît ici avec son téléphone et son historique." /></div>
      ) : <ListDetail list={list} panel={panel} back="Clients" backTo="w-coach-clients" />}
    </Espace>
  )
}
function CompteCoachTel() {
  return (
    <>
      <div className="nw-appbar"><span className="nk-logo"><Sign size={22} />nalyko</span><span className="nw-grow" /><button className="nw-iconbtn" aria-label="Fermer le menu" {...go('w-coach-tableau')}><X size={16} /></button></div>
      <main className="nw-main">
        <div className="nw-account"><Avatar src={FACE.clara} size="lg" /><div><strong>Clara Morel</strong><small>Coach · profil en ligne</small></div></div>
        <div className="nw-card nw-list">
          <Item icon={<UserRound size={15} />} title="Mon profil" right={Ouvrir} goto="w-profil" />
          <Item icon={<Ticket size={15} />} title="Mes billets" right={Ouvrir} goto="w-mes-billets" />
          <Item icon={<CreditCard size={15} />} title="Mon abonnement" sub="Carte, factures, résiliation" right={<ExternalLink size={13} />} goto="w-stripe-portail" />
          <Item icon={<CircleHelp size={15} />} title="Aide" sub="Écrire au support" right={Ouvrir} />
        </div>
        <WBtn tone="ghost" wide goto="w-connexion"><LogOut size={14} />Se déconnecter</WBtn>
      </main>
    </>
  )
}
// L'espace client de Stripe : carte, factures, résiliation. Rien à développer.
function StripePortailPage() {
  return (
    <div className="nw-stripe">
      <div className="nw-stripe-side">
        <div className="nw-stack">
          <button className="nw-line nw-stripe-back" {...go('w-coach-tableau')}><ChevronLeft size={14} /><span className="nw-stripe-logo"><Sign size={14} wave="#fff8f3" /></span><b>Revenir sur Nalyko</b></button>
          <p className="nw-h1 nw-p0">Nalyko fait appel à Stripe pour gérer votre abonnement.</p>
        </div>
      </div>
      <div className="nw-stripe-main">
        <div className="nw-form nw-stripe-form">
          <div className="nw-stack nw-stack-sm">
            <span className="nw-label nw-muted">Abonnement en cours</span>
            <strong className="nw-h2">Abonnement coach</strong>
            <span className="nw-h1 nw-num">XX,00 € <span className="nw-small nw-muted">par mois</span></span>
            <span className="nw-small nw-muted">Prochaine échéance le 1 février 2027.</span>
            <div><WBtn tone="ghost" sm>Annuler l’abonnement</WBtn></div>
          </div>
          <div className="nw-stack nw-stack-sm">
            <span className="nw-label nw-muted">Moyen de paiement</span>
            <div className="nw-line"><CarteMark /><span className="nw-grow nw-num">Visa ···· 4242</span><span className="nw-small nw-muted">Expire 12/2028</span></div>
            <WLink><Plus size={12} />Ajouter un moyen de paiement</WLink>
          </div>
          <div className="nw-stack nw-stack-sm">
            <span className="nw-label nw-muted">Historique de facturation</span>
            <KV rows={[['1 janv. 2027', 'XX,00 € · Payée'], ['1 déc. 2026', 'XX,00 € · Payée'], ['1 nov. 2026', 'XX,00 € · Payée']]} />
          </div>
          <p className="nw-meta nw-muted nw-center">Propulsé par Stripe · Conditions · Confidentialité</p>
        </div>
      </div>
    </div>
  )
}

// ---------- E. Scanner de billets : téléphone, sans compte, lisible à un mètre ----------

const CODES = {
  vide: { chiffres: '', aide: 'Six chiffres, donnés par l’organisateur.' },
  reconnu: { chiffres: '482915' },
  faux: { chiffres: '482951', erreur: 'Code incorrect. Il vous reste 3 essais.' },
  bloque: { chiffres: '', erreur: 'Trop d’essais. Réessayez dans 15 minutes, ou demandez un nouveau code à l’organisateur.', ferme: true },
  tot: { chiffres: '482915', erreur: 'Ce code ouvrira le scanner à partir de samedi 16 janvier.', ferme: true },
  expire: { chiffres: '482915', erreur: 'Ce code n’est plus valable : l’événement est terminé.', ferme: true },
}
function ScanCodePage({ etat = 'vide' }) {
  const c = CODES[etat]
  const e = EVENTS.yoga
  return (
    <div className="nw-scan">
      <span className="nk-logo nw-scan-logo"><Sign size={24} />nalyko</span>
      <h1 className="nw-h1">Scanner de billets</h1>
      <p className="nw-text nw-muted">Tapez le code d’accès de l’événement.</p>
      <div className={`nw-code${c.erreur ? ' nw-code-error' : ''}`} role="group" aria-label="Code d’accès, six chiffres">
        {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={!c.erreur && i === c.chiffres.length ? 'nw-code-focus' : ''}>{c.chiffres[i] || ''}</span>)}
      </div>
      {c.erreur ? <span className="nk-field-error nw-top-gap"><CircleAlert size={12} />{c.erreur}</span> : c.aide && <span className="nw-help nw-top-gap">{c.aide}</span>}
      {etat === 'reconnu' && (
        <div className="nw-card nw-line nw-top-gap">
          <span className="nw-thumb"><img src={e.photo} alt="" /></span>
          <div className="nw-grow"><strong className="nw-h3">{e.titre}</strong><span className="nw-small nw-muted nw-block">Dimanche 17 janvier · {e.lieu}</span></div>
          <CircleCheck size={16} className="nw-ok" />
        </div>
      )}
      <div className="nw-scan-foot">
        <WBtn wide goto="w-scan" disabled={etat !== 'reconnu'}>{etat === 'reconnu' ? 'Commencer à scanner' : 'Ouvrir le scanner'}</WBtn>
        <p className="nw-meta nw-muted nw-center nw-p0">Aucun compte, aucune application à installer.</p>
      </div>
    </div>
  )
}
function ScanTete() {
  return (
    <div className="nw-scan-head">
      <div className="nw-grow"><strong className="nw-h3">Yoga au lever du soleil</strong><span className="nw-meta nw-muted nw-block">Dimanche 17 janvier</span></div>
      <WBtn tone="ghost" sm goto="w-scan-code">Quitter</WBtn>
    </div>
  )
}
function ScanPage({ etat = 'viseur' }) {
  if (etat === 'valide' || etat === 'deja' || etat === 'inconnu') {
    const R = {
      valide: { cls: 'ok', icon: <Check size={44} strokeWidth={3} />, titre: 'Billet valide', nom: 'Camille Laurent', texte: 'Billet 1 sur 2' },
      deja: { cls: 'used', icon: <TriangleAlert size={40} />, titre: 'Déjà scanné', nom: 'Camille Laurent', texte: 'Premier passage aujourd’hui à 7:12. Entrée refusée.' },
      inconnu: { cls: 'bad', icon: <X size={44} strokeWidth={3} />, titre: 'Billet inconnu', texte: 'Ce QR code n’est pas un billet de cet événement.' },
    }[etat]
    return (
      <div className={`nw-scan-result nw-scan-${R.cls}`} role="status">
        <span className="nw-meta">Yoga au lever du soleil</span>
        <span className="nw-scan-mark">{R.icon}</span>
        <h4>{R.titre}</h4>
        {R.nom && <p className="nw-scan-name">{R.nom}</p>}
        <p>{R.texte}</p>
        <WBtn wide goto="w-scan">Billet suivant</WBtn>
      </div>
    )
  }
  if (etat === 'photo' || etat === 'horsligne') {
    return (
      <div className="nw-scan">
        <ScanTete />
        {etat === 'photo' ? (
          <WEmpty icon={<CameraOff size={20} />} title="L’appareil photo est bloqué" text="Le scanner en a besoin pour lire les QR codes.">
            <ol className="nw-ol"><li>Touchez le bouton à gauche de l’adresse du site.</li><li>Ouvrez les réglages du site, puis autorisez l’appareil photo.</li><li>Revenez ici et touchez Réessayer.</li></ol>
            <WBtn tone="brand" wide goto="w-scan">Réessayer</WBtn>
          </WEmpty>
        ) : (
          <WEmpty icon={<WifiOff size={20} />} title="Pas de connexion" text="Le scanner a besoin d’internet pour vérifier chaque billet. Rapprochez-vous d’un endroit avec du réseau.">
            <WBtn tone="brand" wide goto="w-scan">Réessayer</WBtn>
          </WEmpty>
        )}
      </div>
    )
  }
  return (
    <div className="nw-scan">
      <ScanTete />
      <div className="nw-viewfinder"><img src={PHOTO.mer} alt="" /><i /><span>Placez le QR code dans le cadre</span></div>
      <div className="nw-card nw-line"><CircleCheck size={15} className="nw-ok" /><div className="nw-grow"><strong className="nw-h3">Camille Laurent</strong><span className="nw-meta nw-muted nw-block">Dernier billet scanné : valide</span></div></div>
      {etat === 'autorisation' && (
        <>
          <div className="nw-scrim" />
          <div className="nk-system-alert" role="alertdialog" aria-label="Autorisation de l’appareil photo">
            <strong>« {DOMAINE} » souhaite accéder à l’appareil photo</strong>
            <p />
            <div><button>Annuler</button><button {...go('w-scan')}>Autoriser</button></div>
          </div>
        </>
      )}
    </div>
  )
}

// ---------- F. Administration : d'abord ce qui attend une décision ----------

const Qui = ({ face, ini, nom }) => <>{face ? <Avatar src={face} size="sm" /> : <span className="nw-ini nw-ini-sm">{ini}</span>}{nom}</>
const A_VALIDER = [
  ['ines', <Qui key="q" face={FACE.ines} nom="Inès Ferrand" />, 'Sophrologie', 'Monaco', '10 janv.'],
  ['thomas', <Qui key="q" face={FACE.thomas} nom="Thomas Leroy" />, 'Massage bien-être', 'Monaco', '9 janv.'],
  ['hugo', <Qui key="q" face={FACE.hugo} nom="Hugo Bernard" />, 'Préparation physique', 'Monaco', '8 janv.'],
]
const EN_LIGNE = [
  ['clara', <Qui key="q" face={FACE.clara} nom="Clara Morel" />, 'Yoga et Pilates', 'Monaco', '14 oct.'],
  ['marco', <Qui key="q" face={FACE.marco} nom="Marco Valenti" />, 'Coach sportif, course à pied', 'Monaco', '20 oct.'],
  ['sarah', <Qui key="q" face={FACE.sarah} nom="Sarah Cohen" />, 'Naturopathie', 'Monaco', '2 nov.'],
  ['paul', <Qui key="q" face={FACE.paul} nom="Paul Mercier" />, 'Boxe', 'Monaco', '9 nov.'],
  ['lea', <Qui key="q" face={FACE.lea} nom="Léa Martin" />, 'Réflexologie', 'Monaco', '23 nov.'],
]

function AdminTableau({ etat }) {
  const calme = etat === 'calme'
  return (
    <Espace role="admin" on="tableau">
      <Tete titre="Tableau de bord" sous="Mardi 12 janvier" />
      {calme ? (
        <div className="nw-card"><WEmpty icon={<CircleCheck size={20} />} title="Tout est à jour" text="Aucun coach à valider, aucun signalement à trancher. Vous êtes prévenu par e-mail dès qu’une décision vous attend." /></div>
      ) : (
        <section className="nw-stack nw-stack-sm">
          <h2 className="nw-h2 nw-line">À traiter<span className="nw-count">5</span></h2>
          <div className="nw-cols nw-cols-2">
            <Bloc titre="Coachs à valider" n={3} lien="Tout voir" goto="w-admin-coachs">
              <div className="nw-list">
                <Item icon={<Avatar src={FACE.ines} size="md" />} title="Inès Ferrand" sub="Sophrologie · inscrite le 10 janv." right={Ouvrir} goto="w-admin-coach" />
                <Item icon={<Avatar src={FACE.thomas} size="md" />} title="Thomas Leroy" sub="Massage bien-être · inscrit le 9 janv." right={Ouvrir} goto="w-admin-coach" />
                <Item icon={<Avatar src={FACE.hugo} size="md" />} title="Hugo Bernard" sub="Préparation physique · inscrit le 8 janv." right={Ouvrir} goto="w-admin-coach" />
              </div>
            </Bloc>
            <Bloc titre="Signalements à trancher" n={2} lien="Tout voir" goto="w-admin-reservations">
              <div className="nw-list">
                <Item icon={<Flag size={14} />} title="Élodie Roux et Marco Valenti" sub="Séance du 8 janv. Le coach conteste." right={Ouvrir} goto="w-admin-signalement" />
                <Item icon={<Flag size={14} />} title="Pierre Blanc et Thomas Leroy" sub="Séance du 7 janv. Le coach n’a pas répondu." right={Ouvrir} goto="w-admin-signalement" />
              </div>
            </Bloc>
          </div>
        </section>
      )}
      <div className="nw-cols nw-cols-4 nw-cols-keep">
        <Stat label="Coachs en ligne" value="12" />
        <Stat label="Séances cette semaine" value="38" />
        <Stat label="Billets vendus ce mois-ci" value="74" />
        <Stat label="Encaissé ce mois-ci" value="6 480 €" />
      </div>
      <Bloc titre="Prochains événements" lien="Tous les événements" goto="w-admin-evenements">
        <Table
          head={['Événement', 'Date', 'Billets vendus', 'État']}
          grid="1.5fr 1.1fr 1.1fr 110px"
          badge={3}
          rows={EVTS_ADMIN.map((r) => ({ key: r[0], goto: 'w-admin-evenement', cells: [r[1], r[2], r[4], r[5]] }))}
        />
      </Bloc>
    </Espace>
  )
}
const Jauge = ({ n, sur }) => <><span className="nw-bar"><i style={{ width: `${Math.round((n / sur) * 100)}%` }} /></span><span className="nw-num">{n} sur {sur}</span></>
const EVTS_ADMIN = [
  ['yoga', 'Yoga au lever du soleil', 'Dim. 17 janv. · 7:30', 'Plage du Larvotto', <Jauge key="j" n={32} sur={40} />, <Pill key="p" tone="warning">Dernières places</Pill>],
  ['run', 'Run & Brunch', 'Sam. 23 janv. · 9:00', 'Port Hercule', <Jauge key="j" n={18} sur={30} />, <Pill key="p" tone="positive">En vente</Pill>],
  ['souffle', 'Atelier respiration', 'Jeu. 28 janv. · 19:00', 'La Condamine', <Jauge key="j" n={24} sur={24} />, <Pill key="p" tone="neutral">Complet</Pill>],
]

function CoachFiche({ vue }) {
  const marco = vue === 'suspendre'
  const c = marco ? COACHS.marco : COACHS.ines
  return (
    <Panel
      title={c.nom}
      badge={marco ? <Pill tone="positive">En ligne</Pill> : <Pill tone="warning">À valider</Pill>}
      close="w-admin-coachs"
      foot={marco ? <WBtn tone="danger" wide goto="w-admin-suspendre">Suspendre ce coach</WBtn> : <><WBtn wide goto="w-admin-valide">Valider le profil</WBtn><WBtn tone="ghost" wide goto="w-admin-correction">Demander une correction</WBtn></>}
    >
      <div className="nw-photos nw-photos-3">
        <span><img src={marco ? PHOTO.course : PHOTO.souffle} alt="" /></span>
        <span><img src={marco ? PHOTO.coaching : PHOTO.bol} alt="" /></span>
        <span><img src={marco ? PHOTO.run : PHOTO.pierres} alt="" /></span>
      </div>
      <blockquote className="nw-quote"><small>Présentation</small>{marco ? 'Coach sportif depuis 12 ans, spécialiste de la course à pied et de la préparation aux courses sur route.' : 'Sophrologue certifiée. J’accompagne le stress, le sommeil et la préparation mentale, en séance individuelle.'}</blockquote>
      <KV rows={[['Spécialité', c.metier], ['Tarif', `${c.prix} € l’heure`], ['Lieu', c.quartier], ['À domicile', marco ? 'Non' : 'Oui, Monaco'], ['Téléphone', '06 89 01 23 45']]} />
      <ul className="nw-bullets">
        <li><Check size={12} strokeWidth={3} />Profil complet</li>
        <li><Check size={12} strokeWidth={3} />Paiements activés chez Stripe</li>
        <li><Check size={12} strokeWidth={3} />Abonnement actif</li>
      </ul>
    </Panel>
  )
}
function AdminCoachs({ vue = 'liste' }) {
  const enLigne = vue === 'liste' || vue === 'suspendre' || vue === 'valide'
  const fiche = vue === 'fiche' || vue === 'correction' || vue === 'suspendre'
  const lignes = enLigne ? EN_LIGNE : A_VALIDER
  const ouverte = vue === 'suspendre' ? 'marco' : fiche ? 'ines' : null
  const etat = enLigne ? <Pill key="p" tone="positive">En ligne</Pill> : <Pill key="p" tone="warning">À valider</Pill>
  const list = (
    <div className="nw-stack">
      <Toolbar search="Rechercher un coach" filters={['Tous les univers']} />
      <Table
        head={fiche ? ['Coach', 'Inscrit le', 'État', ''] : ['Coach', 'Spécialité', 'Zone', 'Inscrit le', 'État', '']}
        grid={fiche ? '1.5fr 80px 90px 14px' : '1.4fr 1.4fr 80px 90px 100px 14px'}
        badge={fiche ? 2 : 4}
        rows={lignes.map(([k, qui, metier, zone, date]) => ({ key: k, on: k === ouverte, goto: enLigne ? 'w-admin-suspendre' : 'w-admin-coach', cells: fiche ? [qui, date, etat, Ouvrir] : [qui, metier, zone, date, etat, Ouvrir] }))}
      />
      <Pager texte={enLigne ? '1 à 5 sur 12 coachs' : '3 coachs à valider'} />
    </div>
  )
  return (
    <Espace role="admin" on="coachs">
      <Tete titre="Coachs" />
      <Tabs on={enLigne ? 1 : 0} items={[['À valider', 3, 'w-admin-coach'], ['En ligne', 12, 'w-admin-coachs'], ['Suspendus', 1], ['Tous', 16]]} />
      <ListDetail list={list} panel={fiche && <CoachFiche vue={vue} />} back="Coachs" backTo="w-admin-coachs" />
      {vue === 'correction' && (
        <Modal title="Demander une correction à Inès Ferrand" text="Elle reçoit ce message par e-mail et le voit dans son espace. Son profil reste hors ligne en attendant." actions={<><WBtn tone="ghost" goto="w-admin-coach">Annuler</WBtn><WBtn tone="brand" goto="w-attente-corriger">Envoyer la demande</WBtn></>}>
          <WField label="Ce qu’il faut corriger" area value="Votre photo principale est floue. Remplacez-la par un portrait net, pris de face." />
        </Modal>
      )}
      {vue === 'suspendre' && (
        <Modal title="Suspendre Marco Valenti ?" text="Son profil disparaît de l’application. Ses 4 séances à venir sont annulées et remboursées aux clients. Il est prévenu par e-mail." actions={<><WBtn tone="ghost" goto="w-admin-coachs">Annuler</WBtn><WBtn tone="danger" goto="w-admin-coachs">Suspendre ce coach</WBtn></>} />
      )}
      {vue === 'valide' && <WToast>Profil validé. Inès Ferrand est en ligne et prévenue par e-mail.</WToast>}
    </Espace>
  )
}

const PARTICULIERS = [
  ['camille', 'Camille Laurent', 'camille.laurent@exemple.fr', '06 12 34 56 78', '3 nov.', '4'],
  ['sophie', 'Sophie Lemaire', 'sophie.lemaire@exemple.fr', '06 23 45 67 89', '14 oct.', '8'],
  ['julien', 'Julien Marchand', 'julien.marchand@exemple.fr', '06 67 89 01 23', '2 déc.', '3'],
  ['elodie', 'Élodie Roux', 'elodie.roux@exemple.fr', '06 90 12 34 56', '18 nov.', '2'],
  ['pierre', 'Pierre Blanc', 'pierre.blanc@exemple.fr', '06 01 23 45 67', '5 janv.', '1'],
  ['nadia', 'Nadia Benali', 'nadia.benali@exemple.fr', '06 56 78 90 12', '27 oct.', '4'],
]
function AdminParticuliers({ vue = 'liste' }) {
  const fiche = vue === 'fiche'
  const list = (
    <div className="nw-stack">
      <Toolbar search="Rechercher un nom ou un e-mail" />
      <Table
        head={fiche ? ['Nom', 'Inscrit le', 'Séances', ''] : ['Nom', 'E-mail', 'Téléphone', 'Inscrit le', 'Séances', '']}
        grid={fiche ? '1.4fr 80px 60px 14px' : '1.2fr 1.6fr 1fr 80px 60px 14px'}
        right={[fiche ? 2 : 4]}
        rows={PARTICULIERS.map(([k, nom, mail, tel, date, n]) => ({ key: k, on: fiche && k === 'camille', goto: 'w-admin-particulier', cells: fiche ? [nom, date, n, Ouvrir] : [nom, mail, tel, date, n, Ouvrir] }))}
      />
      <Pager texte="1 à 6 sur 148 particuliers" />
    </div>
  )
  const panel = fiche && (
    <Panel title="Camille Laurent" close="w-admin-particuliers">
      <KV rows={[['E-mail', 'camille.laurent@exemple.fr'], ['Téléphone', '06 12 34 56 78'], ['Inscrite le', '3 nov. 2026']]} />
      <h3 className="nw-h3">Séances</h3>
      <div className="nw-list">
        <Item title="Jeu. 14 janv. · Clara Morel" sub="À domicile · 80,00 €" right={<Pill tone="warning">Demande</Pill>} />
        <Item title="Mar. 22 déc. · Clara Morel" sub="Studio Larvotto · 80,00 €" right={<Pill tone="neutral">Terminée</Pill>} />
        <Item title="Sam. 5 déc. · Marco Valenti" sub="Fontvieille · 90,00 €" right={<Pill tone="neutral">Terminée</Pill>} />
      </div>
      <h3 className="nw-h3">Billets</h3>
      <div className="nw-list">
        <Item title="Yoga au lever du soleil" sub="Dim. 17 janv. · 2 billets · 50,00 €" right={<Pill tone="positive">Valides</Pill>} />
      </div>
    </Panel>
  )
  return (
    <Espace role="admin" on="particuliers">
      <Tete titre="Particuliers" sous="Les personnes qui ont un compte dans l’application." />
      <ListDetail list={list} panel={panel} back="Particuliers" backTo="w-admin-particuliers" />
    </Espace>
  )
}

const SIGNALEMENTS = [
  ['elodie', 'Élodie Roux', 'Marco Valenti', 'Ven. 8 janv. · 18:00', '90,00 €', ['danger', 'À trancher']],
  ['pierre', 'Pierre Blanc', 'Thomas Leroy', 'Jeu. 7 janv. · 11:00', '95,00 €', ['danger', 'À trancher']],
  ['julien', 'Julien Marchand', 'Clara Morel', 'Sam. 9 janv. · 10:00', '80,00 €', ['warning', 'En attente du coach']],
]
const TOUTES = [
  ['sophie', 'Sophie Lemaire', 'Clara Morel', 'Mar. 12 janv. · 9:00', '80,00 €', ['positive', 'Confirmée']],
  ['camille', 'Camille Laurent', 'Clara Morel', 'Jeu. 14 janv. · 18:00', '80,00 €', ['warning', 'Demande à domicile']],
  ['marc', 'Marc Dupuis', 'Clara Morel', 'Jeu. 7 janv. · 17:00', '80,00 €', ['neutral', 'Versée au coach']],
  ['nina', 'Nina Faure', 'Marco Valenti', 'Mer. 6 janv. · 12:30', '90,00 €', ['neutral', 'Remboursée']],
  ['louis', 'Louis Petit', 'Sarah Cohen', 'Mar. 5 janv. · 15:00', '75,00 €', ['neutral', 'Versée au coach']],
]
function AdminReservations({ vue = 'liste' }) {
  const [choix, setChoix] = useState('total')
  const versee = vue === 'versee'
  const fiche = vue === 'signalement' || versee
  const lignes = versee ? TOUTES : SIGNALEMENTS
  const ouverte = versee ? 'marc' : fiche ? 'elodie' : null
  const list = (
    <div className="nw-stack">
      <Toolbar search="Rechercher un client ou un coach" />
      <Table
        head={fiche ? ['Client', 'Coach', 'État', ''] : ['Client', 'Coach', 'Séance', 'Montant', 'État', '']}
        grid={fiche ? '1fr 1fr 130px 14px' : '1.1fr 1.1fr 1.2fr 80px 170px 14px'}
        badge={fiche ? 2 : 4}
        right={fiche ? [] : [3]}
        rows={lignes.map(([k, client, coach, date, montant, e]) => {
          const pill = <Pill key="p" tone={e[0]}>{e[1]}</Pill>
          return { key: k, on: k === ouverte, goto: versee ? 'w-admin-versee' : 'w-admin-signalement', cells: fiche ? [client, coach, pill, Ouvrir] : [client, coach, date, montant, pill, Ouvrir] }
        })}
      />
      <Pager texte={versee ? '1 à 5 sur 212 réservations' : '3 signalements'} />
    </div>
  )
  const panel = versee ? (
    <Panel title="Marc Dupuis et Clara Morel" badge={<Pill tone="neutral">Versée au coach</Pill>} close="w-admin-reservations" foot={<WBtn tone="ghost" wide disabled>Rembourser</WBtn>}>
      <KV rows={[['Séance', 'Jeu. 7 janv. · 17:00 à 18:00'], ['Prix payé', '80,00 €'], ['Versé au coach', '78,55 € le 11 janv.']]} />
      <Note tone="plain" icon={<Info size={14} />} title="Le coach a déjà été payé" text="Le remboursement ne passe plus par Nalyko : le particulier s’arrange directement avec le coach." />
    </Panel>
  ) : fiche && (
    <Panel title="Élodie Roux et Marco Valenti" badge={<Pill tone="danger">À trancher</Pill>} close="w-admin-reservations" foot={<WBtn wide goto="w-admin-reservations">Valider la décision</WBtn>}>
      <KV rows={[['Séance', 'Ven. 8 janv. · 18:00 à 19:00'], ['Prix payé', '90,00 €'], ['Versement au coach', 'Suspendu']]} />
      <blockquote className="nw-quote"><small>Élodie Roux, samedi 9 janvier</small>Le coach n’est pas venu au rendez-vous. J’ai attendu 30 minutes.</blockquote>
      <blockquote className="nw-quote"><small>Marco Valenti, dimanche 10 janvier</small>J’étais sur place à l’heure, à l’entrée du stade. Nous ne nous sommes pas trouvés.</blockquote>
      <div className="nw-stack nw-stack-sm" role="radiogroup" aria-label="Votre décision">
        <h3 className="nw-h3">Votre décision</h3>
        <WCheck radio on={choix === 'total'} onClick={() => setChoix('total')}>Remboursement total, 90,00 €</WCheck>
        <WCheck radio on={choix === 'partiel'} onClick={() => setChoix('partiel')}>Remboursement partiel</WCheck>
        {choix === 'partiel' && <WField label="Montant remboursé" value="45,00" trailing={<span className="nw-muted">€</span>} help="Le reste est versé au coach." />}
        <WCheck radio on={choix === 'refus'} onClick={() => setChoix('refus')}>Refuser le signalement, le coach est payé</WCheck>
      </div>
      <p className="nw-meta nw-muted nw-p0">Le particulier et le coach reçoivent chacun la décision par e-mail.</p>
    </Panel>
  )
  return (
    <Espace role="admin" on="reservations">
      <Tete titre="Réservations et signalements" />
      <Tabs on={versee ? 1 : 0} items={[['Signalements', 3, 'w-admin-reservations'], ['Toutes les réservations', null, 'w-admin-versee']]} />
      <ListDetail list={list} panel={panel} back="Réservations" backTo="w-admin-reservations" />
    </Espace>
  )
}

const BILLETS = [
  ['b1', 'Camille Laurent', 'Camille Laurent', '4 janv.', ['positive', 'Valide']],
  ['b2', 'Hugo Laurent', 'Camille Laurent', '4 janv.', ['positive', 'Valide']],
  ['b3', 'Nadia Benali', 'Nadia Benali', '5 janv.', ['positive', 'Valide']],
  ['b4', 'Louis Petit', 'Louis Petit', '6 janv.', ['positive', 'Valide']],
  ['b5', 'Anna Rossi', 'Marc Dupuis', '7 janv.', ['positive', 'Valide']],
]
function AdminEvenements({ vue = 'liste' }) {
  const tel = useTel()
  if (vue === 'creer') {
    const affiche = (
      <div className="nw-stack nw-stack-sm nw-buy">
        <p className="nw-meta nw-muted nw-p0">L’affiche, dans l’application et sur le site</p>
        <div className="nw-posters nw-posters-1"><Poster id="yoga" goto="w-admin-evenement" /></div>
      </div>
    )
    return (
      <Espace role="admin" on="evenements">
        <WLink goto="w-admin-evenements"><ChevronLeft size={13} />Événements</WLink>
        <Tete titre="Nouvel événement">{!tel && <><WBtn tone="ghost" goto="w-admin-evenements">Annuler</WBtn><WBtn goto="w-admin-evenement">Publier l’événement</WBtn></>}</Tete>
        <div className="nw-cols nw-cols-main">
          <div className="nw-stack">
            <div className="nw-card nw-form">
              <h2 className="nw-h2">L’essentiel</h2>
              <WField label="Titre" value="Yoga au lever du soleil" />
              <WField label="Description" area value="Une heure de yoga doux face à la mer, au moment où le soleil se lève sur le Larvotto. Tous niveaux." />
              <div className="nw-field"><span className="nw-label">Photos</span><div className="nw-photos"><span><img src={PHOTO.mer} alt="" /></span><span><img src={PHOTO.posture} alt="" /></span><button className="nw-photo-add"><Plus size={16} />Ajouter</button></div></div>
            </div>
            <div className="nw-card nw-form">
              <h2 className="nw-h2">Date et lieu</h2>
              <div className="nw-cols nw-cols-3"><WField label="Date" value="17 janv. 2027" icon={<CalendarDays size={13} />} /><WField label="Début" value="7:30" select /><WField label="Fin" value="8:30" select /></div>
              <div className="nw-cols nw-cols-2"><WField label="Lieu" value="Plage du Larvotto" /><WField label="Zone" value="Monaco" select /></div>
            </div>
            <div className="nw-card nw-form">
              <h2 className="nw-h2">Billets</h2>
              <WField label="Coach en tête d’affiche" value="Clara Morel" icon={<Avatar src={FACE.clara} size="sm" />} select />
              <div className="nw-cols nw-cols-2 nw-cols-keep"><WField label="Prix d’une place" value="25" trailing={<span className="nw-muted">€ TTC</span>} /><WField label="Nombre de places" value="40" /></div>
              <p className="nw-meta nw-muted nw-p0">Les billets sont nominatifs et non remboursables. Vous pouvez toujours rembourser un billet à la main.</p>
            </div>
            {tel && affiche}
            {tel && <><WBtn wide goto="w-admin-evenement">Publier l’événement</WBtn><WBtn tone="ghost" wide goto="w-admin-evenements">Annuler</WBtn></>}
          </div>
          {!tel && affiche}
        </div>
      </Espace>
    )
  }
  if (vue === 'liste') {
    return (
      <Espace role="admin" on="evenements">
        <Tete titre="Événements"><WBtn wide goto="w-admin-creer"><Plus size={13} />Créer un événement</WBtn></Tete>
        <Tabs on={0} items={[['À venir', 3], ['Passés', 5], ['Annulés', 1]]} />
        <Table
          head={['Événement', 'Date', 'Lieu', 'Billets vendus', 'État', '']}
          grid="1.5fr 1.2fr 1fr 1.1fr 120px 14px"
          badge={4}
          rows={EVTS_ADMIN.map((r) => ({ key: r[0], goto: 'w-admin-evenement', cells: [...r.slice(1), Ouvrir] }))}
        />
        <Pager texte="3 événements" />
      </Espace>
    )
  }
  return (
    <Espace role="admin" on="evenements">
      <WLink goto="w-admin-evenements"><ChevronLeft size={13} />Événements</WLink>
      <Tete titre="Yoga au lever du soleil" sous="Dimanche 17 janvier 2027 · 7:30 · Plage du Larvotto">
        <WBtn tone="ghost" sm goto="w-admin-date"><Pencil size={12} />Modifier</WBtn><WBtn tone="danger" sm goto="w-admin-annuler-evenement">Annuler l’événement</WBtn>
      </Tete>
      <div className="nw-cols nw-cols-event">
        <Stat label="Billets vendus" value="32 sur 40" /><Stat label="Encaissé" value="800 €" /><Stat label="Entrées" value="0" sub="Le jour J" />
        <section className="nw-card nw-stack nw-stack-sm">
          <div className="nw-line nw-between"><h2 className="nw-label nw-p0">Code du scanner</h2><WLink goto="w-admin-nouveau-code"><RefreshCw size={12} />Nouveau code</WLink></div>
          <div className="nw-bigcode"><strong>482 915</strong><WBtn tone="ghost" sm><Copy size={12} />Copier</WBtn></div>
          <p className="nw-meta nw-muted nw-p0">À saisir sur {DOMAINE}/scanner. Valable du samedi 16 au dimanche 17 janvier, 23:59.</p>
        </section>
      </div>
      <Bloc titre="Billets" n={32}>
        <Table
          head={['Nom sur le billet', 'Acheteur', 'Acheté le', 'État', '']}
          grid="1.2fr 1.2fr 90px 100px 80px"
          badge={3}
          rows={BILLETS.map(([k, nom, acheteur, date, e]) => ({ key: k, cells: [nom, acheteur, date, <Pill key="p" tone={e[0]}>{e[1]}</Pill>, e[1] === 'Valide' ? <WLink key="l" goto="w-admin-rembourser-billet">Rembourser</WLink> : null] }))}
        />
        <div className="nw-top-gap"><Pager texte="1 à 5 sur 32 billets" /></div>
      </Bloc>
      {vue === 'annuler' && <Modal title="Annuler « Yoga au lever du soleil » ?" text="Les 32 billets vendus sont remboursés automatiquement. Les acheteurs sont prévenus par e-mail." actions={<><WBtn tone="ghost" goto="w-admin-evenement">Garder l’événement</WBtn><WBtn tone="danger" goto="w-admin-evenements">Annuler l’événement</WBtn></>} />}
      {vue === 'code' && <Modal title="Générer un nouveau code ?" text="L’ancien code cesse aussitôt de fonctionner. Pensez à donner le nouveau à votre équipe." actions={<><WBtn tone="ghost" goto="w-admin-evenement">Annuler</WBtn><WBtn tone="brand" goto="w-admin-evenement">Générer le code</WBtn></>} />}
      {vue === 'billet' && <Modal title="Rembourser le billet de Hugo Laurent ?" text="25,00 € reviennent sur la carte de l’acheteur sous 5 à 10 jours. Ce billet ne sera plus accepté à l’entrée." actions={<><WBtn tone="ghost" goto="w-admin-evenement">Annuler</WBtn><WBtn tone="brand" goto="w-admin-evenement">Rembourser 25,00 €</WBtn></>} />}
      {vue === 'date' && (
        <Modal title="Changer la date ?" text="Les acheteurs des 32 billets sont prévenus par e-mail. Un billet déjà téléchargé en PDF garde l’ancienne date : l’e-mail fait foi." actions={<><WBtn tone="ghost" goto="w-admin-evenement">Annuler</WBtn><WBtn tone="brand" goto="w-admin-evenement">Enregistrer et prévenir</WBtn></>}>
          <div className="nw-cols nw-cols-2 nw-cols-keep"><WField label="Nouvelle date" value="24 janv. 2027" icon={<CalendarDays size={13} />} /><WField label="Début" value="7:30" select /></div>
        </Modal>
      )}
    </Espace>
  )
}

const VERSEMENTS = [
  ['v1', <Qui key="q" face={FACE.clara} nom="Clara Morel" />, 'Sophie Lemaire · 12 janv.', '78,55 €', ['brand', 'À venir le 14 janv.']],
  ['v2', <Qui key="q" face={FACE.clara} nom="Clara Morel" />, 'Julien Marchand · 9 janv.', '78,55 €', ['danger', 'Suspendu, signalement']],
  ['v3', <Qui key="q" face={FACE.marco} nom="Marco Valenti" />, 'Élodie Roux · 8 janv.', '88,40 €', ['danger', 'Suspendu, signalement']],
  ['v4', <Qui key="q" face={FACE.clara} nom="Clara Morel" />, 'Marc Dupuis · 7 janv.', '78,55 €', ['neutral', 'Versé le 11 janv.']],
  ['v5', <Qui key="q" face={FACE.sarah} nom="Sarah Cohen" />, 'Louis Petit · 5 janv.', '73,62 €', ['neutral', 'Versé le 7 janv.']],
]
const ABONNEMENTS = [
  ['a1', <Qui key="q" face={FACE.clara} nom="Clara Morel" />, '14 oct. 2026', '1 févr.', ['positive', 'Actif']],
  ['a2', <Qui key="q" face={FACE.marco} nom="Marco Valenti" />, '20 oct. 2026', '1 févr.', ['positive', 'Actif']],
  ['a3', <Qui key="q" face={FACE.ines} nom="Inès Ferrand" />, '10 janv. 2027', '1 févr.', ['brand', 'Essai gratuit']],
  ['a4', <Qui key="q" face={FACE.paul} nom="Paul Mercier" />, '9 nov. 2026', '', ['danger', 'Impayé, profil masqué']],
  ['a5', <Qui key="q" face={FACE.lea} nom="Léa Martin" />, '23 nov. 2026', '31 janv.', ['neutral', 'Résilié, actif jusqu’au 31 janv.']],
]
function AdminPaiements({ tab = 'versements' }) {
  const abo = tab === 'abonnements'
  return (
    <Espace role="admin" on="paiements">
      <Tete titre="Paiements" sous="Tout passe par Stripe. Aucune donnée bancaire n’est gardée par Nalyko." />
      <div className="nw-cols nw-cols-3 nw-cols-keep">
        <Stat label="Encaissé ce mois-ci" value="6 480 €" />
        <Stat label="À verser aux coachs" value="1 964 €" />
        <Stat label="Suspendu" value="166,95 €" sub="2 signalements" />
      </div>
      <Tabs on={abo ? 3 : 1} items={[['Encaissements'], ['Versements aux coachs', null, 'w-admin-paiements'], ['Remboursements'], ['Abonnements', null, 'w-admin-abonnements']]} />
      <Toolbar search="Rechercher un coach" filters={[abo ? 'Tous les états' : 'Ce mois-ci']} />
      {abo ? (
        <Table head={['Coach', 'Abonné depuis', 'Prochaine échéance', 'État']} grid="1.4fr 1fr 1fr 210px" badge={3} rows={ABONNEMENTS.map(([k, ...cells]) => ({ key: k, cells: [cells[0], cells[1], cells[2], <Pill key="p" tone={cells[3][0]}>{cells[3][1]}</Pill>] }))} />
      ) : (
        <Table head={['Coach', 'Séance', 'Montant', 'Versement']} grid="1.3fr 1.4fr 80px 170px" badge={3} right={[2]} rows={VERSEMENTS.map(([k, ...cells]) => ({ key: k, cells: [cells[0], cells[1], cells[2], <Pill key="p" tone={cells[3][0]}>{cells[3][1]}</Pill>] }))} />
      )}
      <Pager texte={abo ? '1 à 5 sur 13 abonnements' : '1 à 5 sur 46 versements'} />
    </Espace>
  )
}

function AdminReglages({ etat }) {
  const [france, setFrance] = useState(etat === 'fermer')
  return (
    <Espace role="admin" on="reglages">
      <Tete titre="Réglages" />
      <div className="nw-stack nw-reglages">
        <div className="nw-card nw-form">
          <div><h2 className="nw-h2">Zones ouvertes</h2><p className="nw-small nw-muted nw-p0">Dans une zone fermée, les coachs voient « Bientôt disponible dans votre région ».</p></div>
          <div className="nw-list">
            <Item title="Monaco" sub="Toujours ouverte" right={<span className="nk-toggle nk-toggle-on nk-toggle-locked" role="switch" aria-checked="true" aria-label="Monaco" aria-disabled="true" />} />
            <Item title="France" sub={france ? 'Ouverte aux coachs et aux événements' : 'Fermée'} right={<button className={`nk-toggle${france ? ' nk-toggle-on' : ''}`} role="switch" aria-checked={france} aria-label="France" onClick={() => setFrance(!france)} />} />
          </div>
        </div>
        <div className="nw-card nw-form">
          <div><h2 className="nw-h2">Abonnement des coachs</h2><p className="nw-small nw-muted nw-p0">Un changement de prix vaut pour les nouveaux abonnés.</p></div>
          <div className="nw-cols nw-cols-2 nw-cols-keep"><WField label="Prix par mois" value="XX" trailing={<span className="nw-muted">€ TTC</span>} /><WField label="Essai gratuit" value="XX" trailing={<span className="nw-muted">jours</span>} /></div>
        </div>
        <div className="nw-card nw-form">
          <h2 className="nw-h2">Support</h2>
          <WField label="Adresse e-mail du support" value={`support@${DOMAINE}`} help="Le bouton d’aide de l’application et du site ouvre un e-mail vers cette adresse." />
        </div>
        <div><WBtn wide>Enregistrer</WBtn></div>
      </div>
      {etat === 'fermer' && <Modal title="Fermer la zone France ?" text="Ses coachs et ses événements disparaissent de l’application. Les réservations et les billets en cours restent valables." actions={<><WBtn tone="ghost" goto="w-admin-reglages">Annuler</WBtn><WBtn tone="danger" goto="w-admin-reglages">Fermer la zone</WBtn></>} />}
    </Espace>
  )
}

// ---------- La planche : une page, ses deux supports côte à côte ----------

const page = (id, title, subtitle, path, render, extra = {}) => ({ id, title, subtitle, path, render, ...extra })
// TEL : un état d'une page (il se rend sur les deux supports, comme sa page).
// MOBILE : une page qui n'existe que sur téléphone (le scanner, les menus du téléphone).
const TEL = { etat: true }
const MOBILE = { only: 'tel' }
const WEB = [
  {
    n: 'A', id: 'web-coach', title: 'Devenir coach',
    note: 'La page qui donne envie, puis un compte créé en une minute. Un seul compte pour l’application et le site.',
    pages: [
      page('w-devenir-coach', 'Accueil du site', 'La promesse faite aux coachs, la preuve par le produit, et l’application pour qui cherche une séance', '', () => <DevenirCoachPage />, { tone: 'land' }),
      page('w-inscription', 'Inscription', 'Six champs, ou Apple et Google', '/inscription', () => <InscriptionPage />),
      page('w-inscription-erreur', 'Inscription, champs à corriger', 'Chaque erreur dit quoi faire', '/inscription', () => <InscriptionPage etat="erreur" />),
      page('w-inscription-deja', 'E-mail déjà utilisé', 'On propose de se connecter', '/inscription', () => <InscriptionPage etat="deja" />, TEL),
      page('w-inscription-zone', 'Zone pas encore ouverte', 'Le message du cahier, sans impasse', '/inscription', () => <InscriptionPage etat="zone" />, TEL),
      page('w-email', 'E-mail à confirmer', 'Un lien à ouvrir avant de continuer', '/inscription/confirmer', () => <EmailAConfirmerPage />, TEL),
      page('w-connexion', 'Connexion', 'Coachs, acheteurs et administrateur', '/connexion', () => <ConnexionPage />),
      page('w-connexion-faux', 'Mot de passe incorrect', 'Sans dire lequel des deux est faux', '/connexion', () => <ConnexionPage etat="faux" />, TEL),
      page('w-connexion-expiree', 'Session expirée', 'On revient où l’on était', '/connexion', () => <ConnexionPage etat="expiree" />, TEL),
      page('w-mdp-oublie', 'Mot de passe oublié', 'Un lien par e-mail', '/mot-de-passe-oublie', () => <MotDePasseOubliePage />, TEL),
      page('w-mdp-envoye', 'Lien envoyé', 'La même réponse, que le compte existe ou non', '/mot-de-passe-oublie', () => <MotDePasseOubliePage etat="envoye" />, TEL),
    ],
  },
  {
    n: 'B', id: 'web-mise-en-route', title: 'Mise en route du coach',
    note: 'Trois étapes, puis la validation par l’équipe. Le coach sait toujours où il en est, et peut s’arrêter pour reprendre plus tard.',
    pages: [
      page('w-profil', 'Étape 1, profil et tarifs', 'L’aperçu montre ce que verront les clients', '/mise-en-route/profil', () => <ProfilPage />),
      page('w-profil-photo', 'Photo trop lourde', 'L’erreur nomme le fichier et la limite', '/mise-en-route/profil', () => <ProfilPage etat="photo" />, TEL),
      page('w-paiements', 'Étape 2, recevoir vos paiements', 'Ce que Stripe demande, dit avant d’y aller', '/mise-en-route/paiements', () => <PaiementsPage />),
      page('w-stripe-connect', 'Inscription chez Stripe', 'Page de Stripe : ses questions, son ordre, nos couleurs', '', () => <StripeConnectPage />, { url: 'connect.stripe.com' }),
      page('w-paiements-incomplet', 'Paiements, à compléter', 'Revenu de Stripe sans avoir fini', '/mise-en-route/paiements', () => <PaiementsPage etat="incomplet" />, TEL),
      page('w-paiements-verification', 'Paiements, vérification en cours', 'On peut continuer sans attendre', '/mise-en-route/paiements', () => <PaiementsPage etat="verification" />, TEL),
      page('w-paiements-valide', 'Paiements activés', 'Le compte bancaire est reconnu', '/mise-en-route/paiements', () => <PaiementsPage etat="valide" />, TEL),
      page('w-abonnement', 'Étape 3, abonnement', 'Le prix, ce qui est compris, sans engagement', '/mise-en-route/abonnement', () => <AbonnementPage />),
      page('w-stripe-abonnement', 'Paiement de l’abonnement', 'Page de Stripe, à nos couleurs', '', () => <StripeCheckout mode="abonnement" />, { url: 'checkout.stripe.com' }),
      page('w-attente', 'Profil en cours de validation', 'Les trois étapes sont faites, l’équipe vérifie', '/mise-en-route/validation', () => <AttentePage />),
      page('w-attente-corriger', 'Profil à corriger', 'Le motif, et un seul bouton', '/mise-en-route/validation', () => <AttentePage etat="corriger" />, TEL),
      page('w-attente-valide', 'Profil en ligne', 'Le moment attendu', '/mise-en-route/validation', () => <AttentePage etat="valide" />, TEL),
    ],
  },
  {
    n: 'C', id: 'web-espace-coach', title: 'Espace coach',
    note: 'Chaque écran répond à une question : qui vient aujourd’hui, qu’est-ce qui m’attend, quand suis-je payé.',
    pages: [
      page('w-coach-tableau', 'Tableau de bord', 'D’abord ce qui attend une réponse, puis la journée', '/coach', () => <CoachTableau />),
      page('w-coach-premier', 'Premier jour', 'Rien encore, mais quoi faire', '/coach', () => <CoachTableau etat="premier" />, TEL),
      page('w-coach-impaye', 'Abonnement impayé', 'Le profil est masqué, la marche à suivre est là', '/coach', () => <CoachTableau etat="impaye" />, TEL),
      page('w-coach-compte', 'Menu du compte', 'Profil, billets, abonnement, aide', '/coach', () => <CompteCoachTel />, MOBILE),
      page('w-coach-planning', 'Planning et disponibilités', 'La semaine type, les exceptions, les absences', '/coach/planning', () => <CoachPlanning />),
      page('w-coach-planning-vide', 'Aucun créneau', 'Sans créneau, pas de réservation', '/coach/planning', () => <CoachPlanning etat="vide" />, TEL),
      page('w-coach-absence', 'Ajouter une absence', 'Une période, deux dates', '/coach/planning', () => <CoachPlanning etat="absence" />, TEL),
      page('w-coach-reservations', 'Réservations', 'À traiter, à venir, passées', '/coach/reservations', () => <CoachReservations />),
      page('w-coach-reservation', 'Une réservation', 'Le détail à côté de la liste, l’agenda en un clic', '/coach/reservations', () => <CoachReservations vue="confirmee" />),
      page('w-coach-demande', 'Demande à domicile', 'Accepter ou refuser, avec le délai', '/coach/reservations', () => <CoachReservations vue="demande" />),
      page('w-coach-signalement', 'Répondre à un signalement', 'Donner sa version, ou accepter le remboursement', '/coach/reservations', () => <CoachReservations vue="signalement" />),
      page('w-coach-annuler', 'Annuler une séance', 'Un motif, envoyé au client', '/coach/reservations', () => <CoachReservations vue="annuler" />, TEL),
      page('w-coach-rembourser', 'Rembourser une séance', 'En totalité ou en partie', '/coach/reservations', () => <CoachReservations vue="rembourser" />, TEL),
      page('w-coach-expiree', 'Demande expirée', 'Pas de réponse à temps', '/coach/reservations', () => <CoachReservations vue="expiree" />, TEL),
      page('w-coach-versee', 'Séance déjà versée', 'Plus de remboursement depuis Nalyko', '/coach/reservations', () => <CoachReservations vue="versee" />, TEL),
      page('w-coach-clients', 'Clients', 'La liste, avec recherche', '/coach/clients', () => <CoachClients />),
      page('w-coach-client', 'Fiche d’un client', 'Son téléphone, son historique', '/coach/clients', () => <CoachClients vue="fiche" />),
      page('w-coach-clients-vide', 'Aucun client', 'Avant la première réservation', '/coach/clients', () => <CoachClients vue="vide" />, TEL),
      page('w-stripe-portail', 'Mon abonnement', 'Espace client de Stripe : carte, factures, résiliation', '', () => <StripePortailPage />, { url: 'billing.stripe.com' }),
    ],
  },
  {
    n: 'D', id: 'web-billetterie', title: 'Billetterie',
    note: 'Ouverte à tous, avec ou sans compte. Pensée d’abord pour le téléphone : on y arrive par un lien partagé.',
    pages: [
      page('w-evenements', 'Événements', 'Les prochaines dates, en affiches', '/evenements', () => <EvenementsPage />),
      page('w-evenements-vide', 'Aucun événement', 'Rien n’est en vente', '/evenements', () => <EvenementsPage etat="vide" />, TEL),
      page('w-evenements-chargement', 'Chargement', 'La page se dessine avant ses images', '/evenements', () => <EvenementsPage etat="chargement" />, TEL),
      page('w-menu', 'Menu', 'Sur téléphone, le menu s’ouvre en page', '/evenements', () => <MenuTelPage />, MOBILE),
      page('w-evenement', 'Fiche d’un événement', 'Tout pour décider, le prix toujours visible', '/evenements/yoga-au-lever-du-soleil', () => <EvenementPage />),
      page('w-evenement-complet', 'Événement complet', 'On renvoie vers les autres dates', '/evenements/atelier-respiration', () => <EvenementPage etat="complet" />, TEL),
      page('w-evenement-termine', 'Événement passé', 'La page reste, la vente est fermée', '/evenements/yoga-au-lever-du-soleil', () => <EvenementPage etat="termine" />, TEL),
      page('w-evenement-annule', 'Événement annulé', 'Le remboursement est dit tout de suite', '/evenements/yoga-au-lever-du-soleil', () => <EvenementPage etat="annule" />, TEL),
      page('w-achat', 'Achat de places', 'Un nom par billet, vos coordonnées, puis le paiement', '/evenements/yoga-au-lever-du-soleil/places', () => <AchatPage />),
      page('w-achat-erreur', 'Achat, champs à corriger', 'Le récapitulatif en tête, l’erreur redite contre le champ', '/evenements/yoga-au-lever-du-soleil/places', () => <AchatPage etat="erreur" />),
      page('w-stripe-billets', 'Paiement des billets', 'Page de Stripe, à nos couleurs', '', () => <StripeCheckout />, { url: 'checkout.stripe.com' }),
      page('w-achat-places', 'Plus assez de places', 'Quelqu’un a été plus rapide', '/evenements/yoga-au-lever-du-soleil/places', () => <AchatPage etat="places" />, TEL),
      page('w-stripe-refuse', 'Carte refusée', 'Stripe le dit dans sa page, rien n’est débité', '', () => <StripeCheckout etat="refuse" />, { ...TEL, url: 'checkout.stripe.com' }),
      page('w-billet-confirme', 'Billet confirmé', 'Les billets, leur QR code, le PDF', '/billets/confirmation', () => <BilletConfirmePage />),
      page('w-mes-billets', 'Mes billets', 'Achetés avec un compte, retrouvés à tout moment', '/mes-billets', () => <MesBilletsPage />),
      page('w-mes-billets-vide', 'Mes billets, vide', 'Aucun achat pour l’instant', '/mes-billets', () => <MesBilletsPage etat="vide" />, TEL),
      page('w-mes-billets-compte', 'Mes billets, sans compte', 'Les billets restent dans l’e-mail', '/mes-billets', () => <MesBilletsPage etat="sans-compte" />, TEL),
      page('w-introuvable', 'Page introuvable', 'Un lien ancien ou mal recopié', '/page-inconnue', () => <IntrouvablePage />, TEL),
    ],
  },
  {
    n: 'E', id: 'web-scanner', title: 'Scanner de billets',
    note: 'Dans le navigateur du téléphone, sans compte ni application. Le résultat se lit à un mètre.',
    pages: [
      page('w-scan-code', 'Code d’accès', 'Six chiffres, donnés par l’organisateur', '/scanner', () => <ScanCodePage />, MOBILE),
      page('w-scan-reconnu', 'Code reconnu', 'L’événement s’affiche avant de commencer', '/scanner', () => <ScanCodePage etat="reconnu" />, MOBILE),
      page('w-scan-faux', 'Code incorrect', 'Le nombre d’essais restants est dit', '/scanner', () => <ScanCodePage etat="faux" />, MOBILE),
      page('w-scan-bloque', 'Trop d’essais', 'Le scanner se ferme un moment', '/scanner', () => <ScanCodePage etat="bloque" />, MOBILE),
      page('w-scan-tot', 'Code pas encore valable', 'Il ouvre la veille de l’événement', '/scanner', () => <ScanCodePage etat="tot" />, MOBILE),
      page('w-scan-expire', 'Code expiré', 'Après le jour de l’événement', '/scanner', () => <ScanCodePage etat="expire" />, MOBILE),
      page('w-scan-autorisation', 'Autorisation de l’appareil photo', 'Fenêtre du téléphone, non modifiable', '/scanner', () => <ScanPage etat="autorisation" />, MOBILE),
      page('w-scan', 'Scan', 'Le viseur, et le dernier billet lu', '/scanner', () => <ScanPage />, MOBILE),
      page('w-scan-valide', 'Billet valide', 'Le nom en grand', '/scanner', () => <ScanPage etat="valide" />, { ...MOBILE, tone: 'ok' }),
      page('w-scan-deja', 'Billet déjà scanné', 'L’heure du premier passage', '/scanner', () => <ScanPage etat="deja" />, { ...MOBILE, tone: 'used' }),
      page('w-scan-inconnu', 'Billet inconnu', 'Pas un billet de cet événement', '/scanner', () => <ScanPage etat="inconnu" />, { ...MOBILE, tone: 'bad' }),
      page('w-scan-photo', 'Appareil photo bloqué', 'Comment le rouvrir, en trois gestes', '/scanner', () => <ScanPage etat="photo" />, MOBILE),
      page('w-scan-horsligne', 'Pas de connexion', 'Le scan a besoin d’internet', '/scanner', () => <ScanPage etat="horsligne" />, MOBILE),
    ],
  },
  {
    n: 'F', id: 'web-administration', title: 'Administration',
    note: 'Pensée pour l’ordinateur. Une liste par sujet, le détail à côté, la décision en bas.',
    pages: [
      page('w-admin-tableau', 'Tableau de bord', 'Ce qui attend une décision, puis l’activité', '/admin', () => <AdminTableau />),
      page('w-admin-calme', 'Rien à traiter', 'Le tableau de bord quand tout est à jour', '/admin', () => <AdminTableau etat="calme" />, TEL),
      page('w-admin-coachs', 'Coachs', 'Recherche, filtre, file « à valider »', '/admin/coachs', () => <AdminCoachs />),
      page('w-admin-coach', 'Valider un coach', 'Sa fiche à côté de la file d’attente', '/admin/coachs', () => <AdminCoachs vue="fiche" />),
      page('w-admin-correction', 'Demander une correction', 'Le motif part par e-mail', '/admin/coachs', () => <AdminCoachs vue="correction" />, TEL),
      page('w-admin-valide', 'Profil validé', 'Le message de confirmation', '/admin/coachs', () => <AdminCoachs vue="valide" />, TEL),
      page('w-admin-suspendre', 'Suspendre un coach', 'Ce que cela annule est dit avant', '/admin/coachs', () => <AdminCoachs vue="suspendre" />),
      page('w-admin-particuliers', 'Particuliers', 'La liste des comptes', '/admin/particuliers', () => <AdminParticuliers />),
      page('w-admin-particulier', 'Fiche d’un particulier', 'Ses séances, ses billets', '/admin/particuliers', () => <AdminParticuliers vue="fiche" />),
      page('w-admin-reservations', 'Réservations et signalements', 'Les signalements d’abord', '/admin/reservations', () => <AdminReservations />),
      page('w-admin-signalement', 'Trancher un signalement', 'Les deux versions, puis trois décisions possibles', '/admin/reservations', () => <AdminReservations vue="signalement" />),
      page('w-admin-versee', 'Coach déjà payé', 'Plus de remboursement depuis la plateforme', '/admin/reservations', () => <AdminReservations vue="versee" />, TEL),
      page('w-admin-evenements', 'Événements', 'Les ventes d’un coup d’œil', '/admin/evenements', () => <AdminEvenements />),
      page('w-admin-creer', 'Créer un événement', 'L’affiche se construit à côté du formulaire', '/admin/evenements/nouveau', () => <AdminEvenements vue="creer" />),
      page('w-admin-evenement', 'Un événement', 'Les billets vendus et le code du scanner', '/admin/evenements/yoga-au-lever-du-soleil', () => <AdminEvenements vue="fiche" />),
      page('w-admin-nouveau-code', 'Nouveau code du scanner', 'L’ancien cesse de fonctionner', '/admin/evenements/yoga-au-lever-du-soleil', () => <AdminEvenements vue="code" />, TEL),
      page('w-admin-rembourser-billet', 'Rembourser un billet', 'À la main, en un clic', '/admin/evenements/yoga-au-lever-du-soleil', () => <AdminEvenements vue="billet" />, TEL),
      page('w-admin-date', 'Changer la date', 'Les acheteurs sont prévenus', '/admin/evenements/yoga-au-lever-du-soleil', () => <AdminEvenements vue="date" />, TEL),
      page('w-admin-annuler-evenement', 'Annuler un événement', 'Tous les billets sont remboursés', '/admin/evenements/yoga-au-lever-du-soleil', () => <AdminEvenements vue="annuler" />, TEL),
      page('w-admin-paiements', 'Paiements, versements', 'À venir, suspendus, versés', '/admin/paiements', () => <AdminPaiements />),
      page('w-admin-abonnements', 'Paiements, abonnements', 'Actifs, en essai, impayés, résiliés', '/admin/paiements', () => <AdminPaiements tab="abonnements" />),
      page('w-admin-reglages', 'Réglages', 'Zones, abonnement, support', '/admin/reglages', () => <AdminReglages />),
      page('w-admin-fermer-zone', 'Fermer une zone', 'Ce qui disparaît, ce qui reste valable', '/admin/reglages', () => <AdminReglages etat="fermer" />, TEL),
    ],
  },
]

function Vue({ nom, tel = false, children }) {
  return (
    <div className="nw-vue" data-ecran={nom} data-ecran-facteur={tel ? undefined : 2}>
      <div className="nw-vue-bar"><span>{tel ? <Smartphone size={14} /> : <Monitor size={14} />}{tel ? 'Téléphone' : 'Ordinateur'}</span><BoutonImage /></div>
      <div className={`nw-cadre ${tel ? 'nw-cadre-tel' : 'nw-cadre-desk'}`} data-ecran-cadre>{children}</div>
    </div>
  )
}
function WebCard({ page: p, support }) {
  // Une page se montre sur UN support à la fois (Noé, 22 décembre 2026) : la
  // version ordinateur d'abord, l'interrupteur passe à la version téléphone.
  // Une page réservée au téléphone (scanner, menus) reste un téléphone.
  const tel = support === 'tel' || p.only === 'tel'
  const url = p.url || `${DOMAINE}${p.path}`
  return (
    <article id={`mk-${p.id}`} className={`nk-mockup-card nw-card-page${tel ? '' : ' nw-wide'}`}>
      <div className="nk-card-head"><h3>{p.title}</h3><p>{p.subtitle}</p></div>
      <div className="nw-duo">
        {tel
          ? <Vue nom={p.only === 'tel' ? p.title : `${p.title} (téléphone)`} tel><TelFrame url={url} tone={p.tone}>{p.render()}</TelFrame></Vue>
          : <Vue nom={`${p.title} (ordinateur)`}><DeskFrame url={url}>{p.render()}</DeskFrame></Vue>}
      </div>
    </article>
  )
}
function WebFlow({ flow, support }) {
  return (
    <section className="nk-flow" id={flow.id}>
      <div className="nk-flow-head"><span>{flow.n}</span><h2>{flow.title}</h2><p>{flow.note}</p></div>
      <div className="nk-gallery">{flow.pages.map((p) => <WebCard key={p.id} page={p} support={support} />)}</div>
    </section>
  )
}

// L'interrupteur du site : ordinateur ou téléphone. Sur un petit écran, la
// version téléphone s'impose et l'interrupteur disparaît.
const PETIT_ECRAN = '(max-width: 760px)'
function useSupportDuSite() {
  const petit = () => typeof window !== 'undefined' && window.matchMedia(PETIT_ECRAN).matches
  const [choix, setChoix] = useState('ordi')
  const [etroit, setEtroit] = useState(petit)
  useEffect(() => {
    const mq = window.matchMedia(PETIT_ECRAN)
    const suivre = () => setEtroit(mq.matches)
    mq.addEventListener('change', suivre)
    return () => mq.removeEventListener('change', suivre)
  }, [])
  return [etroit ? 'tel' : choix, setChoix]
}
function Interrupteur({ support, choisir }) {
  // On garde sous les yeux la page qu'on regardait : la hauteur de la planche change du tout au tout.
  function basculer(vers) {
    if (vers === support) return
    const cartes = [...document.querySelectorAll('.nw-card-page')]
    const vue = cartes.find((c) => c.getBoundingClientRect().bottom > 120)
    choisir(vers)
    if (vue) requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(vue.id)?.scrollIntoView({ block: 'start' })))
  }
  return (
    <div className="nw-switch-bar">
      <div className="nw-switch" role="group" aria-label="Version du site">
        <button type="button" aria-pressed={support === 'ordi'} onClick={() => basculer('ordi')}><Monitor size={14} />Ordinateur</button>
        <button type="button" aria-pressed={support === 'tel'} onClick={() => basculer('tel')}><Smartphone size={14} />Téléphone</button>
      </div>
    </div>
  )
}

function BoutonImage() {
  const { etat, telecharger } = useTelechargerEcran({ facteur: FINESSE })
  const libelle = etat === 'erreur' ? 'Réessayer le téléchargement' : etat === 'encours' ? 'Préparation de l’image' : 'Télécharger l’image de cet écran'
  return (
    <button type="button" className={`nk-card-download${etat === 'erreur' ? ' nk-card-download-error' : ''}`} onClick={telecharger} disabled={etat === 'encours'} aria-label={libelle} title={libelle}>
      {etat === 'encours' ? <i className="nk-spin" /> : <Download size={16} />}
    </button>
  )
}

function MockupCard({ mockup }) {
  return (
    <article id={`mk-${mockup.id}`} className="nk-mockup-card" data-ecran={mockup.title}>
      <div className="nk-card-head">
        <BoutonImage />
        <h3>{mockup.title}</h3>
        <p>{mockup.subtitle}</p>
        {(mockup.scroll || mockup.notes) && (
          <div className="nk-annotations">
            {mockup.scroll && <span className="nk-scroll-chip"><ChevronDown size={12} /> Écran défilable</span>}
            {(mockup.notes || []).map((n) => <span key={n}>{n}</span>)}
          </div>
        )}
      </div>
      <div className="nk-export-wrap" data-ecran-cadre><PhoneFrame bar={mockup.bar} home={mockup.home}>{mockup.screen}</PhoneFrame></div>
    </article>
  )
}

function Flow({ flow }) {
  return (
    <section className="nk-flow" id={flow.id}>
      <div className="nk-flow-head">
        <span>{flow.n}</span>
        <h2>{flow.title}</h2>
        <p>{flow.note}</p>
      </div>
      <div className="nk-gallery">
        {flow.mockups.filter(Boolean).map((mockup) => <MockupCard key={mockup.id} mockup={mockup} />)}
      </div>
    </section>
  )
}

export default function NalykoMockupsPage() {
  const [support, choisirSupport] = useSupportDuSite()
  return (
    <main className="nalyko-mockups-page">
      <section className="nk-landing-hero">
        <p className="nk-eyebrow">Proposition design</p>
        <h1>Nalyko, l’application et le site</h1>
        <p className="nk-reference">Nalyko · APP-2026-209</p>
        <nav className="nk-hero-nav" aria-label="Aller à">
          <a href="#decouvrir"><Smartphone size={14} />Application mobile</a>
          <a href="#site-web"><Monitor size={14} />Site web</a>
        </nav>
        <div className="nk-hero-actions">
          <span className="nk-proto-note"><Sparkles size={14} /> Maquette interactive, touchez les boutons</span>
          <TelechargerTout nomProjet="Nalyko" facteur={FINESSE} className="nk-download-all" />
        </div>
      </section>

      <DirectionArtistique />
      {FLOWS.map((flow) => <Flow key={flow.n} flow={flow} />)}
      <ChoixDuProjet n="08" />
      {COMMUNS.map((flow) => <Flow key={flow.n} flow={flow} />)}

      <section className="nw-part" id="site-web">
        <p className="nk-eyebrow">Deuxième partie</p>
        <h2>Le site web</h2>
        <p>Les 23 pages du cahier : coachs, billetterie, scanner de billets et administration. La version ordinateur d’abord ; l’interrupteur montre la même page sur téléphone.</p>
        <nav className="nk-hero-nav" aria-label="Parcours du site">
          {WEB.map((flow) => <a key={flow.id} href={`#${flow.id}`}>{flow.title}</a>)}
        </nav>
      </section>
      <div className="nw-site">
        <Interrupteur support={support} choisir={choisirSupport} />
        {WEB.map((flow) => <WebFlow key={flow.id} flow={flow} support={support} />)}
      </div>
    </main>
  )
}
