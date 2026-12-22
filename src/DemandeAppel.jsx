// LE FORMULAIRE À TROIS BESOINS, PUIS L'APPEL EN OPTION (22/12/2026). PAS ENCORE EN LIGNE. La décision, les questions, les
// pays et l'interrupteur : `demandeAppel.js`. Pour le voir sans rien envoyer : en local, l'accueil.
//
// ÇA DOIT SE VOIR QUE C'EST UN FORMULAIRE (Noé, 22/12/2026 : « on dirait pas que c'est un formulaire ») : un en-tête qui
// demande de répondre, une fine barre qui avance, et un rond à cocher devant chaque réponse. Une seule question à la fois,
// toucher une réponse avance. La barre n'a pas de numéro d'étape (il avait refusé « étape 2 sur 4 » le 21/12).
// « Retour » garde toutes les réponses.
//
// APRÈS L'ENVOI, C'EST FINI : « Parfait, c'est envoyé », et Noé rappelle. Réserver l'heure est un plus, derrière un
// bouton : le calendrier ouvert d'office laissait croire que la demande n'était pas terminée.
//
// IL REVIENT PLUS TARD (Noé, 22/12/2026 : « il prend pas de créneau, et 30 minutes ou une heure après il en prend un »).
// Trois chemins, le même écran, sans rien redemander : l'onglet resté ouvert ou actualisé, le site rouvert plus tard
// (`localStorage`, durée dans `demandeAppel.js`), et le lien de l'e-mail (`?appel=`), même sur un autre appareil. À
// l'arrivée, Nowork dit où en est la demande : réservée ailleurs, déplacée ou annulée, l'écran suit.
//
// IL RECHARGE EN PLEIN FORMULAIRE : ses réponses et sa question sont gardées dans l'onglet (`sessionStorage`), jusqu'à l'envoi.
//
// NOÉ PEUT COUPER LES RÉSERVATIONS dans Nowork (Réglages › Mes disponibilités). Nowork le dit à l'envoi et au retour
// (`reserver: false`) : plus de bouton ni de calendrier, seulement « je t'appelle ». Un appel déjà réservé reste affiché.
//
// EN LOCAL, sans `VITE_DEMANDE_APPEL_URL`, rien n'est envoyé, réservé ni mesuré, et l'écran de fin le dit. En ligne, sans
// adresse, l'accueil n'affiche pas ce formulaire ; s'il s'affichait quand même, l'envoi échouerait au lieu de mentir.
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronDown } from 'lucide-react'
import './demande-appel.css'
import AjouterAgenda from './AjouterAgenda.jsx'
import ChoisirCreneau from './ChoisirCreneau.jsx'
import { appelLisible, fuseauVisiteur, suivre } from './creneauxAppel.js'
import { utmDepuis } from './reserverAppel.js'
import {
  BESOINS, PAYS, REPONSES_VIDES,
  aLEcran, besoinDe, choisirBesoin, corpsDemande, demandeDuLien, drapeau, encoreGardee, erreursDemande, paysDe, paysDuFuseau,
  prenomDe, reprendreBrouillon, telephoneLisible,
} from './demandeAppel.js'
import { trackCallRequest } from './metaTracking.js'

const URL_DEMANDE = import.meta.env.VITE_DEMANDE_APPEL_URL || ''
const APERCU_LOCAL = !URL_DEMANDE && import.meta.env.DEV
// Le délai de rappel est une PROMESSE de Noé, écrite sous le bouton et à l'écran de fin. À changer ici seulement.
const DELAI_RAPPEL = 'sous 24 à 48\u00a0h'
const ATTENTE_MAX_MS = 20000
// Le temps de voir sa réponse se cocher avant de passer à la suite.
const PAUSE_REPONSE_MS = 190

function nouvelId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

const ENVOYEE = 'demande-appel-envoyee'
function lireEnvoyee() {
  const lien = demandeDuLien(window.location.search)
  let garde = null
  try { garde = APERCU_LOCAL ? null : JSON.parse(localStorage.getItem(ENVOYEE)) } catch { /* rien de gardé */ }
  if (lien) return { ...(garde?.id === lien ? garde : { id: lien, le: Date.now() }), agenda: true, lien: true }
  return encoreGardee(garde) ? garde : null
}
// Ce qu'il est en train d'écrire, le temps de cet onglet : la page rechargée par erreur ne lui fait rien retaper.
const BROUILLON = 'demande-appel-brouillon'
function lireBrouillon() {
  try { return reprendreBrouillon(JSON.parse(sessionStorage.getItem(BROUILLON))) } catch { return null }
}
const cleEcran = (ecran, envoyee, reserve) => `${ecran}-${envoyee ? 'fin' : 'saisie'}-${reserve ? 'reserve' : ''}`

