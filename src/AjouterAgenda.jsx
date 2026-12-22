// Les boutons « Ajouter à mon agenda » de l'écran « c'est réservé ». Ce que chacun fait : `agendaVisiteur.js`.
import { useState } from 'react'
import { FaApple } from 'react-icons/fa'
import { CalendarPlus } from 'lucide-react'
import { agendasProposes, fichierAgenda, lienGoogle } from './agendaVisiteur.js'

// Le logo Google en quatre couleurs : dans `react-icons`, il n'existe qu'en une seule.
function Google() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.49 12c0-.73.13-1.43.35-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  )
}

const AGENDAS = {
  google: { nom: 'Google Agenda', icone: <Google /> },
  apple: { nom: 'Calendrier Apple', icone: <FaApple size={23} aria-hidden="true" /> },
  autre: { nom: 'Outlook ou autre', icone: <CalendarPlus size={21} strokeWidth={2.1} aria-hidden="true" /> },
}

export default function AjouterAgenda({ start, visio, numero, demande }) {
  const [proposes] = useState(() => agendasProposes(navigator.userAgent))
  // Fabriqué une fois : l'écran « c'est réservé » ne change plus d'appel.
  const [fichier] = useState(() => URL.createObjectURL(
    new Blob([fichierAgenda({ start, visio, numero, demande })], { type: 'text/calendar;charset=utf-8' }),
  ))

  return (
    <div className="da-ajouter">
      <p id="da-ajouter-titre">Ajouter à mon agenda</p>
      <ul aria-labelledby="da-ajouter-titre">
        {proposes.map((cle) => (
          <li key={cle}>
            {cle === 'google'
              ? <a href={lienGoogle({ start, visio, numero })} target="_blank" rel="noopener noreferrer">{AGENDAS.google.icone}{AGENDAS.google.nom}</a>
              : <a href={fichier} download="appel-noe-calmes.ics">{AGENDAS[cle].icone}{AGENDAS[cle].nom}</a>}
          </li>
        ))}
      </ul>
    </div>
  )
}
