// NOTRE CALENDRIER, APRÈS LE FORMULAIRE (22/12/2026). Ses coordonnées sont déjà chez Nowork, avec sa demande : ici,
// seulement le jour, l'heure, et téléphone ou visio. Aucune question n'est reposée, tout de suite comme trois jours après. Nowork et Cal.com sont derrière (`creneauxAppel.js`).
//
// C'EST UN PLUS, jamais une étape : la demande est déjà envoyée quand cet écran s'ouvre. Si le calendrier ne répond pas,
// on le dit simplement et Noé rappelle.
//
// Réservations coupées dans Nowork, même pendant qu'il choisit : le calendrier laisse place à la même phrase (`onFerme`).
//
// IL SUIT TOUT SEUL : relu toutes les minutes et au retour sur l'onglet. Une heure que Noé bloque se grise, une heure rendue
// revient, sans recharger la page et sans perdre le jour ni l'heure déjà touchés.
//
// `defiler` : il vient de l'ouvrir lui-même. À l'arrivée sur la page, elle ne doit pas bouger seule.
// `apercu` (en local) : les vrais créneaux de Noé sont lus, mais RIEN n'est réservé ni mesuré.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Phone, Video } from 'lucide-react'
import { appelLisible, choixFuseaux, creneauxParJour, fuseauVisiteur, jourDe, jourLisible, lireCreneaux, reserver } from './creneauxAppel.js'
import { utmDepuis } from './reserverAppel.js'
import { trackBookingStep, trackCallBooked } from './metaTracking.js'

const JOURS_PAR_PAGE = 5
const RELIRE_APRES_MS = 20000
const RELIRE_CHAQUE_MS = 60000
const RELECTURES_MAX = 60 // une page oubliée ouverte ne relit pas toute la nuit

