// RESSOURCE LINKEDIN : « L'application que je ferais pour un coach sportif » (/linkedin/application-coach-sportif),
// créée le 20/12/2026.
//
// C'est le premier « lead magnet » de Noé sur LinkedIn : la personne commente « maquette » sous son post, Noé lui
// envoie CE LIEN en message privé. Décision de Noé (20/12, 18 h 23) : une page par ressource, sous /linkedin/{nom},
// avec de la vraie valeur (« faut pas prendre les gens pour des cons », pas un truc trop logique), et l'appel à la fin.
//
// Ce que la page donne : la maquette complète, côté client sur téléphone et côté coach sur ordinateur ; sous chaque
// écran, pourquoi il fait revenir ou payer (l'expertise de Noé, pas une description) ; un calculateur ; trois erreurs ;
// puis la prise de rendez-vous (le même formulaire que l'accueil ; Cal.com si DEMANDE_EN_LIGNE est à faux).
//
// Règles suivies : documentation/context/vocabulaire-mobile-web.md (« téléphone » et « ordinateur » pour le prospect,
// la notification est dite côté téléphone, aucun mot interdit) ; tutoiement ; aucun chiffre présenté comme un fait :
// les écrans et les chiffres sont des exemples, le calcul n'est pas une promesse (règle de son appel).
//
// NOINDEX : page envoyée à la main, pas une page d'acquisition (comme /projets et les maquettes). La liste des pages
// /linkedin/ est lue dans src/App.jsx par scripts/generate-routes.js, qui leur pose « noindex, nofollow » et leur
// aperçu de partage (LINKEDIN_PARTAGE). Le titre ci-dessous doit rester le même que celui de ce tableau.
import { lazy, Suspense, useEffect, useState } from 'react'
import {
  BellRing, CalendarDays, Check, ChevronRight, Dumbbell, Euro, Flame, LayoutDashboard, MessageCircle,
  Snowflake, TrendingUp, Users,
} from 'lucide-react'
import { appliquerMeta, retirerPrerender } from './seo.js'
import { EnteteSeo } from './PagesSeo.jsx'
import ReserverAppel from './ReserverAppel.jsx'
import { DEMANDE_EN_LIGNE, formulaireAffiche } from './demandeAppel.js'
import './ressource-linkedin.css'

const CHEMIN = '/linkedin/application-coach-sportif'
const DemandeAppel = lazy(() => import('./DemandeAppel.jsx'))
const AVEC_FORMULAIRE = formulaireAffiche({
  enLigne: DEMANDE_EN_LIGNE, urlDemande: import.meta.env.VITE_DEMANDE_APPEL_URL, apercuLocal: import.meta.env.DEV && DEMANDE_EN_LIGNE,
})

function Telephone({ children, sombre = false }) {
  return (
    <div className={`lr-tel${sombre ? ' lr-tel-sombre' : ''}`}>
      <div className="lr-encoche" />
      <div className="lr-barre"><span>9:41</span><span className="lr-batt" /></div>
      <div className="lr-ecran">{children}</div>
    </div>
  )
}

function Pourquoi({ numero, titre, children }) {
  return (
    <div className="lr-texte">
      <p className="lr-num">{numero}</p>
      <h3>{titre}</h3>
      <p className="lr-pq">Pourquoi ça marche</p>
      {children}
    </div>
  )
}

function EcranSeance() {
  const [faits, setFaits] = useState([true, true, false, false])
  const exos = [['Pompes', '3 × 12'], ['Tractions', '3 × 8'], ['Gainage', '3 × 45 s'], ['Fentes', '3 × 10']]
  const total = faits.filter(Boolean).length
  return (
    <Telephone>
      <p className="lr-petit">Bonjour Léa 👋</p>
      <p className="lr-grand">Ta séance du jour</p>
      <div className="lr-carte-orange">
        <p className="lr-k">Mercredi · semaine 3</p>
        <p className="lr-v">Haut du corps</p>
        <p className="lr-m">35 minutes · {total}/4 exercices</p>
      </div>
      <ul className="lr-liste">
        {exos.map(([nom, rep], i) => (
          <li key={nom}>
            <button type="button" className={faits[i] ? 'lr-ck lr-ck-on' : 'lr-ck'} aria-label={`Cocher ${nom}`}
              onClick={() => setFaits(faits.map((f, j) => (j === i ? !f : f)))}>
              {faits[i] && <Check size={13} strokeWidth={3} />}
            </button>
            <span>{nom}</span><em>{rep}</em>
          </li>
        ))}
      </ul>
      <div className="lr-bouton">Continuer la séance</div>
    </Telephone>
  )
}

