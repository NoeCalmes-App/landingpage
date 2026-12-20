// « MON HISTOIRE » (/mon-histoire), créée le 16/12/2026.
//
// Une page À PART, et surtout PAS une page de blog (Noé, 17 h 55 : « j'ai jamais demandé un mode blog », « c'est mon
// histoire ») : ni fil d'Ariane, ni « Voir mes réalisations », ni liste de profils, ni résumé. On y arrive par le
// bouton « Voir mon histoire » du bas de l'accueil. Cinq moments de sa vie, puis UN bouton : lui parler.
//
// Le texte est son « WHO » validé le même jour (module Branding) et ses stories Canva, à la première personne, écrit
// pour quelqu'un qui n'est PAS technique (sa cible) : « elles marchent » et « elles rapportent » ne sont jamais
// confondus, aucun mot de métier. « 20 % » est SON avis (« Pour moi »), jamais un fait. Le million est dit sans parler
// d'argent (non tranché). Les sites et les logiciels n'y sont pas : on passe des études aux applications.
//
// EN LIGNE depuis le 16/12/2026 (Noé, 18 h 06 : « parfait, commit, push tout »). La page est déclarée dans
// scripts/generate-routes.js (texte pour les robots, lu d'ici ; sitemap ; lien depuis le pré-rendu de l'accueil). Son
// titre et sa description vivent ICI, dans `appliquerMeta`, entre guillemets doubles : le script les lit, il ne les
// redéfinit pas.
//
// ⚠️ RESTE À FAIRE : les photos sont des captures de son Canva, à remplacer par les fichiers d'origine ; et « D'où je
// viens » de /a-propos raconte encore l'ancienne histoire (300 000 utilisateurs), à accorder avec celle-ci.
import { useEffect } from 'react'
import { appliquerMeta, retirerPrerender } from './seo.js'
import { EnteteSeo } from './PagesSeo.jsx'
import { MessageCircle } from 'lucide-react'
import './mon-histoire.css'

const P = '/assets/images/profile/'
const ECRANS = [
  { src: '/assets/images/apps/captures/wakeup-alarme.webp', alt: "L'application Wake Up Alarme" },
  { src: '/assets/images/apps/captures/bailora-accueil.webp', alt: "L'application Bailora" },
  { src: '/assets/images/apps/captures/plouff-habitudes.webp', alt: "L'application Plouff Habitudes" },
]
const RESTE = ['Comprendre tout de suite à quoi ça sert', 'Le bon moment pour payer', "L'envie de revenir", 'Beau et simple']

