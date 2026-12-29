import {
  ArrowRight,
  BadgeCheck,
  Bell,
  CalendarDays,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Delete,
  EyeOff,
  FileText,
  Flag,
  Home,
  Inbox,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import './immomatch-mockups.css'
import StatusBarIcons from './StatusBarIcons'

// ============================================================
// IMMOMATCH · maquette V1, refaite à neuf le 28/12/2026
// Vendeurs volontaires, acheteurs qualifiés, mise en relation.
// Périmètre : « Écrans prévus dans la première version » du cahier
// des charges. Rien ici que le devis ne vende.
// La charte, ses preuves et ses verdicts : en tête du CSS.
// ============================================================

// Le numéro du devis, recopié de Nowork. Il ne s'invente pas : tant
// qu'il est vide, l'en-tête n'affiche que le nom du projet.
const DEVIS = ''

// Visages : pravatar, numéros fixes. Maisons : de vraies échoppes de la
// métropole bordelaise (Wikimedia Commons, CC BY-SA 4.0, créditées en
// bas de page). Une villa d'architecte n'a rien d'une maison de Caudéran.
const FACE = {
  marc: 'https://i.pravatar.cc/120?img=17',
  camille: 'https://i.pravatar.cc/120?img=44',
  nadia: 'https://i.pravatar.cc/120?img=26',
  julien: 'https://i.pravatar.cc/120?img=59',
  sarah: 'https://i.pravatar.cc/120?img=32',
}

const COMMONS = 'https://upload.wikimedia.org/wikipedia/commons/thumb'
const PHOTO = {
  caude: `${COMMONS}/b/b8/SMJ-%C3%89choppe_lagerstroemia.jpg/960px-SMJ-%C3%89choppe_lagerstroemia.jpg`,
  pessac: `${COMMONS}/1/1e/SMJ-%C3%89choppe_r%C3%A9hauss%C3%A9e.jpg/960px-SMJ-%C3%89choppe_r%C3%A9hauss%C3%A9e.jpg`,
  ouverture: `${COMMONS}/8/82/SMJ-%C3%89choppe_soulign%C3%A9e.jpg/960px-SMJ-%C3%89choppe_soulign%C3%A9e.jpg`,
  chartrons: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=700&q=80',
}

// Les cinq critères du rapprochement, dans l'ordre du cahier des
// charges : prix, localisation, surface, chambres, délai. Le score
// affiché est leur moyenne, pour que les écrans se recoupent.
const ACCORD = {
  caude: [96, 92, 100, 100, 72],
  pessac: [100, 78, 100, 100, 52],
  chartrons: [100, 100, 55, 75, 40],
  nadia: [90, 100, 85, 80, 50],
}

// Prototype cliquable : les vrais boutons mènent à la carte suivante.
function goTo(id) {
  const el = document.getElementById(`mk-${id}`)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function StatusBar({ light = false }) {
  return (
    <div className={`im-statusbar${light ? ' im-statusbar-light' : ''}`}>
      <span>9:41</span>
      <div className="im-status-icons"><StatusBarIcons /></div>
    </div>
  )
}

function PhoneFrame({ children, lightBar = false }) {
  return (
    <div className="im-phone-export">
      <div className="im-phone">
        <div className="im-screen">
          <StatusBar light={lightBar} />
          {children}
          <div className="im-home-indicator" />
        </div>
      </div>
    </div>
  )
}

/* ─────────────── Composants partagés ─────────────── */

function UiButton({ children, tone = '', size = '', goto }) {
  const cls = ['im-btn', tone && `im-btn-${tone}`, size && `im-btn-${size}`].filter(Boolean).join(' ')
  return <button className={cls} onClick={goto ? () => goTo(goto) : undefined}>{children}</button>
}

function IconButton({ children, label, goto, glass = false, solid = false }) {
  const cls = ['im-icon-btn', glass && 'im-glass', solid && 'im-icon-btn-solid'].filter(Boolean).join(' ')
  return <button className={cls} aria-label={label} onClick={goto ? () => goTo(goto) : undefined}>{children}</button>
}

function Pill({ tone = 'neutral', children }) {
  return <span className={`im-pill im-pill-${tone}`}>{children}</span>
}

function GlassPill({ children }) {
  return <span className="im-pill im-pill-glass im-glass">{children}</span>
}

function Avatar({ src, size = 'md' }) {
  return <span className={`im-avatar im-avatar-${size}`}><img src={src} alt="" /></span>
}

// Le signe, en petit : cinq traits, un par critère. Plus un critère
// s'accorde, plus son trait est haut.
function Profil({ values, size = '', empty = false }) {
  const cls = ['im-profil', size && `im-profil-${size}`, empty && 'im-profil-empty'].filter(Boolean).join(' ')
  return (
    <span className={cls} aria-hidden="true">
      {values.map((v, i) => (
        <i key={i} style={{ height: `${Math.max(24, Math.round(((v - 40) / 60) * 100))}%` }} />
      ))}
    </span>
  )
}

function Score({ values, size = '' }) {
  const value = Math.round(values.reduce((a, b) => a + b, 0) / values.length)
  return (
    <div className={`im-score${size ? ` im-score-${size}` : ''}`}>
      <strong className="im-num">{value}<small>&nbsp;%</small></strong>
      <Profil values={values} />
    </div>
  )
}

// L'avancement du financement se lit par trois crans et un mot :
// aucune couleur à apprendre.
function Niveau({ n, children }) {
  return (
    <span className="im-niveau">
      <span aria-hidden="true">{[1, 2, 3].map((i) => <i key={i} className={i <= n ? 'on' : ''} />)}</span>
      {children}
    </span>
  )
}

function Verifie({ children = 'Profil vérifié' }) {
  return <Pill tone="accent"><BadgeCheck size={12} />{children}</Pill>
}

function TopBar({ title, meta, back, action, children }) {
  return (
    <div className="im-topbar">
      {back ? <IconButton goto={back} label="Retour"><ChevronLeft size={18} /></IconButton> : <span />}
      <div className="im-topbar-title">
        {children || (<><strong>{title}</strong>{meta && <span>{meta}</span>}</>)}
      </div>
      {action || <span />}
    </div>
  )
}

function Hello({ face, name }) {
  return (
    <div className="im-toprow">
      <div className="im-hello"><Avatar src={face} size="sm" />Bonjour {name}</div>
      <IconButton label="Notifications"><Bell size={17} /></IconButton>
    </div>
  )
}

const TABS = {
  acheteur: [
    { id: 'biens', Icon: Home, label: 'Biens', to: 'matches' },
    { id: 'projet', Icon: SlidersHorizontal, label: 'Projet', to: 'buyer-budget' },
    { id: 'messages', Icon: MessageCircle, label: 'Messages', to: 'messages' },
    { id: 'profil', Icon: User, label: 'Profil', to: 'settings' },
  ],
  vendeur: [
    { id: 'bien', Icon: Home, label: 'Mon bien', to: 'seller-dashboard' },
    { id: 'demandes', Icon: Inbox, label: 'Demandes', to: 'requests', badge: 2 },
    { id: 'messages', Icon: MessageCircle, label: 'Messages', to: 'messages' },
    { id: 'profil', Icon: User, label: 'Profil', to: 'settings' },
  ],
}

function TabBar({ role, active }) {
  return (
    <div className="im-tabbar">
      {TABS[role].map(({ id, Icon, label, to, badge }) => (
        <div
          key={id}
          role="button"
          tabIndex={0}
          className={`im-tab${id === active ? ' im-tab-active' : ''}`}
          onClick={() => goTo(to)}
        >
          <Icon size={19} />
          {badge && <b className="im-tab-badge">{badge}</b>}
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

function Section({ children, action }) {
  return <div className="im-section"><strong>{children}</strong>{action}</div>
}

function Field({ label, value, unit, active = false, help }) {
  return (
    <div className="im-field">
      <label>{label}</label>
      <div className={`im-input im-num${active ? ' im-input-active' : ''}`}>
        {value}{active && <i className="im-caret" />}{unit && <span>{unit}</span>}
      </div>
      {help && <p className="im-help">{help}</p>}
    </div>
  )
}

function SettingRow({ title, hint, value, control, goto }) {
  return (
    <div
      className="im-row im-row-plain"
      {...(goto ? { role: 'button', tabIndex: 0, style: { cursor: 'pointer' }, onClick: () => goTo(goto) } : {})}
    >
      <div className="im-row-text"><strong>{title}</strong>{hint && <small>{hint}</small>}</div>
      {control || <span className="im-row-value">{value}<ChevronRight size={14} /></span>}
    </div>
  )
}

/* ─────────────── Écrans · l'acheteur ─────────────── */

// L'écran qui porte la valeur côté acheteur : les biens viennent à lui,
// classés. Le score du premier est le plus gros élément de l'écran.
function MatchesScreen() {
  return (
    <div className="im-content im-with-tab">
      <Hello face={FACE.camille} name="Camille" />
      <h1 className="im-h1">3 biens correspondent à votre projet</h1>
      <button className="im-project-chip" onClick={() => goTo('buyer-budget')}>
        <SlidersHorizontal size={13} />Maison · Bordeaux, 15 km · 620 000 €<ChevronRight size={13} />
      </button>

      <div className="im-match-hero" role="button" tabIndex={0} onClick={() => goTo('property-detail')}>
        <div className="im-match-photo">
          <img src={PHOTO.caude} alt="" />
          <GlassPill><BadgeCheck size={12} />Vendeur vérifié</GlassPill>
          <GlassPill>Nouveau</GlassPill>
        </div>
        <div className="im-match-body">
          <div className="im-match-info">
            <strong className="im-heading">Maison · Caudéran</strong>
            <small>120 m² · 4 chambres</small>
            <b className="im-price im-num">595 000 €</b>
          </div>
          <Score values={ACCORD.caude} size="lg" />
        </div>
      </div>

      <div className="im-match-row">
        <span className="im-thumb"><img src={PHOTO.pessac} alt="" /></span>
        <div className="im-match-info">
          <strong className="im-row-title">Maison · Pessac</strong>
          <small>118 m² · 4 chambres</small>
          <b className="im-price im-num">548 000 €</b>
        </div>
        <Score values={ACCORD.pessac} />
      </div>
      <div className="im-match-row">
        <span className="im-thumb"><img src={PHOTO.chartrons} alt="" /></span>
        <div className="im-match-info">
          <strong className="im-row-title">Appartement · Chartrons</strong>
          <small>98 m² · 3 chambres</small>
          <b className="im-price im-num">512 000 €</b>
        </div>
        <Score values={ACCORD.chartrons} />
      </div>

      <TabBar role="acheteur" active="biens" />
    </div>
  )
}

// Le signe en grand. Pour chaque critère, la bande est ce que cherche
// l'acheteur et le point est ce qu'offre le bien. Positions en pour cent
// de la piste : elles illustrent, le texte dessous donne les vrais chiffres.
const CRITERES = [
  { nom: 'Prix', pct: 96, de: 0, a: 78, point: 72, texte: '595 000 €. Votre budget va jusqu’à 620 000 €.' },
  { nom: 'Localisation', pct: 92, de: 0, a: 62, point: 18, texte: 'Caudéran, à 4 km. Votre rayon est de 15 km.' },
  { nom: 'Surface', pct: 100, de: 46, a: 100, point: 58, texte: '120 m². Vous cherchez 110 m² au minimum.' },
  { nom: 'Chambres', pct: 100, de: 42, a: 74, point: 66, texte: '4 chambres. Vous en cherchez 3 ou 4.' },
  { nom: 'Délai', pct: 72, de: 0, a: 40, point: 62, texte: 'Vente sous 6 mois. Vous visez 3 mois.' },
]

function PropertyDetailScreen() {
  return (
    <div className="im-content">
      <div className="im-bleed">
        <img src={PHOTO.caude} alt="" />
        <div className="im-bleed-bar">
          <IconButton glass goto="matches" label="Retour"><ChevronLeft size={18} /></IconButton>
          <IconButton glass label="Signaler ou bloquer"><MoreHorizontal size={18} /></IconButton>
        </div>
        <span className="im-pill im-pill-glass im-glass im-bleed-count im-num">1 / 8</span>
      </div>

      <div className="im-sheet">
        <div className="im-pills">
          <Verifie>Vendeur vérifié</Verifie>
          <Pill tone="neutral">Vente sous 6 mois</Pill>
        </div>
        <h1 className="im-h1 im-detail-title">Maison · Caudéran</h1>
        <div className="im-detail-head">
          <p className="im-loc"><MapPin size={13} />Bordeaux, quartier Caudéran</p>
          <b className="im-num">595 000 €</b>
        </div>

        <div className="im-facts">
          <div><strong className="im-num">120 m²</strong><span>Surface</span></div>
          <div><strong className="im-num">5</strong><span>Pièces</span></div>
          <div><strong className="im-num">4</strong><span>Chambres</span></div>
        </div>

        <section className="im-accord">
          <div className="im-accord-head">
            <div>
              <p>Compatibilité avec votre projet</p>
              <strong className="im-num">92<small>&nbsp;%</small></strong>
            </div>
            <Profil values={ACCORD.caude} size="lg" />
          </div>
          {CRITERES.map((c) => (
            <div key={c.nom} className="im-critere">
              <strong>{c.nom}</strong>
              <b className="im-num">{c.pct}&nbsp;%</b>
              <div className="im-range" aria-hidden="true">
                <i style={{ left: `${c.de}%`, width: `${c.a - c.de}%` }} />
                <b style={{ left: `${c.point}%` }} />
              </div>
              <small>{c.texte}</small>
            </div>
          ))}
          <div className="im-legend">
            <span><i />Votre projet</span>
            <span><b />Ce bien</span>
          </div>
        </section>

        <p className="im-body im-desc">
          Échoppe double rénovée, séjour traversant et jardin de 90 m² plein sud.
          Trois chambres à l’étage, une au rez-de-chaussée.
        </p>

        <div className="im-note">
          <EyeOff size={15} />
          <div>
            <strong>Adresse et coordonnées masquées</strong>
            <small>Le vendeur les partage seulement s’il accepte votre demande. Le score aide à décider, il ne garantit pas la vente.</small>
          </div>
        </div>

        <div className="im-bottom">
          <UiButton goto="requests">Demander la mise en relation<ArrowRight size={16} /></UiButton>
        </div>
      </div>
    </div>
  )
}

// Le formulaire montré avec son clavier : le champ actif reste visible
// au-dessus, le bouton aussi.
function BuyerBudgetScreen() {
  return (
    <div className="im-content">
      <TopBar back="onboarding" title="Mon projet d’achat" meta="Étape 1 sur 2" />
      <div className="im-steps"><i className="on" /><i /></div>
      <h1 className="im-h2 im-form-title">Quel budget pour votre achat ?</h1>
      <Field label="Budget maximum" value="620 000" unit="€" active />
      <Field label="Apport" value="140 000" unit="€" />
      <div className="im-field">
        <label>Où en est votre financement ?</label>
        <div className="im-seg">
          <button>En recherche</button>
          <button>En cours</button>
          <button className="on">Avancé</button>
        </div>
      </div>
      <div className="im-bottom">
        <UiButton goto="matches">Continuer<ArrowRight size={16} /></UiButton>
      </div>
      <div className="im-keypad" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n}>{n}</span>)}
        <span className="im-key-ghost" />
        <span>0</span>
        <span className="im-key-ghost"><Delete size={20} /></span>
      </div>
    </div>
  )
}

// Cas prévu au cahier des charges : rien ne correspond encore. L'écran
// le dit, annonce la suite et propose le seul geste utile.
function EmptyMatchesScreen() {
  return (
    <div className="im-content im-with-tab">
      <Hello face={FACE.camille} name="Camille" />
      <div className="im-empty">
        <Profil values={[100, 100, 100, 100, 100]} size="lg" empty />
        <h1 className="im-h1">Aucun bien ne correspond pour l’instant</h1>
        <p className="im-body">
          Votre recherche reste active. Dès qu’un vendeur volontaire correspond à votre projet, vous recevez une notification.
        </p>
        <button className="im-project-chip" onClick={() => goTo('buyer-budget')}>
          <SlidersHorizontal size={13} />Maison · Bordeaux, 5 km · 450 000 €<ChevronRight size={13} />
        </button>
        <UiButton tone="light" goto="buyer-budget">Élargir mon projet</UiButton>
      </div>
      <TabBar role="acheteur" active="biens" />
    </div>
  )
}

/* ─────────────── Écrans · le vendeur ─────────────── */

// L'écran qui porte la valeur côté vendeur : il décide. La première
// demande est ouverte, la suivante résumée, pour un seul point d'entrée.
function RequestsScreen() {
  return (
    <div className="im-content im-with-tab">
      <Hello face={FACE.marc} name="Marc" />
      <h1 className="im-h1">2 demandes à traiter</h1>
      <div className="im-seg" style={{ marginTop: 12 }}>
        <button className="on">À traiter · 2</button>
        <button>Acceptées · 1</button>
        <button>Refusées</button>
      </div>

      <article className="im-request im-request-main">
        <div className="im-request-head">
          <Avatar src={FACE.camille} />
          <div className="im-request-who">
            <strong>Camille et Hugo P.</strong>
            <Verifie />
          </div>
          <Score values={ACCORD.caude} size="lg" />
        </div>
        <dl className="im-kv">
          <div><dt>Budget</dt><dd className="im-num">620 000 €</dd></div>
          <div><dt>Apport</dt><dd className="im-num">140 000 €</dd></div>
          <div><dt>Achat</dt><dd>Sous 3 mois</dd></div>
        </dl>
        <Niveau n={3}>Financement avancé</Niveau>
        <div className="im-actions">
          <UiButton size="inline" goto="messages"><Check size={15} />Accepter</UiButton>
          <UiButton size="inline" tone="light"><X size={15} />Refuser</UiButton>
        </div>
      </article>

      <article className="im-request">
        <div className="im-request-head">
          <Avatar src={FACE.nadia} />
          <div className="im-request-who">
            <strong>Nadia B.</strong>
            <Pill tone="outline">Profil non vérifié</Pill>
          </div>
          <Score values={ACCORD.nadia} />
        </div>
        <div className="im-request-more">
          <Niveau n={2}>Financement en cours</Niveau>
          <button className="im-link">Voir la demande</button>
        </div>
      </article>

      <p className="im-foot"><EyeOff size={14} />Votre adresse et vos coordonnées restent masquées tant que vous n’avez pas accepté.</p>
      <TabBar role="vendeur" active="demandes" />
    </div>
  )
}

function SellerDashboardScreen() {
  return (
    <div className="im-content im-with-tab">
      <Hello face={FACE.marc} name="Marc" />
      <h1 className="im-h1 im-home-title">Votre bien est en ligne</h1>

      <div className="im-property">
        <div className="im-match-photo">
          <img src={PHOTO.caude} alt="" />
          <GlassPill><i className="im-dot" />En ligne</GlassPill>
          <GlassPill><EyeOff size={12} />Mode confidentiel</GlassPill>
        </div>
        <div className="im-property-body">
          <strong className="im-heading">Maison · Caudéran</strong>
          <small className="im-num">120 m² · 5 pièces · 595 000 €</small>
          <div className="im-property-actions">
            <UiButton size="compact" tone="light" goto="property-create">Modifier</UiButton>
            <UiButton size="compact" tone="light">Suspendre</UiButton>
          </div>
        </div>
      </div>

      <div className="im-tiles">
        <div className="im-tile">
          <strong className="im-num">3</strong>
          <span>acheteurs correspondent à votre bien</span>
        </div>
        <div className="im-tile im-tile-accent" role="button" tabIndex={0} onClick={() => goTo('requests')}>
          <strong className="im-num">2</strong>
          <span>demandes attendent votre réponse</span>
        </div>
      </div>

      <Section>Dernière activité</Section>
      <div className="im-panel">
        <div className="im-row">
          <Avatar src={FACE.camille} />
          <div className="im-row-text"><strong>Camille et Hugo P.</strong><small>Demande reçue · il y a 2 h</small></div>
          <ChevronRight size={15} />
        </div>
      </div>

      <TabBar role="vendeur" active="bien" />
    </div>
  )
}

function PropertyCreateScreen() {
  return (
    <div className="im-content">
      <TopBar back="onboarding" title="Mon bien" meta="Étape 3 sur 3" />
      <div className="im-steps"><i className="on" /><i className="on" /><i className="on" /></div>
      <h1 className="im-h2 im-form-title">Prix, délai et confidentialité</h1>
      <Field label="Prix souhaité" value="595 000" unit="€" />
      <div className="im-field">
        <label>Délai de vente</label>
        <div className="im-chips">
          <span className="im-chip">Dès que possible</span>
          <span className="im-chip">Sous 3 mois</span>
          <span className="im-chip im-chip-on"><Check size={12} />Sous 6 mois</span>
        </div>
      </div>

      <Section>Confidentialité</Section>
      <div className="im-panel">
        <div className="im-row">
          <span className="im-ico im-ico-accent"><ShieldCheck size={17} /></span>
          <div className="im-row-text">
            <strong>Adresse et coordonnées masquées</strong>
            <small>Toujours, jusqu’à votre accord.</small>
          </div>
          <Check size={16} />
        </div>
        <div className="im-row">
          <span className="im-ico"><EyeOff size={17} /></span>
          <div className="im-row-text">
            <strong>Mode confidentiel</strong>
            <small>Fiche montrée aux seuls acheteurs dont le projet correspond.</small>
          </div>
          <span className="im-switch im-switch-on" role="switch" aria-checked="true" />
        </div>
      </div>

      <div className="im-bottom">
        <UiButton goto="contract">Voir l’aperçu de ma fiche<ArrowRight size={16} /></UiButton>
        <small>Vous relisez votre fiche avant de la publier.</small>
      </div>
    </div>
  )
}

// Le contrat passe avant la publication : aucun acheteur n'est présenté
// à un vendeur qui ne l'a pas accepté. Le texte vient de l'avocat du
// client, l'écran n'en montre que l'essentiel et n'invente aucun taux.
function ContractScreen() {
  return (
    <div className="im-content">
      <TopBar back="property-create" title="Votre contrat" meta="Avant de publier" />
      <h1 className="im-h2 im-form-title">L’essentiel, en trois points</h1>
      <div className="im-panel">
        <div className="im-row">
          <span className="im-ico im-ico-accent"><Check size={17} /></span>
          <div className="im-row-text">
            <strong>Vous vendez, la commission est due</strong>
            <small>Avec un acheteur présenté par ImmoMatch, même si la vente se conclut ailleurs.</small>
          </div>
        </div>
        <div className="im-row">
          <span className="im-ico"><X size={17} /></span>
          <div className="im-row-text">
            <strong>Pas de vente, rien à payer</strong>
            <small>Aucune commission tant que la vente n’est pas signée.</small>
          </div>
        </div>
        <div className="im-row">
          <span className="im-ico"><ShieldCheck size={17} /></span>
          <div className="im-row-text">
            <strong>Vous gardez la main</strong>
            <small>Vos coordonnées restent masquées jusqu’à votre accord.</small>
          </div>
        </div>
      </div>

      <Section>Le contrat</Section>
      <div className="im-panel">
        <div className="im-row">
          <span className="im-ico"><FileText size={17} /></span>
          <div className="im-row-text"><strong>Contrat complet</strong><small>Avec le montant de la commission</small></div>
          <button className="im-link">Lire</button>
        </div>
      </div>

      <div className="im-bottom">
        <div className="im-agree" role="checkbox" aria-checked="true" tabIndex={0}>
          <span><Check size={13} /></span>J’ai lu le contrat et je l’accepte
        </div>
        <UiButton goto="seller-dashboard">Accepter et publier</UiButton>
        <small>Votre accord est daté et conservé dans votre compte.</small>
      </div>
    </div>
  )
}

/* ─────────────── Écrans · après l'accord ─────────────── */

function MessagesScreen() {
  return (
    <div className="im-content">
      <TopBar back="requests" action={<IconButton label="Signaler ou bloquer"><MoreHorizontal size={18} /></IconButton>}>
        <div className="im-chat-who">
          <Avatar src={FACE.camille} size="sm" />
          <div><strong>Camille P.</strong><span>Maison · Caudéran</span></div>
        </div>
      </TopBar>

      <div className="im-chat-banner im-chat-sale">
        <span>Mise en relation acceptée le 8 janvier</span>
        <UiButton size="compact" goto="sale-pick">Vente en cours</UiButton>
      </div>

      <div className="im-thread">
        <span className="im-day">Vendredi 8 janvier</span>
        <div className="im-bubble im-bubble-me">
          <p>Bonjour, merci pour votre demande. Votre projet correspond bien à ce que je cherche pour la maison.</p>
          <small className="im-num">Vous · 14:02</small>
        </div>
        <div className="im-bubble">
          <p>Bonjour Marc, merci d’avoir accepté. Nous aimerions visiter un samedi matin, si c’est possible.</p>
          <small className="im-num">Camille · 14:10</small>
        </div>
        <div className="im-bubble im-bubble-me">
          <p>Avec plaisir. Proposez-moi un horaire.</p>
          <small className="im-num">Vous · 14:16</small>
        </div>
        <div className="im-visit">
          <div className="im-visit-head">
            <span className="im-ico im-ico-accent"><CalendarDays size={17} /></span>
            <div className="im-row-text">
              <strong>Visite proposée par Camille</strong>
              <small className="im-num">Samedi 16 janvier · 10 h 30</small>
            </div>
          </div>
          <div className="im-actions">
            <UiButton size="inline"><Check size={15} />Confirmer</UiButton>
            <UiButton size="inline" tone="light">Autre créneau</UiButton>
          </div>
        </div>
      </div>

      <div className="im-composer">
        <IconButton label="Proposer une visite"><CalendarPlus size={17} /></IconButton>
        <span>Écrire un message</span>
        <IconButton solid label="Envoyer"><Send size={16} /></IconButton>
      </div>
    </div>
  )
}

// Le vendeur dit avec qui la vente avance. La liste ne contient que les
// personnes à qui il a déjà parlé : celles qu'il a acceptées.
function SalePickScreen() {
  return (
    <div className="im-content">
      <TopBar back="messages" title="Vente en cours" meta="Maison · Caudéran" />
      <h1 className="im-h2 im-form-title">Avec qui la vente avance-t-elle ?</h1>
      <div className="im-panel" role="radiogroup" aria-label="Personnes avec qui vous avez parlé">
        <div className="im-row" role="radio" aria-checked="true" tabIndex={0}>
          <Avatar src={FACE.camille} />
          <div className="im-row-text"><strong>Camille et Hugo P.</strong><small>Visite faite le 16 janvier</small></div>
          <span className="im-radio im-radio-on"><Check size={13} /></span>
        </div>
        <div className="im-row" role="radio" aria-checked="false" tabIndex={0}>
          <Avatar src={FACE.sarah} />
          <div className="im-row-text"><strong>Sarah L.</strong><small>Dernier message le 6 janvier</small></div>
          <span className="im-radio" />
        </div>
      </div>
      <p className="im-foot"><MessageCircle size={14} />Seules les personnes avec qui vous avez déjà parlé apparaissent ici.</p>

      <Section>Ensuite</Section>
      <div className="im-panel">
        <div className="im-row">
          <span className="im-ico im-ico-accent"><Check size={17} /></span>
          <div className="im-row-text"><strong>ImmoMatch suit cette vente</strong><small>L’accord et le compromis lui sont signalés.</small></div>
        </div>
        <div className="im-row">
          <span className="im-ico"><MessageCircle size={17} /></span>
          <div className="im-row-text"><strong>Rien ne se ferme</strong><small>Vos autres conversations restent ouvertes.</small></div>
        </div>
      </div>

      <div className="im-bottom">
        <UiButton goto="transaction">Confirmer</UiButton>
        <small>Vous pouvez changer de personne à tout moment.</small>
      </div>
    </div>
  )
}

// Les 9 étapes du cahier des charges, mot pour mot.
const ETAPES = [
  { nom: 'Mise en relation', quand: '8 janv. · 14:02', etat: 'done' },
  { nom: 'Contact', quand: '8 janv. · 14:10', etat: 'done' },
  { nom: 'Visite', quand: '16 janv. · 10:30', etat: 'done' },
  { nom: 'Négociation', quand: '19 janv. · 09:12', etat: 'done' },
  { nom: 'Offre', quand: 'En cours depuis le 21 janvier', etat: 'now' },
  { nom: 'Accord', quand: 'À venir' },
  { nom: 'Compromis ou promesse', quand: 'À venir' },
  { nom: 'Acte authentique', quand: 'À venir' },
  { nom: 'Transaction finalisée', quand: 'À venir' },
]

function TransactionScreen() {
  return (
    <div className="im-content">
      <TopBar back="messages" title="Suivi de la vente" meta="Maison · Caudéran · étape 5 sur 9" />

      <div className="im-deal">
        <span className="im-avatar-pair"><Avatar src={FACE.marc} /><Avatar src={FACE.camille} /></span>
        <div className="im-row-text"><strong>Marc D. et Camille P.</strong><small>Suivi visible par vous deux</small></div>
      </div>

      <div className="im-timeline">
        {ETAPES.map((e) => (
          <div key={e.nom} className={`im-tl${e.etat ? ` im-tl-${e.etat}` : ''}`}>
            <span>{e.etat === 'done' && <Check size={10} strokeWidth={3} />}</span>
            <strong>{e.nom}</strong>
            <small className="im-num">{e.quand}</small>
            {e.etat === 'now' && <UiButton size="inline"><Check size={15} />Valider cette étape</UiButton>}
          </div>
        ))}
      </div>

      <Section action={<button className="im-link">Tout l’historique</button>}>Journal</Section>
      <div className="im-panel">
        <div className="im-row im-row-plain">
          <div className="im-row-text"><strong>Étape Offre ouverte</strong><small>par Camille P.</small></div>
          <span className="im-journal-time im-num">21 janv.<br />18:40</span>
        </div>
        <div className="im-row im-row-plain">
          <div className="im-row-text"><strong>Négociation ouverte</strong><small>par Marc D.</small></div>
          <span className="im-journal-time im-num">19 janv.<br />09:12</span>
        </div>
        <div className="im-row im-row-plain">
          <div className="im-row-text"><strong>Visite confirmée</strong><small>par Marc D. et Camille P.</small></div>
          <span className="im-journal-time im-num">16 janv.<br />10:30</span>
        </div>
      </div>

      <p className="im-foot"><ShieldCheck size={14} />Chaque événement est enregistré avec la date, l’heure, vos deux identités et ce bien.</p>
      <div className="im-settings-out">
        <UiButton tone="quiet" size="inline">Signaler que la vente s’arrête</UiButton>
      </div>
    </div>
  )
}

/* ─────────────── Écrans · l'entrée, le compte, la gestion ─────────────── */

// Troisième temps de l'ouverture : chaque profil a sa porte. Pas de
// logo ici, il fait partie de la charte graphique vendue au devis.
function OnboardingScreen() {
  return (
    <div className="im-content im-opening">
      <div className="im-bleed"><img src={PHOTO.ouverture} alt="" /></div>
      <div className="im-sheet">
        <p className="im-overline">ImmoMatch</p>
        <h1 className="im-h1" style={{ marginTop: 12 }}>Vendez quand vous le décidez. Sans démarchage.</h1>
        <p className="im-body">
          Vous déclarez votre bien. Seuls des acheteurs qualifiés vous sont présentés, et rien ne se passe sans votre accord.
        </p>
        <div className="im-pager" aria-hidden="true"><i /><i /><i className="on" /></div>
        <div className="im-bottom">
          <UiButton goto="property-create">Je souhaite vendre</UiButton>
          <UiButton tone="light" goto="buyer-budget">Je souhaite acheter</UiButton>
          <span className="im-signin">Déjà inscrit ? <b>Se connecter</b></span>
        </div>
      </div>
    </div>
  )
}

// L'écran que les boutiques d'applications attendent, même quand le
// cahier des charges le résume en une ligne : liens légaux cliquables,
// suppression du compte depuis l'application, version en bas.
function SettingsScreen() {
  return (
    <div className="im-content">
      <TopBar back="seller-dashboard" title="Paramètres" />
      <div className="im-me">
        <Avatar src={FACE.marc} size="lg" />
        <div className="im-me-text">
          <strong className="im-heading">Marc Delmas</strong>
          <Verifie>Vendeur vérifié</Verifie>
        </div>
      </div>

      <Section>Compte</Section>
      <div className="im-panel">
        <SettingRow title="Profil et calendrier de vente" />
        <SettingRow title="E-mail" value="marc.delmas@exemple.fr" />
        <SettingRow title="Mot de passe" />
      </div>

      <Section>Ma vente</Section>
      <div className="im-panel">
        <SettingRow title="Vente en cours" value="Camille et Hugo P." goto="sale-pick" />
      </div>

      <Section>Autorisations</Section>
      <div className="im-panel">
        <SettingRow
          title="Notifications"
          hint="Demandes, réponses, messages et nouveaux profils."
          control={<span className="im-switch im-switch-on" role="switch" aria-checked="true" />}
        />
      </div>

      <Section>Confidentialité</Section>
      <div className="im-panel">
        <SettingRow
          title="Mode confidentiel"
          hint="Fiche montrée aux seuls acheteurs dont le projet correspond."
          control={<span className="im-switch im-switch-on" role="switch" aria-checked="true" />}
        />
        <SettingRow title="Comptes bloqués" value="Aucun" />
      </div>

      <Section>Informations légales</Section>
      <div className="im-panel">
        <SettingRow title="Mon contrat" value="Accepté" />
        <SettingRow title="Conditions d’utilisation" />
        <SettingRow title="Politique de confidentialité" />
        <SettingRow title="Mentions légales" />
        <SettingRow title="Aide et contact" />
      </div>

      <div className="im-settings-out">
        <UiButton tone="light">Se déconnecter</UiButton>
        <UiButton tone="danger">Supprimer mon compte</UiButton>
        <p className="im-delete">
          Supprime votre compte, votre fiche et vos conversations. Le journal des mises en relation acceptées est conservé.
        </p>
      </div>
      <p className="im-version im-num">ImmoMatch · version 1.0.0</p>
    </div>
  )
}

// L'administration vit dans l'application : une section que seuls les
// comptes administrateurs voient. Noir et blanc, le même style dans
// tous les projets, avec une phrase claire avant chaque geste.
function AdminPart({ title, say, children }) {
  return (
    <>
      <div className="im-section"><strong>{title}<CircleHelp size={14} /></strong></div>
      {say && <p className="im-admin-say">{say}</p>}
      {children}
    </>
  )
}

function AdminAction({ children, solid = false }) {
  return <span className={`im-pill im-pill-action ${solid ? 'im-pill-solid' : 'im-pill-outline'}`}>{children}</span>
}

function AdminScreen() {
  return (
    <div className="im-content im-admin">
      <TopBar back="settings" title="Administration" meta="Réservé aux administrateurs" />

      <AdminPart title="Activité">
        <div className="im-stats">
          <div><strong className="im-num">317</strong><span>inscrits</span></div>
          <div><strong className="im-num">84</strong><span>biens publiés</span></div>
          <div><strong className="im-num">412</strong><span>correspondances</span></div>
          <div><strong className="im-num">27</strong><span>mises en relation</span></div>
        </div>
      </AdminPart>

      <AdminPart title="Profils à vérifier" say="Vérifier affiche « Profil vérifié » sur le compte. Refuser le laisse non vérifié.">
        <div className="im-panel">
          <div className="im-row im-row-stack">
            <Avatar src={FACE.nadia} />
            <div className="im-row-text"><strong>Nadia Belkacem</strong><small>Acheteuse · financement en cours</small></div>
            <span className="im-row-actions"><AdminAction solid>Vérifier</AdminAction><AdminAction>Refuser</AdminAction></span>
          </div>
          <div className="im-row im-row-stack">
            <Avatar src={FACE.julien} />
            <div className="im-row-text"><strong>Julien Morel</strong><small>Vendeur · vente sous 3 mois</small></div>
            <span className="im-row-actions"><AdminAction solid>Vérifier</AdminAction><AdminAction>Refuser</AdminAction></span>
          </div>
        </div>
      </AdminPart>

      <AdminPart title="Signalements" say="Traiter ouvre la fiche signalée : vous pouvez la suspendre, la retirer ou bloquer le compte.">
        <div className="im-panel">
          <div className="im-row">
            <span className="im-ico"><Flag size={17} /></span>
            <div className="im-row-text"><strong>Fiche signalée</strong><small>Studio · Talence · hier</small></div>
            <AdminAction solid>Traiter</AdminAction>
          </div>
        </div>
      </AdminPart>

      <AdminPart title="Ventes en cours" say="L’étape de chaque vente. Une notification vous prévient à l’accord et au compromis.">
        <div className="im-panel">
          <SettingRow title="Maison · Mérignac" hint="Paul R. et Inès L. · 22 janv." control={<Pill tone="solid">Compromis</Pill>} />
          <SettingRow title="Maison · Caudéran" hint="Marc D. et Camille P. · 21 janv." control={<Pill tone="neutral">Offre</Pill>} />
          <SettingRow title="Maison · Le Bouscat" hint="À l’arrêt depuis 45 jours" control={<Pill tone="outline">Visite</Pill>} />
        </div>
      </AdminPart>

      <AdminPart title="Administrateurs" say="Un administrateur voit cette section et peut tout y faire.">
        <div className="im-panel">
          <SettingRow title="Israël R." hint="Vous" control={<Pill tone="neutral">Administrateur</Pill>} />
        </div>
        <div className="im-settings-out" style={{ marginTop: 8 }}>
          <UiButton tone="light">Ajouter un administrateur</UiButton>
        </div>
      </AdminPart>
    </div>
  )
}

/* ─────────────── La page ─────────────── */

// Les écrans dans l'ordre où on utilise l'application (demande de Noé,
// 29/12/2026) : l'ouverture, le vendeur, l'acheteur, l'après-accord, la gestion.
const FLOWS = [
  {
    n: '01',
    title: 'Le vendeur',
    note: 'Il décrit son bien, accepte le contrat et publie. Il reste invisible : chaque demande attend son accord.',
    mockups: [
      { id: 'onboarding', title: 'Ouverture de l’application', subtitle: 'Deux portes : vendre ou acheter', screen: <OnboardingScreen />, lightBar: true, notes: ['Cliquable : les deux parcours'] },
      { id: 'property-create', title: 'Création de la fiche du bien', subtitle: 'Prix, délai et confidentialité', screen: <PropertyCreateScreen />, notes: ['Un seul bien par compte'] },
      { id: 'contract', title: 'Contrat du vendeur', subtitle: 'Accepté avant de publier', screen: <ContractScreen />, notes: ['Texte à fournir par l’avocat'] },
      { id: 'seller-dashboard', title: 'Tableau de bord vendeur', subtitle: 'Son bien, ses correspondances, ses demandes', screen: <SellerDashboardScreen />, notes: ['Cliquable : les demandes'] },
      { id: 'requests', title: 'Demandes reçues', subtitle: 'Le vendeur accepte ou refuse', screen: <RequestsScreen />, notes: ['Cliquable : Accepter'] },
    ],
  },
  {
    n: '02',
    title: 'L’acheteur',
    note: 'Il décrit son projet une fois. Les biens des vendeurs volontaires viennent à lui, classés par compatibilité.',
    mockups: [
      { id: 'buyer-budget', title: 'Projet d’achat', subtitle: 'Le budget, clavier ouvert', screen: <BuyerBudgetScreen />, notes: ['Cliquable : Continuer'] },
      { id: 'empty', title: 'Aucune correspondance', subtitle: 'Quand rien ne correspond encore', screen: <EmptyMatchesScreen />, notes: ['L’acheteur est prévenu au premier bien'] },
      { id: 'matches', title: 'Mes correspondances', subtitle: 'Les biens classés par compatibilité', screen: <MatchesScreen />, notes: ['Cliquable : la première fiche'] },
      { id: 'property-detail', title: 'Fiche du bien', subtitle: 'Le score expliqué, l’adresse masquée', screen: <PropertyDetailScreen />, lightBar: true, scroll: true, notes: ['Cliquable : demander la mise en relation'] },
    ],
  },
  {
    n: '03',
    title: 'Après l’accord',
    note: 'La conversation s’ouvre, le vendeur dit avec qui la vente avance et chaque étape est datée.',
    mockups: [
      { id: 'messages', title: 'Messagerie', subtitle: 'La conversation et la visite', screen: <MessagesScreen />, notes: ['Cliquable : Vente en cours'] },
      { id: 'sale-pick', title: 'Vente en cours', subtitle: 'Le vendeur choisit avec qui', screen: <SalePickScreen />, notes: ['Aussi dans les paramètres'] },
      { id: 'transaction', title: 'Suivi de transaction', subtitle: 'Les 9 étapes, datées', screen: <TransactionScreen />, scroll: true, notes: ['Visible par les deux parties'] },
    ],
  },
  {
    n: '04',
    title: 'Le compte et la gestion',
    note: 'Les réglages que demandent Apple et Google, et la section réservée à l’administrateur.',
    mockups: [
      { id: 'settings', title: 'Paramètres', subtitle: 'Compte, autorisations, informations légales', screen: <SettingsScreen />, scroll: true },
      { id: 'admin', title: 'Espace d’administration', subtitle: 'Dans l’application, pour le compte administrateur', screen: <AdminScreen />, scroll: true },
    ],
  },
]

function MockupCard({ mockup }) {
  return (
    <article id={`mk-${mockup.id}`} className="im-mockup-card">
      <div className="im-card-head">
        <h3>{mockup.title}</h3>
        <p>{mockup.subtitle}</p>
        {(mockup.scroll || mockup.notes) && (
          <div className="im-annotations">
            {mockup.scroll && <span className="im-scroll-chip"><ChevronDown size={12} />Écran défilable</span>}
            {(mockup.notes || []).map((n) => <span key={n}>{n}</span>)}
          </div>
        )}
      </div>
      <div className="im-export-wrap"><PhoneFrame lightBar={mockup.lightBar}>{mockup.screen}</PhoneFrame></div>
    </article>
  )
}

export default function ImmoMatchMockupsPage() {
  return (
    <main className="immomatch-mockups-page">
      <section className="im-landing-hero">
        <p className="im-eyebrow">Proposition d’accompagnement</p>
        <h1>Maquettes visuelles</h1>
        <p className="im-reference">ImmoMatch (nom provisoire){DEVIS ? ` · ${DEVIS}` : ''}</p>
        <p className="im-disclaimer">
          Aperçu rapide pour visualiser l’idée : toutes les pages ne sont pas illustrées
          et le design n’est pas définitif (couleurs, logo, typo). Non contractuel.
        </p>
        <span className="im-proto-note"><Sparkles size={14} />Maquette interactive, touchez les boutons</span>
      </section>

      {FLOWS.map((flow) => (
        <section key={flow.n} className="im-flow">
          <div className="im-flow-head">
            <span>{flow.n}</span>
            <h2>{flow.title}</h2>
            <p>{flow.note}</p>
          </div>
          <div className="im-gallery">
            {flow.mockups.map((mockup) => <MockupCard key={mockup.id} mockup={mockup} />)}
          </div>
        </section>
      ))}

      <p className="im-credits">
        Photos des maisons : PA, Wikimedia Commons, licence{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>{' '}
        (<a href="https://commons.wikimedia.org/wiki/File:SMJ-%C3%89choppe_lagerstroemia.jpg" target="_blank" rel="noreferrer">échoppe au lagerstroemia</a>,{' '}
        <a href="https://commons.wikimedia.org/wiki/File:SMJ-%C3%89choppe_r%C3%A9hauss%C3%A9e.jpg" target="_blank" rel="noreferrer">échoppe rehaussée</a>,{' '}
        <a href="https://commons.wikimedia.org/wiki/File:SMJ-%C3%89choppe_soulign%C3%A9e.jpg" target="_blank" rel="noreferrer">échoppe soulignée</a>),
        recadrées. Elles illustrent la maquette et ne sont pas à vendre.
      </p>
    </main>
  )
}