function EcranSerie() {
  return (
    <Telephone>
      <p className="lr-petit">Ta régularité</p>
      <div className="lr-serie">
        <Flame size={40} strokeWidth={2.2} />
        <strong>12</strong>
        <span>séances d'affilée</span>
      </div>
      <div className="lr-jours">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((j, i) => (
          <div key={i} className={i < 3 ? 'lr-j lr-j-on' : i === 3 ? 'lr-j lr-j-auj' : 'lr-j'}>
            <span>{i < 3 ? <Check size={13} strokeWidth={3} /> : i === 3 ? '?' : ''}</span>{j}
          </div>
        ))}
      </div>
      <div className="lr-joker">
        <Snowflake size={20} />
        <div><b>1 joker ce mois-ci</b><p>Une séance ratée ne casse pas ta série.</p></div>
      </div>
    </Telephone>
  )
}

function EcranReservation() {
  const [choix, setChoix] = useState('18 h')
  const creneaux = [['9 h', ''], ['10 h 30', 'plein'], ['12 h 15', ''], ['17 h', 'plein'], ['18 h', '2 places'], ['19 h 15', '']]
  return (
    <Telephone>
      <p className="lr-petit">Avec ton coach</p>
      <p className="lr-grand">Réserver une séance</p>
      <div className="lr-dates">
        {[['Mar', '22'], ['Mer', '23'], ['Jeu', '24'], ['Ven', '25']].map(([j, n]) => (
          <div key={n} className={n === '23' ? 'lr-date lr-date-on' : 'lr-date'}>{j}<b>{n}</b></div>
        ))}
      </div>
      <div className="lr-creneaux">
        {creneaux.map(([h, etat]) => (
          <button key={h} type="button" disabled={etat === 'plein'}
            className={etat === 'plein' ? 'lr-cr lr-cr-plein' : choix === h ? 'lr-cr lr-cr-on' : 'lr-cr'}
            onClick={() => setChoix(h)}>
            {h}{etat === '2 places' && <small>Plus que 2 places</small>}
          </button>
        ))}
      </div>
      <p className="lr-note">Annulation gratuite jusqu'à 24 h avant</p>
      <div className="lr-bouton">Confirmer · mer. {choix}</div>
    </Telephone>
  )
}