function Heures({ titre, creneaux, choisi, onChoisir }) {
  if (!creneaux.length) return null
  return (
    <div className="da-moment">
      <p>{titre}</p>
      <div className="da-heures">
        {creneaux.map((c) => (
          <button
            key={c.start} type="button" className="da-heure" disabled={c.pris} aria-label={c.pris ? `${c.heure}, pas disponible` : undefined}
            aria-pressed={c.pris ? undefined : choisi?.start === c.start} onClick={() => onChoisir(c)}
          >
            {c.heure}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ChoisirCreneau({ telephoneAffiche, demande, source, nowork, apercu, defiler, onReserve, onFerme }) {
  const [fuseau, setFuseau] = useState(fuseauVisiteur)
  const [lecture, setLecture] = useState('charge') // charge | pret | erreur | ferme
  const [lus, setLus] = useState(null) // { libres, pris }, tels que Nowork les donne
  const [pageVue, setPageVue] = useState(null) // null : la page du jour choisi
  const [jourVoulu, setJourVoulu] = useState('')
  const [voulu, setVoulu] = useState('') // l'heure touchée (son début)
  const [visio, setVisio] = useState(false)
  const [envoi, setEnvoi] = useState('') // '' | envoi | refuse | numero | deja | inconnu
  const [essai, setEssai] = useState(0) // relire les créneaux
  const bloc = useRef(null)
  const suite = useRef(null)
  const occupe = useRef(false)
  const vouluRef = useRef('') // pour la relecture : est-elle encore libre ?
  const luLe = useRef(0)

  // Tout se déduit des heures lues : une relecture ne le fait pas changer de jour ni de page.
  const jours = useMemo(() => creneauxParJour(lus || {}, fuseau), [lus, fuseau])
  const jour = (jours.find((j) => j.jour === jourVoulu && !j.plein) || jours.find((j) => !j.plein))?.jour || ''
  const duJour = jours.find((j) => j.jour === jour)?.creneaux || []
  const creneau = duJour.find((c) => c.start === voulu && !c.pris) || null
  const pages = Math.ceil(jours.length / JOURS_PAR_PAGE)
  const page = Math.max(0, Math.min(pages - 1, pageVue ?? Math.floor(jours.findIndex((j) => j.jour === jour) / JOURS_PAR_PAGE)))
  const visibles = jours.slice(page * JOURS_PAR_PAGE, (page + 1) * JOURS_PAR_PAGE)
  const fuseaux = choixFuseaux(fuseau)

  const garderHeure = (start) => {
    vouluRef.current = start
    setVoulu(start)
  }

  useEffect(() => {
    if (!defiler) return
    bloc.current?.focus({ preventScroll: true })
    bloc.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (!apercu) trackBookingStep('calendrier', source)
  }, [apercu, defiler, source])

  useEffect(() => {
    let parti = false
    lireCreneaux(nowork).then((recus) => {
      if (parti) return
      luLe.current = Date.now()
      onFerme(!recus)
      if (!recus) {
        setEnvoi('')
        setLecture('ferme')
        return
      }
      setLus(recus)
      setLecture('pret')
      const encoreLibre = (recus.libres || []).some((iso) => Date.parse(iso) === Date.parse(vouluRef.current))
      if (vouluRef.current && !encoreLibre && !occupe.current) {
        garderHeure('')
        setEnvoi('refuse')
      }
    }, () => { if (!parti) setLecture((avant) => (avant === 'pret' ? avant : 'erreur')) })
    return () => { parti = true }
  }, [nowork, essai, onFerme])

  useEffect(() => {
    let relectures = 0
    const relire = (apres) => {
      if (document.visibilityState === 'visible' && !occupe.current && Date.now() - luLe.current > apres) setEssai((n) => n + 1)
    }
    const revenir = () => relire(RELIRE_APRES_MS)
    const minuterie = window.setInterval(() => { if (relectures++ < RELECTURES_MAX) relire(RELIRE_APRES_MS) }, RELIRE_CHAQUE_MS)
    document.addEventListener('visibilitychange', revenir)
    return () => {
      window.clearInterval(minuterie)
      document.removeEventListener('visibilitychange', revenir)
    }
  }, [])

  const choisirJour = (valeur) => {
    setJourVoulu(valeur)
    garderHeure('')
    setEnvoi('')
  }
  const choisirHeure = ({ start }) => {
    if (!apercu) trackBookingStep('usage', source)
    setJourVoulu(jour)
    garderHeure(start)
    setEnvoi('')
    window.requestAnimationFrame(() => suite.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }
  // La même heure, dite autrement : son choix reste, même s'il change de jour là-bas.
  const changerFuseau = (evenement) => {
    const { value } = evenement.target
    setFuseau(value)
    if (voulu) setJourVoulu(jourDe(voulu, value))
    setPageVue(null)
  }

  const confirmer = async () => {
    if (occupe.current || !creneau) return
    occupe.current = true
    setEnvoi('envoi')
    const { issue, ...recu } = apercu ? { issue: 'reserve' } : await reserver(nowork, {
      demande, start: creneau.start, visio, fuseau, utm: utmDepuis(window.location.href),
    })
    occupe.current = false
    if (issue === 'reserve') {
      if (!apercu) trackCallBooked(source)
      // Déjà réservé sur un autre appareil : Nowork rend l'heure qu'il a, pas celle qu'il vient de toucher.
      onReserve(appelLisible({ start: recu.start || creneau.start, visio: recu.visio ?? visio }, fuseau))
      return
    }
    if (issue === 'ferme') {
      garderHeure('')
      setEnvoi('')
      setLecture('ferme')
      onFerme(true)
      bloc.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setEnvoi(issue)
    if (issue === 'numero') setVisio(true) // le téléphone ne passera pas : la visio est déjà choisie, il n'a plus qu'à appuyer
    if (issue === 'refuse') {
      // On reste sur son jour, l'heure barrée aussitôt, puis tout est relu : il n'a plus qu'à en toucher une autre.
      setJourVoulu(jour)
      setPageVue(null)
      setLus((avant) => ({ libres: avant.libres.filter((iso) => Date.parse(iso) !== Date.parse(creneau.start)), pris: [...(avant.pris || []), creneau.start] }))
      garderHeure('')
      setEssai((n) => n + 1)
      bloc.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div ref={bloc} className="da-agenda" tabIndex={-1} role="group" aria-label="Choisir l'heure de l'appel">
      {lecture === 'charge' && <p className="da-attente" role="status">Je regarde mon agenda…</p>}
      {(lecture === 'erreur' || lecture === 'ferme' || (lecture === 'pret' && !jour)) && (
        <p className="da-attente" role="status">
          {lecture === 'erreur' && "Mon agenda ne s'affiche pas."}
          {lecture === 'ferme' && "On ne peut plus choisir l'heure ici."}
          {lecture === 'pret' && 'Tout est déjà pris en ce moment.'} Pas grave&nbsp;: je t'appelle quand même.
        </p>
      )}

      {envoi === 'refuse' && <p className="da-erreur" role="alert">Cette heure vient d'être prise. Choisis-en une autre, ton appel n'est pas encore réservé.</p>}

      {lecture === 'pret' && jours.length > 0 && (
        <>
          <div className="da-jours-tete">
            <h3>Quel jour&nbsp;?</h3>
            {pages > 1 && (
              <div>
                <button type="button" aria-label="Jours précédents" disabled={page === 0} onClick={() => setPageVue(page - 1)}><ChevronLeft size={20} aria-hidden="true" /></button>
                <button type="button" aria-label="Jours suivants" disabled={page === pages - 1} onClick={() => setPageVue(page + 1)}><ChevronRight size={20} aria-hidden="true" /></button>
              </div>
            )}
          </div>
          <div className="da-jours">
            {visibles.map(({ jour: valeur, plein }) => {
              const lu = jourLisible(valeur)
              return (
                <button
                  key={valeur} type="button" className="da-jour" disabled={plein} aria-label={`${lu.entier}${plein ? ', pas disponible' : ''}`}
                  aria-pressed={plein ? undefined : jour === valeur} onClick={() => choisirJour(valeur)}
                >
                  <small>{lu.semaine}</small><strong>{lu.numero}</strong><small>{lu.mois}</small>
                </button>
              )
            })}
          </div>

          {jour && (
            <div className="da-heure-tete">
              <h3>À quelle heure&nbsp;?</h3>
              <span className="da-fuseau">
                <span aria-hidden="true">{fuseaux.liste.find((f) => f.fuseau === fuseaux.choisi)?.nom}<ChevronDown size={14} strokeWidth={2.4} /></span>
                <select aria-label="Fuseau horaire" value={fuseaux.choisi} onChange={changerFuseau}>
                  {fuseaux.liste.map((f) => <option key={f.fuseau} value={f.fuseau}>{f.nom}</option>)}
                </select>
              </span>
            </div>
          )}
          <Heures titre="Matin" creneaux={duJour.filter((c) => c.matin)} choisi={creneau} onChoisir={choisirHeure} />
          <Heures titre="Après-midi" creneaux={duJour.filter((c) => !c.matin)} choisi={creneau} onChoisir={choisirHeure} />

          {creneau && (
            <div ref={suite} className="da-lieu">
              <h3>Téléphone ou visio&nbsp;?</h3>
              <div className="da-choix-liste">
                <button type="button" className="da-choix" aria-pressed={!visio} disabled={envoi === 'numero'} onClick={() => setVisio(false)}>
                  <span className="da-rond" aria-hidden="true" /><span>Je t'appelle {telephoneAffiche ? `au ${telephoneAffiche}` : 'au téléphone'}</span><Phone size={18} aria-hidden="true" />
                </button>
                <button type="button" className="da-choix" aria-pressed={visio} onClick={() => setVisio(true)}>
                  <span className="da-rond" aria-hidden="true" /><span>En visio, sur Google Meet</span><Video size={18} aria-hidden="true" />
                </button>
              </div>
              {envoi === 'numero' && <p className="da-erreur" role="alert">Ton numéro n'est pas reconnu. Réserve plutôt en visio.</p>}
              {envoi === 'inconnu' || envoi === 'deja' ? (
                <p className="da-erreur" role="alert">
                  {envoi === 'deja'
                    ? "Tu as déjà un rendez-vous de prévu avec moi. Pas besoin d'en reprendre un."
                    : "Je n'ai pas eu la confirmation. Si tu reçois un e-mail, c'est réservé. Sinon, je t'appelle quand même."}
                </p>
              ) : (
                <button type="button" className="da-suite btn-reflet" disabled={envoi === 'envoi'} onClick={confirmer}>
                  {envoi === 'envoi' ? 'Je réserve…' : `Réserver ${jourLisible(jour).court}, ${creneau.heure}`}
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
