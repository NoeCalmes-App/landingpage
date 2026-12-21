import { useEffect, useId, useRef, useState } from 'react'
import {
  ArrowRight,
  Bell,
  Building2,
  CalendarCheck,
  CalendarDays,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  Clock3,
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
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  Search,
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
  WifiOff,
  X,
} from 'lucide-react'
import './nalyko-mockups.css'
import StatusBarIcons from './StatusBarIcons'
import { TelechargerTout } from './maquette-commun/Telechargement.jsx'
import { useTelechargerEcran } from './maquette-commun/capture.js'

// ============================================================
// NALYKO, MAQUETTE V2 · application mobile · APP-2026-209
// Charte « Lagon et corail » en clair. Brief validé par Noé le 21/12/2026.
// Les 20 écrans mobiles du cahier, leurs états, les éléments du modèle.
// Le site web (23 pages) viendra dans ce même fichier, à la suite.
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
  clara: VISAGE('1580489944761-15a19d654956'),
  marco: VISAGE('1507003211169-0a1dd7228f2d'),
  ines: VISAGE('1508214751196-bcfd4ca60f91'),
  thomas: VISAGE('1506794778202-cad84cf45f1d'),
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
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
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
    <div className={`nk-statusbar${tone === 'light' ? ' nk-statusbar-light' : ''}${tone === 'solid' ? ' nk-statusbar-solid' : ''}`}>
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
function Sign({ size = 22, wave = 'currentColor', sun = 'var(--accent)' }) {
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
function Qr({ size = 132, seed = 7 }) {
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
      <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" aria-label="QR code du billet"><path d={d} fill="currentColor" /></svg>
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
const OUVERTURES = [
  { titre: <>Votre séance,<br />à votre rythme.</>, texte: 'Bien-être, sport, médecine douce : les coachs près de chez vous, réservés en quelques gestes.', cta: 'Continuer', vers: 'ouverture-2' },
  { photo: PHOTO.coaching, pos: '28% 40%', titre: <>Un créneau libre,<br />c’est réservé.</>, texte: 'Les horaires disponibles s’affichent tout de suite. Vous choisissez, vous payez, c’est confirmé.', cta: 'Continuer', vers: 'ouverture-3' },
  { photo: PHOTO.course, pos: '62% 40%', titre: <>Des événements<br />à vivre ensemble.</>, texte: 'Stages, sorties, ateliers : prenez votre place et gardez votre billet dans l’application.', cta: 'Découvrir les coachs', vers: 'accueil' },
]
function OuvertureScreen({ n }) {
  const o = OUVERTURES[n]
  return (
    <>
      <div className="nk-body nk-ouverture" style={{ paddingBottom: 'calc(var(--edge-bottom) + var(--control-primary) + 12px)' }}>
        {o.photo && <img className="nk-ouv-photo" src={o.photo} alt="" style={{ objectPosition: o.pos }} />}
        {o.photo && <div className="nk-ouv-fade" />}
        <div className="nk-ouv-top">
          <Logo />
          {n < 2 && <LinkBtn tone="on-brand" goto="accueil">Passer</LinkBtn>}
        </div>
        {n === 0 && (
          <div className="nk-ouv-bento">
            <figure className="nk-ouv-tile nk-ouv-tile-tall"><img src={PHOTO.corde} alt="" /><figcaption><Pill tone="photo">Sport</Pill></figcaption></figure>
            <figure className="nk-ouv-tile"><img src={PHOTO.pierres} alt="" /><figcaption><Pill tone="photo">Bien-être</Pill></figcaption></figure>
            <figure className="nk-ouv-tile"><img src={PHOTO.bol} alt="" /><figcaption><Pill tone="photo">Médecine douce</Pill></figcaption></figure>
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
          <p>Move. Feel. Connect.</p>
          <h1 className="nk-display">{o.titre}</h1>
          <span>{o.texte}</span>
        </div>
        <div className="nk-ouv-foot">
          <div className="nk-dots">{[0, 1, 2].map((i) => <i key={i} className={i === n ? 'nk-dot-on' : ''} />)}</div>
          {n === 0 && <LinkBtn tone="on-brand">Vous êtes coach ?&nbsp;<u>Rejoindre Nalyko</u></LinkBtn>}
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
  return (
    <>
      <div className="nk-body nk-body-scroll nk-body-tab">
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

        {etat === 'chargement' && (
          <>
            <div className="nk-cats" style={{ marginTop: 12 }}>
              {[0, 1, 2].map((k) => <div key={k}><div className="nk-skeleton" style={{ height: 64, borderRadius: 16 }} /><div className="nk-skeleton" style={{ width: 48, height: 10, margin: '8px auto 0' }} /></div>)}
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
            <div className="nk-cats" style={{ marginTop: 12 }}>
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
      { id: 'ouverture-1', title: 'Ouverture, 1 sur 3', subtitle: 'Les trois univers, d’un coup d’œil', screen: <OuvertureScreen n={0} />, bar: 'light', home: 'light', notes: ['On peut passer à tout moment', 'Un lien pour les coachs'] },
      { id: 'ouverture-2', title: 'Ouverture, 2 sur 3', subtitle: 'Un créneau libre, c’est réservé', screen: <OuvertureScreen n={1} />, bar: 'light', home: 'light', notes: ['Un coach, ses créneaux libres'] },
      { id: 'ouverture-3', title: 'Ouverture, 3 sur 3', subtitle: 'Les événements et leurs billets', screen: <OuvertureScreen n={2} />, bar: 'light', home: 'light', notes: ['Aucune question, aucune autorisation'] },
      { id: 'accueil', title: 'Accueil', subtitle: 'Les coachs de votre ville, leurs prochains créneaux', screen: <AccueilScreen />, bar: 'solid', scroll: true, notes: ['Un créneau se réserve d’un geste'] },
      { id: 'ville', title: 'Choisir sa ville', subtitle: 'Depuis l’en-tête de l’accueil', screen: <VilleScreen />, notes: ['Jamais d’accès à la position'] },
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
      { id: 'accueil-habitue', title: 'Accueil d’un habitué', subtitle: 'Sa prochaine séance, puis ses coachs', screen: <AccueilScreen etat="habitue" />, bar: 'solid', scroll: true, notes: ['Ses coachs en premier'] },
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
      { id: 'accueil-jour-j', title: 'Le jour de l’événement', subtitle: 'Le billet remonte tout seul en haut de l’accueil', screen: <AccueilScreen etat="jour-j" />, bar: 'solid', scroll: true, notes: ['Rien à chercher à l’entrée'] },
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
      { id: 'etat-chargement', title: 'Ça charge', subtitle: 'La forme de la page, avant son contenu', screen: <AccueilScreen etat="chargement" />, bar: 'solid', notes: ['Jamais de page vide'] },
      { id: 'etat-hors-ligne', title: 'Sans connexion', subtitle: 'Un bandeau en haut, la page reste lisible', screen: <AccueilScreen etat="hors-ligne" />, bar: 'solid', scroll: true, notes: ['Il part seul au retour du réseau'] },
      { id: 'etat-vide', title: 'Aucun coach pour ces filtres', subtitle: 'Une explication et une sortie', screen: <AccueilScreen etat="vide" />, bar: 'solid', notes: ['Cliquable : Modifier les filtres'] },
      { id: 'etat-zone', title: 'Ville pas encore ouverte', subtitle: 'Les réservations en cours restent valables', screen: <AccueilScreen etat="zone" />, bar: 'solid', notes: ['Retour à Monaco en un geste'] },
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
      { id: 'message-info', title: 'Information', subtitle: 'Un simple constat', screen: <AvecMessage tone="neutral" text="Filtres réinitialisés."><AccueilScreen /></AvecMessage>, bar: 'solid', scroll: true },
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
  return (
    <main className="nalyko-mockups-page">
      <section className="nk-landing-hero">
        <p className="nk-eyebrow">Proposition design</p>
        <h1>Nalyko, l’application mobile</h1>
        <p className="nk-reference">Nalyko · APP-2026-209</p>
        <div className="nk-hero-actions">
          <span className="nk-proto-note"><Sparkles size={14} /> Maquette interactive, touchez les boutons</span>
          <TelechargerTout nomProjet="Nalyko" facteur={FINESSE} className="nk-download-all" />
        </div>
      </section>

      <DirectionArtistique />
      {FLOWS.map((flow) => <Flow key={flow.n} flow={flow} />)}
      <ChoixDuProjet n="08" />
      {COMMUNS.map((flow) => <Flow key={flow.n} flow={flow} />)}
    </main>
  )
}