export default function PageMonHistoire({ onAccueil, onBookCall }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/mon-histoire',
      title: "Mon histoire | Noé Calmes",
      description: "Tout petit, je me passionne pour l'informatique. Des applications qui marchent mais ne rapportent rien, un déclic, et ce que je fais aujourd'hui.",
    })
  }, [])

  return (
    <div className="min-h-screen bg-surface">
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="mh">
        {/* 1. TOUT PETIT : la page s'ouvre sur lui, enfant, devant un écran. */}
        <section className="mh-rang mh-debut">
          <div>
            <p className="mh-mot">Mon histoire</p>
            <h1>Tout petit, je me passionne pour <span>l'informatique.</span></h1>
            <p>Je grandis à Millau, en pleine campagne. Là‑bas, il n'y a pas grand‑chose à faire. Moi, je passe mon temps devant un écran, à comprendre comment tout ça fonctionne.</p>
          </div>
          <figure className="mh-moi">
            <img src={`${P}noe-enfant-moi.webp`} alt="Noé enfant, devant deux ordinateurs" width="1078" height="1034" />
            <figcaption>Moi c'est Noé</figcaption>
            <svg viewBox="0 0 100 112" fill="none" aria-hidden="true"><path d="M4 10 C55 -2 92 38 58 100" /><path d="M80.2 86.5 L58 100 L57.4 74" /></svg>
          </figure>
        </section>

        {/* 2. À 18 ANS */}
        <section className="mh-rang mh-inverse">
          <div>
            <p className="mh-mot">À 18 ans</p>
            <h2>J'en fais mon métier.</h2>
            <p>Trois ans d'études d'informatique. C'est là que je découvre la création d'applications&nbsp;: coup de cœur.</p>
            <p>Diplôme en poche, je décroche mon premier travail en entreprise.</p>
          </div>
          <img className="mh-photo" src={`${P}noe-etudes.webp`} alt="Un écran de travail, dans une salle de cours" width="1040" height="780" loading="lazy" />
        </section>

        {/* 3. MES PREMIÈRES APPLICATIONS : le moment où tout bascule, sur fond sombre, en grand. */}
        <section className="mh-nuit">
          <p className="mh-mot">Mes premières applications</p>
          <h2>Elles marchent.<br /><span>Mais elles ne rapportent rien.</span></h2>
          <p>Je crée ma première application. Puis une deuxième. Puis d'autres. Techniquement, tout est bon&nbsp;: pas une panne, pas un bug. Mais elles ne rapportent pas d'argent.</p>
          <p>J'investis même dans la publicité pour les faire connaître. Sans résultat.</p>
          <p className="mh-phrase">Une application qui marche n'est pas une application qui rapporte.</p>
        </section>

        {/* 4. LE DÉCLIC : son « 20 % », montré plutôt qu'expliqué. */}
        <section className="mh-rang">
          <div>
            <p className="mh-mot">Le déclic</p>
            <h2>Pour moi, le code, c'est 20&nbsp;% du succès.</h2>
            <p>Le reste n'a rien de technique. C'est ce que vit la personne qui ouvre l'application.</p>
            <p>Alors je me forme au design, avec une seule question en tête&nbsp;: pourquoi certaines applications rapportent beaucoup, et d'autres rien&nbsp;?</p>
          </div>
          <div className="mh-part" role="img" aria-label="Le code compte pour 20 % du succès d'une application, tout le reste pour 80 %">
            <div className="mh-barre"><span>Le code</span><span>Tout le reste</span></div>
            <div className="mh-chiffres"><strong>20&nbsp;%</strong><strong>80&nbsp;%</strong></div>
            <ul>{RESTE.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </section>

        {/* 5. LE MILLION (Noé, 18 h 03 : « après le déclic, je crée une app à plus d'un million »). Le chiffre en
            grand, sans nom ni icône, sans parler d'argent. */}
        <section className="mh-million">
          <p className="mh-mot">Après le déclic</p>
          <h2><strong>+1 million</strong>de téléchargements</h2>
          <p>Je conçois la première version d'une application. Elle dépasse aujourd'hui 1&nbsp;million de téléchargements.</p>
        </section>

        {/* 6. AUJOURD'HUI : ses vraies applications, pas une photo de plus. Deux questions que sa cible comprend
            (« à quel moment », c'est à lui de le savoir, pas au client). */}
        <section className="mh-rang mh-inverse">
          <div>
            <p className="mh-mot">Aujourd'hui</p>
            <h2>Je continue à créer des applications qui rapportent.</h2>
            <p>Avant la première ligne de code, je réponds avec toi à deux questions&nbsp;: qui est ton client idéal&nbsp;? Et pour quoi est‑il prêt à payer&nbsp;?</p>
          </div>
          <div className="mh-ecrans">
            {ECRANS.map((e) => <img key={e.src} src={e.src} alt={e.alt} width="660" height="1431" loading="lazy" />)}
          </div>
        </section>

        {/* LA FIN : une seule chose à faire, lui parler. */}
        <section className="mh-fin">
          <h2>Et toi, c'est quoi ton idée&nbsp;?</h2>
          <p>30&nbsp;minutes au téléphone ou en visio. Je te donne mes conseils et une fourchette de prix.</p>
          <button type="button" onClick={onBookCall}><MessageCircle size={19} strokeWidth={2.2} aria-hidden="true" />Discuter avec Noé</button>
        </section>
      </main>
    </div>
  )
}