function EcranProgres() {
  const points = [40, 42, 42, 45, 47, 48, 50, 52, 55, 56, 59, 62]
  const max = 66, min = 36
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${8 + i * 21} ${110 - ((p - min) / (max - min)) * 100}`).join(' ')
  return (
    <Telephone>
      <p className="lr-petit">Tes progrès</p>
      <p className="lr-grand">Depuis ton arrivée</p>
      <div className="lr-graph">
        <p className="lr-k">Squat · charge</p>
        <p className="lr-v">40 kg <ChevronRight size={16} /> 62 kg</p>
        <svg viewBox="0 0 250 120" aria-hidden="true">
          <path d={`${d} L 239 118 L 8 118 Z`} className="lr-aire" />
          <path d={d} className="lr-ligne" />
        </svg>
        <p className="lr-m">12 semaines</p>
      </div>
      <div className="lr-duo">
        <div><b>−4 cm</b><span>tour de taille</span></div>
        <div><b>34</b><span>séances faites</span></div>
      </div>
    </Telephone>
  )
}

function EcranAbonnement() {
  const [annee, setAnnee] = useState(false)
  return (
    <Telephone>
      <div className="lr-bravo">🎉 <b>Première séance terminée, bravo Léa.</b></div>
      <p className="lr-grand">Continue avec ton suivi</p>
      <div className="lr-bascule">
        <button type="button" className={!annee ? 'on' : ''} onClick={() => setAnnee(false)}>Au mois</button>
        <button type="button" className={annee ? 'on' : ''} onClick={() => setAnnee(true)}>À l'année</button>
      </div>
      <div className="lr-offre">
        <p className="lr-prix">{annee ? '150 €' : '15 €'}<span>{annee ? ' par an' : ' par mois'}</span></p>
        {annee && <p className="lr-cadeau">2 mois offerts</p>}
        <p className="lr-li"><Check size={14} strokeWidth={3} />Un programme chaque semaine</p>
        <p className="lr-li"><Check size={14} strokeWidth={3} />La réservation en ligne</p>
        <p className="lr-li"><Check size={14} strokeWidth={3} />Le suivi de tes progrès</p>
      </div>
      <div className="lr-bouton lr-bouton-orange">Essayer 7 jours gratuits</div>
      <p className="lr-note">Sans engagement</p>
    </Telephone>
  )
}

function EcranNotification() {
  return (
    <Telephone sombre>
      <div className="lr-verrou">
        <p className="lr-date-v">mercredi 23 décembre</p>
        <p className="lr-heure">19:30</p>
        <div className="lr-notif">
          <div className="lr-notif-ico"><Dumbbell size={16} /></div>
          <div><p className="lr-notif-app">TON APPLICATION · maintenant</p>
            <p><b>Léa, ta série de 12 s'arrête ce soir.</b> 20 minutes suffisent, ta séance t'attend.</p></div>
        </div>
        <div className="lr-notif lr-notif-2">
          <div className="lr-notif-ico"><CalendarDays size={16} /></div>
          <div><p className="lr-notif-app">TON APPLICATION · 9:00</p>
            <p>Demain 18 h avec ton coach, c'est confirmé.</p></div>
        </div>
      </div>
    </Telephone>
  )
}

function TableauDeBord() {
  return (
    <div className="lr-ordi">
      <div className="lr-ordi-ecran">
        <aside>
          <p className="lr-marque"><Dumbbell size={16} /> Ton application</p>
          <p className="on"><LayoutDashboard size={15} />Tableau de bord</p>
          <p><Users size={15} />Clients</p>
          <p><Dumbbell size={15} />Programmes</p>
          <p><CalendarDays size={15} />Planning</p>
          <p><Euro size={15} />Revenus</p>
        </aside>
        <div className="lr-ordi-main">
          <p className="lr-ordi-titre">Bonjour Antoine</p>
          <div className="lr-kpis">
            <div><span>Revenus ce mois</span><b>1 500 €</b><em>+120 € sur novembre</em></div>
            <div><span>Abonnés</span><b>100</b><em>+6 ce mois</em></div>
            <div><span>Séances cette semaine</span><b>64</b><em>sur 72 créneaux</em></div>
          </div>
          <div className="lr-ordi-bas">
            <div className="lr-relance">
              <p className="lr-bloc-t">À relancer cette semaine</p>
              {[['Julien M.', '12 jours'], ['Sarah K.', '10 jours'], ['Marc D.', '10 jours'], ['Inès B.', '9 jours']].map(([n, j]) => (
                <div key={n} className="lr-rl"><span className="lr-av">{n[0]}</span><span>{n}<small>Pas venu depuis {j}</small></span><button type="button">Écrire</button></div>
              ))}
            </div>
            <div className="lr-progs">
              <p className="lr-bloc-t">Programmes</p>
              <div className="lr-pg"><b>Débutant · 8 semaines</b><span>Envoyé à 38 clients</span></div>
              <div className="lr-pg"><b>Remise en forme</b><span>Envoyé à 41 clients</span></div>
              <div className="lr-pg"><b>Prise de masse</b><span>Envoyé à 21 clients</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="lr-ordi-pied" />
    </div>
  )
}

function Calculateur() {
  const [clients, setClients] = useState(200)
  const [part, setPart] = useState(50)
  const [prix, setPrix] = useState(15)
  const mois = Math.round(clients * (part / 100) * prix)
  const f = (n) => n.toLocaleString('fr-FR')
  return (
    <div className="lr-calc">
      <div className="lr-reglages">
        <label>Tes clients aujourd'hui<b>{f(clients)}</b>
          <input type="range" min="10" max="1000" step="10" value={clients} onChange={(e) => setClients(+e.target.value)} /></label>
        <label>La part qui prendrait l'abonnement<b>{part} %</b>
          <input type="range" min="5" max="100" step="5" value={part} onChange={(e) => setPart(+e.target.value)} /></label>
        <label>Le prix par mois<b>{prix} €</b>
          <input type="range" min="5" max="80" step="1" value={prix} onChange={(e) => setPrix(+e.target.value)} /></label>
      </div>
      <div className="lr-resultat">
        <p>Chaque mois</p>
        <strong>{f(mois)} €</strong>
        <p>Sur un an : <b>{f(mois * 12)} €</b></p>
        <small>Un exemple pour te faire une idée, pas une promesse. Hors commission et taxes. Avec tes vrais chiffres, on le refait ensemble pendant l'appel.</small>
      </div>
    </div>
  )
}

export default function RessourceCoachSportif({ onAccueil }) {
  // Le bouton du haut (« J'ai une idée ») descend au calendrier de CETTE page, au lieu de repartir sur l'accueil.
  const versRdv = () => document.getElementById('rdv')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: CHEMIN,
      title: "L'application que je ferais pour un coach sportif | Noé Calmes",
      description: "La maquette complète, côté client et côté coach, avec ce qui fait revenir et payer à chaque écran.",
    })
  }, [])

  return (
    <div className="min-h-screen bg-surface">
      <EnteteSeo onAccueil={onAccueil} onBookCall={versRdv} />
      <main className="lr">
        <section className="lr-hero">
          <p className="lr-mot">Maquette complète · offerte</p>
          <h1>L'application que je ferais pour un <span>coach sportif</span></h1>
          <p>Côté client sur son téléphone, côté coach sur son ordinateur. Et pour chaque écran, ce qui fait revenir tes clients, et ce qui les fait payer chaque mois.</p>
          <p className="lr-avert">Les écrans et les chiffres sont des exemples, pour un coach qui suit une centaine de clients. Chaque application se construit pour une activité précise.</p>
        </section>

        <section className="lr-partie">
          <p className="lr-mot">Côté client, sur son téléphone</p>
          <h2>Six écrans. Chacun a un rôle.</h2>

          <div className="lr-rang">
            <EcranSeance />
            <Pourquoi numero="1" titre="La séance du jour, dès l'ouverture">
              <p>L'application s'ouvre sur ce qu'il y a à faire aujourd'hui, pas sur un menu. Chaque choix en plus, c'est une raison de refermer.</p>
              <p>Le client n'a plus à te demander « je fais quoi ce soir ? » : tu n'envoies plus de PDF, et il coche au fur et à mesure. Essaie, les cases se cochent.</p>
            </Pourquoi>
          </div>

          <div className="lr-rang lr-inverse">
            <EcranSerie />
            <Pourquoi numero="2" titre="La série, avec un joker">
              <p>Un chiffre qui monte, c'est à lui, il l'a gagné : il n'a pas envie de le perdre. C'est ce qui le fait revenir les soirs où il n'a pas envie.</p>
              <p>Mais une série a un piège : le jour où elle retombe à zéro, beaucoup arrêtent tout. D'où le joker : une séance ratée par mois ne casse pas la série. On garde l'envie, sans punir.</p>
            </Pourquoi>
          </div>

          <div className="lr-rang">
            <EcranReservation />
            <Pourquoi numero="3" titre="La réservation, sans un message">
              <p>Il choisit son créneau seul, à 23 h s'il veut. Toi, tu ne reçois plus de message.</p>
              <p>Les créneaux pleins restent visibles, barrés : ça montre que ton planning se remplit, et ça pousse à réserver tôt. L'annulation se fait dans l'application jusqu'à 24 h avant, et le créneau se libère pour quelqu'un d'autre.</p>
            </Pourquoi>
          </div>

          <div className="lr-rang lr-inverse">
            <EcranProgres />
            <Pourquoi numero="4" titre="Les progrès, la preuve que ça marche">
              <p>Un client qui ne voit pas ses progrès pense qu'il n'en fait pas. Et un jour, il arrête.</p>
              <p>Cet écran lui montre, chiffres à l'appui, ce qu'il a gagné depuis son arrivée. C'est lui qui justifie l'abonnement, chaque mois.</p>
            </Pourquoi>
          </div>

          <div className="lr-rang">
            <EcranAbonnement />
            <Pourquoi numero="5" titre="L'abonnement, au bon moment">
              <p>On ne demande pas de payer à l'installation. On le demande juste après la première séance réussie, quand il vient de sentir que ça lui fait du bien.</p>
              <p>Deux formules : au mois, ou à l'année avec deux mois offerts. Celui qui paie l'année reste l'année. Essaie de changer de formule.</p>
            </Pourquoi>
          </div>

          <div className="lr-rang lr-inverse">
            <EcranNotification />
            <Pourquoi numero="6" titre="La notification sur son téléphone, qui parle de lui">
              <p>Pas « N'oublie pas ta séance ». Ce message-là, tout le monde l'ignore.</p>
              <p>Elle parle de sa série, avec son prénom, à l'heure où il s'entraîne d'habitude. C'est l'application qui le relance, plus toi.</p>
            </Pourquoi>
          </div>
        </section>

        <section className="lr-partie lr-partie-coach">
          <p className="lr-mot">Côté coach, sur ton ordinateur</p>
          <h2>Ce que tu vois, toi.</h2>
          <TableauDeBord />
          <div className="lr-trois">
            <div><TrendingUp size={22} /><h3>Tes revenus, chaque mois</h3><p>Combien rentre, combien d'abonnés, et ce qui change d'un mois à l'autre.</p></div>
            <div><BellRing size={22} /><h3>Ceux qui décrochent</h3><p>Un client qui part ne prévient pas : il arrête de venir, puis il résilie. L'application le repère avant, quand il est encore temps de lui écrire.</p></div>
            <div><Dumbbell size={22} /><h3>Un programme, quarante clients</h3><p>Tu l'écris une fois, il part à tous ceux qui en ont besoin. Plus de copier-coller.</p></div>
          </div>
        </section>

        <section className="lr-partie">
          <p className="lr-mot">Le calcul</p>
          <h2>Combien elle te rapporterait ?</h2>
          <Calculateur />
        </section>

        <section className="lr-partie">
          <p className="lr-mot">Ce que je vois le plus</p>
          <h2>Trois erreurs à éviter</h2>
          <div className="lr-erreurs">
            <div><b>1</b><h3>Tout mettre dans la première version</h3><p>Une application qui fait dix choses n'en fait aucune bien. On commence par ce qui fait revenir et payer, le reste vient après.</p></div>
            <div><b>2</b><h3>Faire payer trop tôt</h3><p>Avant d'avoir senti un résultat, personne ne paie. Le moment de demander compte plus que le prix.</p></div>
            <div><b>3</b><h3>Lancer sans ses propres clients</h3><p>Tes clients d'aujourd'hui sont tes premiers utilisateurs. Sans eux, il faut payer de la publicité pour en trouver.</p></div>
          </div>
        </section>

        <section className="lr-partie lr-support">
          <p className="lr-mot">Téléphone ou ordinateur ?</p>
          <h2>Pour un coach, souvent les deux.</h2>
          <p>Tes clients sur leur téléphone : la séance, la série, les rappels. Toi sur ton ordinateur : les programmes, le suivi, les revenus. On peut aussi commencer par un seul des deux. Ça se décide ensemble, selon ton activité.</p>
        </section>

        <section className="lr-fin" id="rdv">
          <h2>Tu veux la même, pour ton activité ?</h2>
          <p>30 minutes au téléphone ou en visio. Je regarde avec toi ce que la tienne pourrait te rapporter, et je te donne mes conseils.</p>
          {AVEC_FORMULAIRE
            ? <Suspense fallback={<div className="at-nuit" style={{ minHeight: 620 }} />}><DemandeAppel source="linkedin-coach-sportif" /></Suspense>
            : <ReserverAppel source="linkedin-coach-sportif" />}
          <p className="lr-ou"><MessageCircle size={16} /> Aucun créneau ne te va ? Réponds simplement à mon message sur LinkedIn.</p>
        </section>
      </main>
    </div>
  )
}
