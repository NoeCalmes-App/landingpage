import { useState } from 'react'
import { Mail, Check } from 'lucide-react'
import { lienInterne } from './seo.js'

// LA NEWSLETTER DU BLOG (Noé, 20/12/2026), en bas de chaque article, et nulle part ailleurs.
// L'inscription crée une fiche dans Nowork avec le badge « Newsletter » (nowork/functions/newsletter/) ; Noé envoie
// depuis Emailing, liste « Newsletter ». Le désabonnement se fait depuis chaque email et retire le badge.
//
// La promesse est celle de Noé : un email par mois, des conseils pour une application qui a du sens et qui rapporte
// vraiment, sans texte « bateau ». Elle est écrite UNE fois, sous le bouton (CONSENTEMENT).
// ⚠️ CONSENTEMENT est copié mot pour mot dans nowork/functions/newsletter/coeur.cjs, qui le garde sur la fiche
// comme preuve de l'accord. Un test de Nowork vérifie que les deux sont identiques : changer l'un, c'est changer
// l'autre.
const CONSENTEMENT = "Un email par mois : mes conseils pour créer une application qui a du sens, et qui rapporte vraiment. Désinscription en un clic, depuis chaque email."

// L'adresse publique de la fonction. En local, `VITE_NEWSLETTER_URL` (dans .env.local) peut viser le banc
// d'essai de Nowork pour tester sans écrire dans la vraie base.
const URL_INSCRIPTION = import.meta.env.VITE_NEWSLETTER_URL
  || 'https://europe-west1-devis-app-8e216.cloudfunctions.net/inscriptionNewsletter'

const MESSAGES = {
  deja: 'Tu es déjà inscrit. Rien à faire, le prochain email arrive.',
  limite: "Trop d'essais aujourd'hui depuis ta connexion. Réessaie demain.",
  erreur: "Ça n'a pas marché. Vérifie ton adresse, ou réessaie dans un instant.",
}

export default function NewsletterBlog() {
  const [prenom, setPrenom] = useState('')
  const [email, setEmail] = useState('')
  const [piege, setPiege] = useState('')
  const [etat, setEtat] = useState('libre') // libre | envoi | ok | deja | limite | erreur

  const envoyer = async (e) => {
    e.preventDefault()
    if (etat === 'envoi') return
    setEtat('envoi')
    try {
      const reponse = await fetch(URL_INSCRIPTION, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, prenom, page: window.location.pathname, site: piege }),
      })
      if (reponse.status === 429) return setEtat('limite')
      if (!reponse.ok) return setEtat('erreur')
      const donnees = await reponse.json().catch(() => ({}))
      setEtat(donnees.statut === 'deja' ? 'deja' : 'ok')
    } catch {
      setEtat('erreur')
    }
  }

  const fini = etat === 'ok' || etat === 'deja'

  return (
    <section aria-label="Newsletter" className="mt-12 rounded-[18px] border border-brand-pale bg-brand-wash p-6 md:p-8">
      <p className="flex items-center gap-2 text-brand text-[0.72rem] font-bold uppercase tracking-[0.14em] mb-2.5">
        <Mail size={14} strokeWidth={2.4} aria-hidden="true" />
        La newsletter
      </p>
      <h2 className="font-heading text-text text-[1.2rem] md:text-[1.4rem] font-extrabold tracking-tight leading-snug mb-5 text-balance">
        Ce que je vois sur mes projets, pas ce qu'on lit partout.
      </h2>

      {fini ? (
        <p className="flex items-start gap-2.5 text-text text-[0.95rem] font-semibold" role="status">
          <Check size={20} strokeWidth={2.6} className="text-green-text shrink-0 mt-0.5" aria-hidden="true" />
          {etat === 'deja' ? MESSAGES.deja : `C'est noté${prenom.trim() ? `, ${prenom.trim()}` : ''}. Le prochain email arrive dans ta boîte.`}
        </p>
      ) : (
        <form onSubmit={envoyer} className="flex flex-col gap-2.5">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <label className="sr-only" htmlFor="nl-prenom">Ton prénom (facultatif)</label>
            <input
              id="nl-prenom" type="text" autoComplete="given-name" maxLength={50}
              placeholder="Ton prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)}
              className="sm:w-40 min-w-0 rounded-full border border-[#d9dcf5] bg-white px-4 py-3 text-[0.95rem] text-text placeholder:text-[#8a94a6] outline-none focus:border-brand"
            />
            <label className="sr-only" htmlFor="nl-email">Ton adresse email</label>
            <input
              id="nl-email" type="email" required autoComplete="email" maxLength={254}
              placeholder="Ton email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="flex-1 min-w-0 rounded-full border border-[#d9dcf5] bg-white px-4 py-3 text-[0.95rem] text-text placeholder:text-[#8a94a6] outline-none focus:border-brand"
            />
            {/* Piège à robots : invisible, un humain ne le remplit jamais. */}
            <input
              type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true"
              value={piege} onChange={(e) => setPiege(e.target.value)}
              className="absolute -left-[9999px] w-px h-px opacity-0"
            />
            <button
              type="submit" disabled={etat === 'envoi'}
              className="shrink-0 rounded-full bg-[#0e1c3f] text-white font-semibold text-[0.95rem] px-6 py-3 cursor-pointer hover:bg-black transition-colors disabled:opacity-60 disabled:cursor-wait"
            >
              {etat === 'envoi' ? 'Un instant…' : "Je m'inscris"}
            </button>
          </div>
          {(etat === 'limite' || etat === 'erreur') && (
            <p className="text-red-text text-[0.85rem] font-medium" role="alert">{MESSAGES[etat]}</p>
          )}
        </form>
      )}

      <p className="mt-3.5 text-[#5b6778] text-[0.8rem] leading-relaxed">
        {CONSENTEMENT}{' '}
        <a href={lienInterne('/privacy')} className="underline underline-offset-2 hover:text-brand">Tes données</a>
      </p>
    </section>
  )
}