function paysProbable() {
  try {
    return paysDuFuseau(Intl.DateTimeFormat().resolvedOptions().timeZone)
  } catch {
    return 'FR'
  }
}

// Un champ, son titre au-dessus, son erreur reliée. `children` : le champ lui-même.
function Champ({ id, titre, erreur, obligatoire = true, children }) {
  return (
    <div className="da-champ">
      <label htmlFor={id}>{titre}{obligatoire && <span className="da-etoile" aria-hidden="true"> *</span>}</label>
      {children({ id, required: obligatoire, 'aria-invalid': erreur ? 'true' : undefined, 'aria-describedby': erreur ? `${id}-err` : undefined })}
      {erreur && <p className="da-erreur" id={`${id}-err`} role="alert">{erreur}</p>}
    </div>
  )
}

function Retour({ onRetour }) {
  return (
    <button type="button" className="da-retour" onClick={onRetour}>
      <ArrowLeft size={16} strokeWidth={2.4} aria-hidden="true" />Retour
    </button>
  )
}

export default function DemandeAppel({ source = 'accueil' }) {
  const [garde] = useState(lireEnvoyee)
  const [brouillon] = useState(() => (garde ? null : lireBrouillon()))
  const [reponses, setReponses] = useState(() => ({ ...REPONSES_VIDES, pays: paysProbable(), ...garde?.reponses, ...brouillon?.reponses }))
  const [ecran, setEcran] = useState(brouillon?.ecran || 0) // 0 : le besoin ; 1 à n : ses questions ; n + 1 : les coordonnées
  const [erreurs, setErreurs] = useState({})
  const [choixPays, setChoixPays] = useState(reponses.pays !== 'FR') // en France, juste le numéro
  const [piege, setPiege] = useState('')
  const [etat, setEtat] = useState(garde ? 'envoyee' : 'saisie') // saisie | envoi | echec | envoyee
  const [agenda, setAgenda] = useState(Boolean(garde?.agenda)) // le calendrier, ouvert seulement s'il le demande
  const [defiler, setDefiler] = useState(false) // il vient d'ouvrir le calendrier : on l'y amène
  const [reserve, setReserve] = useState(garde?.reserve || null) // { start, quand, fuseau, visio } une fois l'appel réservé
  const [choisir, setChoisir] = useState(Boolean(garde?.lien)) // il est revenu pour choisir son heure, rien d'autre à dire
  const [ferme, setFerme] = useState(Boolean(garde?.ferme)) // réservations coupées dans Nowork : rien à proposer
  const panneau = useRef(null)
  const carte = useRef(null)
  const titre = useRef(null)
  const id = useRef(garde?.id || '')
  const envoyeeLe = useRef(garde?.le || 0)
  const occupe = useRef(false) // un toucher ou un envoi en cours : le second est ignoré
  const pause = useRef(0)
  const affiche = useRef(cleEcran(ecran, garde, garde?.reserve))

  const besoin = besoinDe(reponses.besoin)
  const question = ecran > 0 ? besoin?.questions[ecran - 1] : null
  const envoyee = etat === 'envoyee'
  const programme = (besoin || BESOINS[0]).programme
  // La barre part déjà à 40 % (Noé, 22/12/2026 : « plus remplie, pour donner envie de le faire ») et finit à 100 %.
  const etapes = (besoin || BESOINS[0]).questions.length + 1
  const avancee = 0.4 + 0.6 * (ecran / etapes)

  useEffect(() => () => window.clearTimeout(pause.current), [])

  useEffect(() => {
    if (!envoyee || APERCU_LOCAL) return
    envoyeeLe.current ||= Date.now()
    try { localStorage.setItem(ENVOYEE, JSON.stringify({ id: id.current, le: envoyeeLe.current, reponses, agenda, reserve, ferme })) } catch { /* stockage fermé : tant pis */ }
  }, [envoyee, reponses, agenda, reserve, ferme])

  useEffect(() => {
    try {
      if (envoyee) sessionStorage.removeItem(BROUILLON)
      else if (reponses.besoin) sessionStorage.setItem(BROUILLON, JSON.stringify({ reponses, ecran }))
    } catch { /* stockage fermé : tant pis */ }
  }, [envoyee, reponses, ecran])

  const recommencer = () => {
    try { localStorage.removeItem(ENVOYEE) } catch { /* stockage fermé : tant pis */ }
    id.current = ''
    envoyeeLe.current = 0
    setReponses(({ nom, pays, telephone, email }) => ({ ...REPONSES_VIDES, nom, pays, telephone, email }))
    setAgenda(false)
    setReserve(null)
    setChoisir(false)
    setEcran(0)
    setEtat('saisie')
  }

  // IL REVIENT : Nowork dit où en est sa demande. La page ne bouge pas (`affiche` suit) : il est peut-être en train de lire.
  useEffect(() => {
    if (!garde) return
    if (garde.lien) { // l'adresse redevient propre : actualisée ou partagée, elle ne porte plus sa demande
      const adresse = new URL(window.location.href)
      adresse.searchParams.delete('appel')
      window.history.replaceState(window.history.state, '', adresse)
    }
    if (!URL_DEMANDE) return
    let parti = false
    suivre(URL_DEMANDE, garde.id).then((suivi) => {
      if (parti || !suivi || id.current !== garde.id) return
      setFerme(suivi.reserver === false)
      if (!suivi.connue) {
        affiche.current = cleEcran(0, false, null)
        recommencer()
      } else if (suivi.start) {
        affiche.current = cleEcran(0, true, true)
        setReserve(appelLisible(suivi, fuseauVisiteur()))
      } else if (garde.reserve) { // annulé depuis : il peut reprendre une heure
        affiche.current = cleEcran(0, true, null)
        setReserve((avant) => (avant === garde.reserve ? null : avant))
        setChoisir(true)
      }
    })
    return () => { parti = true }
  }, [garde])

  // À CHAQUE ÉCRAN, le lecteur d'écran et le clavier repartent du nouveau titre ; et si le haut de la carte est passé
  // au-dessus de l'écran (téléphone), on y remonte. Jamais au premier affichage : la page ne doit pas bouger seule.
  useEffect(() => {
    const maintenant = cleEcran(ecran, envoyee, reserve)
    if (affiche.current === maintenant) return
    affiche.current = maintenant
    occupe.current = false
    titre.current?.focus({ preventScroll: true })
    const bloc = envoyee ? panneau.current : carte.current
    if (envoyee || (bloc && bloc.getBoundingClientRect().top < 90)) {
      bloc?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [ecran, envoyee, reserve])

  const avancer = (suite) => {
    if (occupe.current) return
    occupe.current = true
    setReponses(suite)
    pause.current = window.setTimeout(() => setEcran((avant) => avant + 1), PAUSE_REPONSE_MS)
  }
  const reculer = () => {
    if (etat === 'envoi') return
    setErreurs({})
    setEtat('saisie')
    setEcran((avant) => Math.max(0, avant - 1))
  }
  const ecrire = (cle) => (evenement) => {
    const { value } = evenement.target
    setReponses((avant) => ({ ...avant, [cle]: value }))
    const champ = cle === 'pays' ? 'telephone' : cle
    setErreurs((avant) => (avant[champ] ? { ...avant, [champ]: undefined } : avant))
  }

  // Le numéro se vérifie dès qu'il le quitte (Noé, 22/12/2026). Vide, ou en route vers le choix du pays : rien n'est dit.
  const verifierNumero = (evenement) => {
    if (!reponses.telephone.trim() || evenement.relatedTarget?.closest('.da-tel')) return
    const { telephone } = erreursDemande(reponses)
    if (!telephone) return
    setErreurs((avant) => ({ ...avant, telephone }))
    // Un 06 ou un 07 mal tapé : c'est un Français, le +33 ne lui sert à rien. Il ne sort que s'il envoie quand même.
    if (!/^0[67]/.test(reponses.telephone.trim())) setChoixPays(true)
  }

  const envoyer = async (evenement) => {
    evenement.preventDefault()
    if (occupe.current) return
    const trouvees = erreursDemande(reponses)
    setErreurs(trouvees)
    if (trouvees.telephone) setChoixPays(true)
    if (Object.keys(trouvees).length) {
      window.requestAnimationFrame(() => {
        const champ = carte.current?.querySelector('[aria-invalid="true"]')
        champ?.focus({ preventScroll: true })
        champ?.closest('.da-champ')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      })
      return
    }
    if (APERCU_LOCAL) {
      setEtat('envoyee')
      return
    }
    occupe.current = true
    setEtat('envoi')
    id.current ||= nouvelId()
    const coupure = new AbortController()
    const minuterie = window.setTimeout(() => coupure.abort(), ATTENTE_MAX_MS)
    let recue = false
    try {
      const reponse = URL_DEMANDE && await fetch(URL_DEMANDE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(corpsDemande(reponses, {
          id: id.current, page: window.location.pathname, utm: utmDepuis(window.location.href), piege,
        })),
        signal: coupure.signal,
      })
      recue = Boolean(reponse && reponse.ok)
      if (recue) setFerme((await reponse.json().catch(() => null))?.reserver === false)
    } catch {
      recue = false
    }
    window.clearTimeout(minuterie)
    occupe.current = false
    if (recue) trackCallRequest(source)
    setEtat(recue ? 'envoyee' : 'echec')
  }

  if (envoyee) {
    const prenom = prenomDe(reponses.nom)
    const numero = telephoneLisible(reponses.telephone, reponses.pays).replace(/ /g, '\u00a0') // jamais coupé en deux lignes
    return (
      <div ref={panneau} className="at-nuit da-nuit da-fin" id="demande-appel">
        <span className="da-fait" aria-hidden="true"><Check size={30} strokeWidth={3} /></span>
        <h2 id="reserver-titre" ref={titre} tabIndex={-1} className="font-jakarta font-extrabold tracking-tight scroll-mt-28">
          {choisir && !reserve ? (ferme ? "Je t'appelle directement." : "Choisis l'heure de ton appel.") : `Parfait${prenom ? ` ${prenom}` : ''}, ${reserve ? "c'est réservé." : "c'est envoyé."}`}
        </h2>
        {reserve && (
          <p className="da-suite-texte">
            <strong>{reserve.quand}{reserve.fuseau && ` (${reserve.fuseau})`}</strong>
            {reserve.visio ? "Le lien de la visio est dans l'e-mail que tu reçois." : `Je t'appelle au ${numero || "numéro que tu m'as donné"}.`}
          </p>
        )}
        {!reserve && !choisir && <p className="da-suite-texte">Je t'appelle {DELAI_RAPPEL}.</p>}

        {reserve && <AjouterAgenda key={reserve.start} start={reserve.start} visio={reserve.visio} numero={numero} demande={id.current} />}
        {!reserve && !agenda && !ferme && (
          <div className="da-option">
            <p>Tu préfères choisir l'heure&nbsp;?</p>
            <button type="button" onClick={() => { setDefiler(true); setAgenda(true) }}>
              <CalendarDays size={19} strokeWidth={2.2} aria-hidden="true" />Réserver mon appel
            </button>
          </div>
        )}
        {!reserve && agenda && (
          <ChoisirCreneau
            telephoneAffiche={numero} demande={id.current} source={source} nowork={URL_DEMANDE} apercu={APERCU_LOCAL}
            defiler={defiler} onReserve={setReserve} onFerme={setFerme}
          />
        )}
        {garde && <button type="button" className="da-autre" onClick={recommencer}>Faire une autre demande</button>}
        {APERCU_LOCAL && <p className="da-local">Aperçu local&nbsp;: tes vrais créneaux, mais rien n'est envoyé ni réservé.</p>}
      </div>
    )
  }

  return (
    <div ref={panneau} className="at-nuit da-nuit" id="demande-appel">
      <h2 id="reserver-titre" className="da-titre font-jakarta font-extrabold tracking-tight scroll-mt-28">
        30&nbsp;minutes avec Noé.
        <span>Pas un commercial.</span>
      </h2>

      <div className="da-cote">
        <ul className="da-programme">
          {programme.map((ligne) => (
            <li key={ligne}>
              <span aria-hidden="true"><Check size={14} strokeWidth={3.2} /></span>
              <p>{ligne.split('|')[0]}{ligne.includes('|') && <i>{ligne.split('|')[1]}</i>}</p>
            </li>
          ))}
        </ul>
      </div>

      <div ref={carte} className="da-carte">
        {/* Noé, 23/12/2026 : rien au-dessus de la première question ; ensuite la barre seule, sans texte. */}
        {ecran > 0 && (
          <div className="da-barre" role="progressbar" aria-label="Avancement du formulaire" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(avancee * 100)}>
            <span style={{ width: `${avancee * 100}%` }} />
          </div>
        )}
        {ecran === 0 && (
          <fieldset className="da-ecran" key="besoin">
            <legend ref={titre} tabIndex={-1}>Quel est ton projet&nbsp;?</legend>
            <div className="da-choix-liste da-besoins">
              {BESOINS.map((choix) => (
                  <button
                    key={choix.cle} type="button" className="da-choix da-choix-besoin" aria-pressed={reponses.besoin === choix.cle}
                    onClick={() => avancer(choisirBesoin(reponses, choix.cle))}
                  >
                    <span className="da-rond" aria-hidden="true" />
                    <span>
                      <strong>{choix.titre}</strong>
                      <small>{choix.detail}</small>
                    </span>
                  </button>
              ))}
            </div>
          </fieldset>
        )}

        {question && (
          <fieldset className="da-ecran" key={`${reponses.besoin}-${question.cle}`}>
            <legend ref={titre} tabIndex={-1}>{aLEcran(question.titre)}</legend>
            <div className="da-choix-liste">
              {question.choix.map((choix) => (
                <button
                  key={choix} type="button" className="da-choix" aria-pressed={reponses[question.cle] === choix}
                  onClick={() => avancer({ ...reponses, [question.cle]: choix })}
                >
                  <span className="da-rond" aria-hidden="true" /><span>{aLEcran(choix)}</span>
                </button>
              ))}
            </div>
            <Retour onRetour={reculer} />
          </fieldset>
        )}

        {besoin && ecran > besoin.questions.length && (
          <form className="da-ecran" onSubmit={envoyer} noValidate key="coordonnees">
            <h3 ref={titre} tabIndex={-1}>Où est-ce que je te rappelle&nbsp;?</h3>
            <div className="da-coordonnees">
              <Champ id="da-nom" titre="Ton nom" erreur={erreurs.nom}>
                {(liens) => (
                  <input {...liens} type="text" autoComplete="name" maxLength={80} placeholder="Julien Martin" value={reponses.nom} onChange={ecrire('nom')} />
                )}
              </Champ>
              <Champ id="da-telephone" titre="Ton numéro" erreur={erreurs.telephone}>
                {(liens) => (
                  <div className="da-tel">
                    {choixPays && <span className="da-pays">
                      <span aria-hidden="true">
                        {drapeau(reponses.pays)} {reponses.pays === 'AUTRE' ? 'Autre' : `+${paysDe(reponses.pays).indicatif}`}
                        <ChevronDown size={15} strokeWidth={2.4} />
                      </span>
                      <select aria-label="Pays du numéro" value={reponses.pays} onChange={ecrire('pays')}>
                        {PAYS.map((pays) => (
                          <option key={pays.code} value={pays.code}>{drapeau(pays.code)} {pays.nom}{pays.indicatif && ` (+${pays.indicatif})`}</option>
                        ))}
                      </select>
                    </span>}
                    <input
                      {...liens} type="tel" inputMode="tel" autoComplete="tel" maxLength={24} placeholder={paysDe(reponses.pays).exemple}
                      value={reponses.telephone} onChange={ecrire('telephone')} onBlur={verifierNumero}
                    />
                  </div>
                )}
              </Champ>
              <Champ id="da-email" titre="Ton e-mail" erreur={erreurs.email}>
                {(liens) => (
                  <input
                    {...liens} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={254} placeholder="julien@exemple.fr"
                    value={reponses.email} onChange={ecrire('email')}
                  />
                )}
              </Champ>
              <Champ id={`da-${besoin.champ.cle}`} titre={besoin.champ.titre} obligatoire={besoin.champ.obligatoire} erreur={erreurs[besoin.champ.cle]}>
                {(liens) => (
                  <input
                    {...liens} type="text" autoComplete="off" maxLength={300} placeholder={besoin.champ.exemple}
                    value={reponses[besoin.champ.cle]} onChange={ecrire(besoin.champ.cle)}
                  />
                )}
              </Champ>
            </div>
            {/* Piège à robots : invisible, un humain ne le remplit jamais. */}
            <input
              type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true"
              value={piege} onChange={(evenement) => setPiege(evenement.target.value)} className="da-piege"
            />
            {etat === 'echec' && (
              <p className="da-erreur da-erreur-envoi" role="alert">Ça n'a pas marché. Réessaie dans un instant.</p>
            )}
            <button type="submit" className="da-suite btn-reflet" disabled={etat === 'envoi'}>
              {etat === 'envoi' ? 'Envoi…' : 'Envoyer'}
              {etat !== 'envoi' && <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />}
            </button>
            <p className="da-pied">
              Je te rappelle {DELAI_RAPPEL}. <a href="/privacy" target="_blank" rel="noopener">Confidentialité</a>
            </p>
            <Retour onRetour={reculer} />
          </form>
        )}
      </div>
    </div>
  )
}
