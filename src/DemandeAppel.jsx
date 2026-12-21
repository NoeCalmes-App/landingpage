// LA DEMANDE D'APPEL : un formulaire court sur le panneau bleu nuit, EN RÉSERVE (21/12/2026). Il n'est pas en
// ligne : le site garde le calendrier (décision de Noé). La décision, les règles et comment basculer :
// `demandeAppel.js`. Pour le voir : en local, l'accueil avec `?formulaire=1`.
//
// À GAUCHE (au-dessus sur téléphone) : à qui il va parler et ce qu'il obtient. Le titre est celui du bloc d'avant
// (« 30 minutes avec Noé. Pas un commercial. »), les trois lignes sont le programme de l'appel tel que Noé l'a
// écrit dans son calendrier, la dernière phrase est la sienne (« Je prends un seul nouveau projet par mois »).
// À DROITE : la carte blanche. Deux questions à toucher du doigt, trois champs, un bouton. Pas d'étapes, pas de
// calendrier, pas de second choix (Noé, 21/12/2026 : « trop de questions », « pas laisser le choix »).
//
// APRÈS L'ENVOI, la carte dit que c'est noté et que Noé rappelle. C'est tout.
//
// CE QUI N'EST PAS FAIT : Nowork ne sait pas encore recevoir la demande. Sans `VITE_DEMANDE_APPEL_URL`, rien
// n'est envoyé et « C'est noté » s'affiche quand même, avec une ligne qui le dit (en local seulement).
import { useRef, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import './demande-appel.css'
import { utmDepuis } from './reserverAppel.js'
import {
  BUDGET, LANCEMENT, REPONSES_VIDES,
  aLEcran, corpsDemande, enDeuxLignes, erreursDemande, prenomDe,
} from './demandeAppel.js'
import { trackCallRequest } from './metaTracking.js'

const URL_DEMANDE = import.meta.env.VITE_DEMANDE_APPEL_URL || ''
// Le délai de rappel est une PROMESSE, écrite sous le bouton et sur « C'est noté » : Noé ne rappelle pas le
// dimanche. À changer ici seulement.
const DELAI_RAPPEL = 'sous 24\u00a0h, hors dimanche'
// Le programme de l'appel, mot pour mot celui de l'événement « Appel stratégique » de son calendrier.
const PROGRAMME = [
  "Tu me racontes ton idée d'application",
  "Je te donne mes conseils pour qu'elle marche",
  'Tu repars avec une fourchette de prix',
]

// Des pastilles à toucher. `deuxLignes` : les tranches de budget, deux par ligne, chacune sur deux lignes.
function Pastilles({ question, valeur, erreur, onChoisir, deuxLignes = false }) {
  return (
    <fieldset className="da-question" aria-describedby={erreur ? `da-err-${question.cle}` : undefined}>
      <legend>{aLEcran(question.titre)}</legend>
      <div className={deuxLignes ? 'da-pastilles da-pastilles-2' : 'da-pastilles'}>
        {question.choix.map((choix, rang) => (
          <label key={choix} className="da-choix">
            <input
              type="radio" name={`da-${question.cle}`} value={choix}
              checked={valeur === choix} onChange={() => onChoisir(choix)}
            />
            <span className="da-choix-texte">
              {deuxLignes
                ? enDeuxLignes(choix).map((ligne) => <span key={ligne} className="da-ligne">{aLEcran(ligne)}</span>)
                : aLEcran(question.courts ? question.courts[rang] : choix)}
            </span>
          </label>
        ))}
      </div>
      {erreur && <p className="da-erreur" id={`da-err-${question.cle}`} role="alert">{erreur}</p>}
    </fieldset>
  )
}

function Champ({ id, titre, erreur, ...champ }) {
  return (
    <div className="da-champ">
      <label className="sr-only" htmlFor={id}>{titre}</label>
      <input
        id={id} placeholder={titre}
        aria-invalid={erreur ? 'true' : undefined} aria-describedby={erreur ? `${id}-err` : undefined} {...champ}
      />
      {erreur && <p className="da-erreur" id={`${id}-err`} role="alert">{erreur}</p>}
    </div>
  )
}

export default function DemandeAppel({ source = 'accueil' }) {
  const [reponses, setReponses] = useState(REPONSES_VIDES)
  const [erreurs, setErreurs] = useState({})
  const [piege, setPiege] = useState('')
  const [etat, setEtat] = useState('saisie') // saisie | envoi | envoyee | echec
  const carte = useRef(null)

  const noter = (cle) => (valeur) => {
    setReponses((avant) => ({ ...avant, [cle]: valeur }))
    setErreurs((avant) => {
      if (!avant[cle]) return avant
      const reste = { ...avant }
      delete reste[cle]
      return reste
    })
  }
  const ecrire = (cle) => (evenement) => noter(cle)(evenement.target.value)

  const envoyer = async (evenement) => {
    evenement.preventDefault()
    if (etat === 'envoi') return
    const trouvees = erreursDemande(reponses)
    setErreurs(trouvees)
    if (Object.keys(trouvees).length) {
      // La première erreur peut être plus haut que l'écran : on y remonte.
      window.requestAnimationFrame(() => {
        carte.current?.querySelector('.da-erreur')?.closest('.da-question, .da-champ')
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      })
      return
    }
    if (URL_DEMANDE) {
      setEtat('envoi')
      try {
        const reponse = await fetch(URL_DEMANDE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(corpsDemande(reponses, {
            page: window.location.pathname, utm: utmDepuis(window.location.href), piege,
          })),
        })
        if (!reponse.ok) return setEtat('echec')
      } catch {
        return setEtat('echec')
      }
    }
    trackCallRequest(source)
    setEtat('envoyee')
    window.requestAnimationFrame(() => carte.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }

  const prenom = prenomDe(reponses.prenom)

  return (
    <div className="at-nuit da-nuit">
      <div className="da-cote">
        <h2 id="reserver-titre" className="font-jakarta font-extrabold tracking-tight scroll-mt-28">
          30&nbsp;minutes avec Noé.
          <span>Pas un commercial.</span>
        </h2>
        <ul className="da-programme">
          {PROGRAMME.map((ligne) => (
            <li key={ligne}>
              <span aria-hidden="true"><Check size={14} strokeWidth={3.2} /></span>
              {ligne}
            </li>
          ))}
        </ul>
        <p className="da-rare">Je prends un seul nouveau projet par mois.</p>
      </div>

      {etat === 'envoyee' ? (
        <div ref={carte} className="da-carte da-merci" role="status" id="demande-appel">
          <span className="da-merci-coche" aria-hidden="true"><Check size={22} strokeWidth={3} /></span>
          <h3>C'est noté{prenom ? `, ${prenom}` : ''}.</h3>
          <p>Je t'appelle {DELAI_RAPPEL}, au <strong>{reponses.telephone.trim()}</strong>.</p>
          {!URL_DEMANDE && import.meta.env.DEV && (
            <p className="da-local">Aperçu local : rien n'est envoyé à Nowork.</p>
          )}
        </div>
      ) : (
        <form ref={carte} className="da-carte" onSubmit={envoyer} noValidate id="demande-appel">
          <Pastilles question={LANCEMENT} valeur={reponses.lancement} erreur={erreurs.lancement} onChoisir={noter('lancement')} />
          <Pastilles question={BUDGET} valeur={reponses.budget} erreur={erreurs.budget} onChoisir={noter('budget')} deuxLignes />
          <div className="da-coordonnees">
            <Champ
              id="da-prenom" titre="Ton prénom" type="text" autoComplete="given-name" maxLength={60}
              value={reponses.prenom} onChange={ecrire('prenom')} erreur={erreurs.prenom}
            />
            <Champ
              id="da-telephone" titre="Ton téléphone" type="tel" inputMode="tel" autoComplete="tel" maxLength={24}
              value={reponses.telephone} onChange={ecrire('telephone')} erreur={erreurs.telephone}
            />
            <Champ
              id="da-email" titre="Ton e-mail" type="email" inputMode="email" autoComplete="email" maxLength={254}
              value={reponses.email} onChange={ecrire('email')} erreur={erreurs.email}
            />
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
            {etat === 'envoi' ? 'Envoi…' : 'Réserver mon appel gratuit'}
            {etat !== 'envoi' && <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />}
          </button>
          <p className="da-pied">
            Je te rappelle {DELAI_RAPPEL}. <a href="/privacy">Confidentialité</a>
          </p>
        </form>
      )}
    </div>
  )
}
