// Pages SEO autonomes : /expertise, /creation-application-mobile, /faq.
//
// POURQUOI CES PAGES EXISTENT (20/08/2026)
//
// Ces trois URLs etaient dans le sitemap depuis des mois, mais elles ne
// servaient PAS de page : elles rendaient la page d'accueil entiere puis
// faisaient defiler jusqu'a une section. Verifie en direct sur `/expertise/` :
// 599 mots strictement identiques a la home, seuls le title et la description
// changeaient. Pour Google c'est du contenu duplique : il choisit une URL,
// ignore les autres, et aucune ne se positionne sur son propre sujet.
//
// Elles ont maintenant un contenu unique, un seul <h1>, un maillage sortant et
// leurs propres donnees structurees. La navigation de la home continue de
// faire defiler vers ses sections, mais via une ancre (`/#etapes-et-tarif`) et non plus
// en poussant ces URLs : le visuel de la landing est inchange.

import { useEffect } from 'react'
import { lienInterne, appliquerMeta, retirerPrerender } from './seo.js'
import { AppelFlottant } from './BlogVisuel.jsx'
import { ResumerAvecIA, RetourEnHaut } from './BlogUI.jsx'
import { AvisClients } from './AvisClients.jsx'

const mePhoto = '/assets/images/profile/me.webp'

import { FAQ_ITEMS } from './faqItems.js'
export { FAQ_ITEMS }

// ─── Briques partagees ───────────────────────────────────────────────────────

export // L'en-tête porte aussi le bouton d'appel flottant et la fenêtre au défilement (20/12/2026), les mêmes que sur le
// blog : chaque page d'offre les a sans rien ajouter.
function EnteteSeo({ onAccueil, onBookCall }) {
  return (
    <>
    <AppelFlottant onBookCall={onBookCall} />
    <nav className="fixed inset-x-0 top-2.5 md:top-4.5 z-50 flex justify-center px-4 md:px-6">
      <div className="w-full max-w-230">
        <div className="backdrop-blur-md border border-[#70707029] shadow-[0_1px_3px_#00000017] rounded-[40px] bg-[#fffefceb]">
          <div className="flex items-center justify-center min-[480px]:justify-between h-20 px-5 md:px-7">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); onAccueil() }}
              className="flex items-center gap-3 text-left cursor-pointer min-w-0"
            >
              <img src={mePhoto} alt="Noé Calmes" width="44" height="44" className="h-11 w-11 rounded-full object-cover shrink-0" />
              <span className="flex flex-col min-w-0">
                <span className="text-text font-bold text-lg md:text-1xl leading-tight tracking-tight truncate" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Noé Calmes
                </span>
                <span className="text-grey text-xs md:text-md leading-tight font-normal truncate">
                  Expert en applications mobiles & web
                </span>
              </span>
            </a>
            <button
              onClick={onBookCall}
              className="hidden sm:inline-block bg-[#131313] text-white text-md font-medium px-8 py-3 rounded-full hover:bg-black transition-colors cursor-pointer"
            >
              J'ai une idée
            </button>
          </div>
        </div>
      </div>
    </nav>
    </>
  )
}

// Fil d'Ariane visible. Il double le BreadcrumbList en JSON-LD et donne surtout
// un lien remontant vers l'accueil sur chaque page.
function FilAriane({ courant, onAccueil }) {
  return (
    <nav aria-label="Fil d'Ariane" className="text-[0.82rem] text-grey mb-5">
      <a href="/" onClick={(e) => { e.preventDefault(); onAccueil() }} className="text-brand hover:underline">Accueil</a>
      <span className="mx-2">/</span>
      <span>{courant}</span>
    </nav>
  )
}

// Noé, 20/12/2026 : « Tester mon idée en 2 min », on l'enlève de partout. Un seul bouton : l'appel.
function BlocAudit({ onBookCall, titre, texte }) {
  return (
    <div className="mt-14 p-7 md:p-8 bg-card border border-card-border rounded-[15px] text-center">
      <h2 className="font-heading text-text text-lg md:text-xl font-bold mb-3">{titre}</h2>
      <p className="text-grey text-[0.93rem] mb-5 max-w-130 mx-auto">{texte}</p>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <button
          onClick={onBookCall}
          className="inline-flex justify-center items-center gap-2.5 bg-brand text-surface font-semibold text-[0.95rem] px-7 py-3.5 rounded-full cursor-pointer"
        >
          Réserver mon appel gratuit
        </button>
      </div>
    </div>
  )
}

// Hub de maillage interne, present au bas de chaque page SEO.
// C'est lui qui relie les pages service entre elles et au cluster du blog :
// sans ce bloc, /expertise et /creation-application-mobile n'auraient aucun
// lien sortant vers le contenu.
const LIENS_MAILLAGE = [
  { href: '/expertise', titre: 'Concevoir une application qui rapporte', texte: "Ce que je fais qu'un développeur ne fait pas, et les preuves derrière." },
  { href: '/creation-application-mobile', titre: 'Ma méthode, étape par étape', texte: 'Du cadrage du modèle économique au lancement sur les stores.' },
  { href: '/application-mobile-sur-mesure', titre: 'Application sur mesure : prix, délai, devis', texte: 'Autour de 10 000 €, un prix fixe écrit dans le devis, en ligne en 2 mois environ.' },
  { href: '/application-web-sur-mesure', titre: 'Application web sur mesure : prix, délai, devis', texte: 'Un logiciel pour ton activité, ouvert dans le navigateur, prêt en 1 mois environ, sans commission de store.' },
  { href: '/second-avis-devis-application-mobile', titre: 'Un second avis sur ton devis', texte: 'Tu as reçu un devis pour ton application ? 30 minutes gratuites pour savoir ce qu\'il couvre et ce qui manque.' },
  { href: '/refonte-application-mobile', titre: 'Refonte ou reprise d\'une application existante', texte: 'Un audit court qui tranche, puis reprise ou refonte à tarif fixe, en gardant tes utilisateurs et leurs comptes.' },
  { href: '/refonte-application-web', titre: 'Refonte d\'une application web ou d\'un logiciel métier', texte: 'Un outil qui ralentit ton équipe : audit court, puis refonte à prix fixe, en gardant tes données et tes comptes.' },
  { href: '/projets', titre: 'Les applications que j\'ai conçues', texte: '+1 million de téléchargements, +20 applications publiées.' },
  { href: '/faq', titre: 'Questions fréquentes', texte: 'Budget, délai, reprise, stores, ce qui se passe après la mise en ligne.' },
  { href: '/a-propos', titre: 'Qui je suis', texte: 'Mon parcours, mes preuves, et la façon dont je travaille avec toi.' },
  { href: '/blog/rentabiliser-application-mobile', titre: 'Comment rentabiliser une application mobile', texte: 'Le guide de fond sur les modèles de revenus et la conversion.' },
  { href: '/blog/combien-coute-application-mobile', titre: 'Combien coûte une application mobile', texte: 'Ce qui fait le prix, et ce que le devis ne dit pas.' },
]

function MaillageInterne({ exclure = [], onNaviguer }) {
  const liens = LIENS_MAILLAGE.filter((l) => !exclure.includes(l.href))
  return (
    <nav aria-label="Pages liées" className="mt-14 pt-10 border-t border-card-border">
      <h2 className="font-heading text-text text-lg md:text-xl font-bold mb-5">Pour aller plus loin</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {liens.map((l) => (
          <li key={l.href}>
            <a
              href={lienInterne(l.href)}
              onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer(l.href) } }}
              className="group block h-full bg-card border border-card-border rounded-[15px] p-5 transition-colors hover:border-brand/40"
            >
              <span className="block font-heading text-text text-[0.98rem] font-bold leading-snug mb-1.5 group-hover:text-brand transition-colors">
                {l.titre}
              </span>
              <span className="block text-grey text-[0.85rem] leading-relaxed">{l.texte}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Coquille({ children }) {
  return (
    <div className="min-h-screen bg-surface">
      {children}
    </div>
  )
}

// Styles de corps de page, alignes sur ceux du blog (classe `prose-blog`).
function Corps({ children }) {
  return (
    <div className="prose-blog text-text text-[0.95rem] md:text-base leading-relaxed">
      {children}
    </div>
  )
}

// ─── /a-propos ───────────────────────────────────────────────────────────────
//
// Page d'identite, ajoutee le 09/11/2026. Google et les moteurs de reponse
// cherchent une page qui dit qui est la personne derriere le site, avec ses
// preuves et ses profils : c'est elle qui relie l'entite « Noe Calmes » (fiche
// Person, sameAs) a un parcours verifiable. Les liens de profils ci-dessous
// doivent rester alignes sur le sameAs de index.html.

const PROFILS = [
  { nom: 'LinkedIn', url: 'https://www.linkedin.com/in/noecalmes-app/' },
  { nom: 'Trustpilot', url: 'https://fr.trustpilot.com/review/noecalmes.fr' },
  { nom: 'Fiche Google', url: 'https://maps.google.com/?cid=6454620900217807874' },
  { nom: 'Journal du Net (chroniques)', url: 'https://www.journaldunet.com/account/noe-calmes-243620' },
  { nom: 'Malt', url: 'https://www.malt.fr/profile/noecalmes' },
  { nom: 'Sortlist', url: 'https://www.sortlist.fr/agency/noe-calmes' },
  { nom: 'Codeur.com', url: 'https://www.codeur.com/-noecu9om' },
  { nom: 'GitHub', url: 'https://github.com/noecalms' },
  { nom: 'Flutter Pro', url: 'https://flutterpro.dev/noecalmes' },
  { nom: 'Instagram', url: 'https://www.instagram.com/noecalmes.app/' },
]

export function PageAPropos({ onAccueil, onBookCall, onAuditApp, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/a-propos',
      title: "Qui je suis, applications mobiles et web | Noé Calmes",
      description: "Mon parcours, mes preuves et ma façon de travailler : plus de 20 applications, 1,3 million de téléchargements, des applications mobiles et web.",
    })
  }, [])

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Qui je suis" onAccueil={onAccueil} />

        <div className="flex items-center gap-4 mb-6">
          <img src={mePhoto} alt="Noé Calmes" width="72" height="72" className="w-18 h-18 rounded-full object-cover" />
          <p className="text-grey text-[0.9rem] leading-snug m-0"><strong className="text-text">Noé Calmes</strong><br />Applications mobiles et web, près de Toulouse</p>
        </div>

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Qui je suis, et pourquoi je conçois des applications qui rapportent
        </h1>

        <Corps>
          <p>Je m'appelle Noé Calmes. J'aide les professionnels qui ont déjà leur activité et leurs clients à lancer l'application de leur métier, mobile ou web, sans avoir à s'occuper de la technique. Je m'occupe de tout, de la stratégie à la mise en ligne, et je suis le seul interlocuteur du projet.</p>

          <h2>D'où je viens</h2>
          <p>Je suis développeur de formation : un bachelor de développeur web et mobile, en trois ans. C'est là que j'ai appris à construire une application. Ce n'est pas là que j'ai appris à en faire une qui rapporte. Ça, je l'ai appris sur le terrain, application après application.</p>
          <p>La leçon qui a tout changé est une application dont j'ai conçu la première version pour ses créateurs, et elle a dépassé 300 000 utilisateurs. Mais elle ne rapportait presque rien, parce que personne, moi compris, n'avait décidé au départ à quel moment elle demanderait à être payée. Depuis, je ne commence plus un projet sans savoir où et quand l'utilisateur sort sa carte.</p>
          <p>Et je teste ce que je conseille sur mes propres applications, avec mon propre argent : Wake Up Alarme, le réveil qu'on ne peut pas éteindre sans se lever, et Plouff Habitudes, sortie du design au lancement en 30 jours. Toutes les deux sont en ligne sur l'App Store et Google Play, sur abonnement.</p>

          <h2>Ce que je fais qu'un développeur ne fait pas</h2>
          <p>Un développeur code ce que tu lui demandes. Moi, je commence par ce qui décide du revenu : qui paie, pour quoi, et à quel moment. Je choisis avec toi le bon support, une application mobile pour le grand public qui l'ouvre chaque jour, une application web pour un outil professionnel. Puis je conçois le parcours, le design, et seulement ensuite le développement.</p>

          <h2>Les preuves</h2>
          <ul>
            <li><strong>Plus de 20 applications</strong> conçues et publiées, les miennes et celles de mes clients.</li>
            <li><strong>1,3 million de téléchargements</strong> cumulés.</li>
            <li><strong>Plus de 1&nbsp;million de téléchargements</strong> pour une application dont j'ai conçu la première version.</li>
            <li>Des applications récentes en ligne : SmoothRide, une navigation GPS qui évite les dos-d'âne avec CarPlay et Android Auto, et Bailora, la gestion locative sur téléphone.</li>
          </ul>
          <p>Le détail de chaque projet est dans <a href="/projets/">mes réalisations</a>, et les chiffres, avec ce qu'ils mesurent vraiment, dans <a href="/blog/ce-que-j-ai-appris-20-applications/">ce que j'ai appris en publiant plus de 20 applications</a>.</p>
        </Corps>

        <a href={lienInterne('/projets')} onClick={(e) => { e.preventDefault(); onNaviguer('/projets') }} className="mt-6 inline-flex items-center gap-2 bg-[#131313] text-white font-semibold text-[0.95rem] px-6 py-3 rounded-full hover:bg-black transition-colors">
          Voir mes réalisations &rarr;
        </a>

        <Corps>

          <h2>Comment on travaille ensemble</h2>
          <ul>
            <li><strong>Un seul interlocuteur</strong> : moi, du premier appel à la mise en ligne.</li>
            <li><strong>Tu sais tout avant de signer</strong> : ton cahier des charges, avec tout ce qui sera fait, et ton prix. Ensuite, tu valides tes écrans avant que je développe.</li>
            <li><strong>Un prix fixe</strong>, écrit dans ton devis avant de commencer, autour de 10 000 € selon ton projet. Un ajout passe par un nouveau devis, que tu acceptes ou non.</li>
            <li><strong>1 à 2 mois</strong> du cadrage à la mise en ligne. Ton délai est écrit dans ton devis, à côté du prix.</li>
            <li><strong>Un seul nouveau projet par mois</strong>, pour me concentrer sur le tien.</li>
            <li><strong>Le suivi après la sortie</strong> : les corrections de bugs sont incluses pendant 30 jours après la mise en ligne. Ensuite, je reste disponible pour faire évoluer ton application.</li>
          </ul>

          <h2>Ce que je ne fais pas</h2>
          <p>Je ne fais pas venir les utilisateurs à ta place. Je conçois une application capable de transformer ceux qui arrivent en clients qui paient, et je t'aide à préparer le lancement. Mais l'audience, que ce soit tes clients actuels, ta communauté ou ta publicité, reste ton travail. Je préfère le dire avant qu'après. Et je ne te garantis pas un nombre d'utilisateurs ni un chiffre d'affaires : personne ne peut le faire sérieusement. Je m'engage sur ce qui dépend de moi.</p>

          <h2>Où me trouver</h2>
          <p>Basé près de Toulouse, je travaille à distance partout en France. Tu peux aussi vérifier qui je suis sur ces profils :</p>
          <ul>
            {PROFILS.map((p) => <li key={p.url}><a href={p.url} target="_blank" rel="noopener">{p.nom}</a></li>)}
          </ul>
        </Corps>

        <div className="mt-12">
          <h2 className="font-heading text-text text-lg md:text-xl font-bold mb-5">Ce qu'en disent mes clients</h2>
          <AvisClients />
        </div>

        <BlocAudit
          onAuditApp={onAuditApp}
          onBookCall={onBookCall}
          titre="Tu as une idée d'application ?"
          texte="Réserve un appel gratuit de 30 minutes : potentiel, budget à prévoir et délai réaliste."
        />

        <ResumerAvecIA chemin="/a-propos" titre="Qui je suis, applications mobiles et web" />

        <MaillageInterne exclure={['/a-propos']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /expertise ──────────────────────────────────────────────────────────────

export function PageExpertise({ onAccueil, onBookCall, onAuditApp, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/expertise',
      title: "Concevoir une application mobile qui rapporte | Noé Calmes",
      description: "Je ne fais pas que développer ton application : je la conçois pour qu'elle génère des revenus. Stratégie, modèle économique, design et développement.",
    })
  }, [])

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Concevoir une application qui rapporte" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Concevoir une application mobile qui génère des revenus
        </h1>

        <Corps>
          <p>La plupart des applications ne rapportent rien. Ce n'est presque jamais un problème de code : elles sont bien développées, elles fonctionnent, elles sont en ligne. Elles n'ont simplement jamais été pensées pour encaisser quoi que ce soit.</p>
          <p>Je m'appelle Noé Calmes, je suis expert en applications mobiles et web. J'ai publié plus de 20 applications sur l'App Store et Google Play, et j'ai conçu la première version d'une application qui dépasse aujourd'hui <strong>1&nbsp;million de téléchargements</strong>. Mon métier ne s'arrête pas au développement : je conçois ton application comme un actif, pas comme une livraison technique.</p>

          <h2>Ce que je fais qu'un développeur ne fait pas</h2>
          <p>Un développeur exécute ce que tu lui demandes. C'est utile quand tu sais déjà exactement quoi demander. Le problème, c'est que la question qui décide des revenus se pose avant : qu'est-ce qui sera payant, pourquoi quelqu'un accepterait de payer, et à quel moment il comprend que ça vaut le coup.</p>
          <p>Mon travail commence là. Concrètement, je prends en charge trois choses :</p>
          <ul>
            <li><strong>La stratégie</strong> : je cadre le besoin, je définis la première version et j'arbitre ce qui est utile ou non. Beaucoup de projets échouent parce qu'ils développent trop, pas parce qu'ils développent mal.</li>
            <li><strong>Le design</strong> : ton application est pensée pour ses utilisateurs et pour les amener à la valeur vite. Un écran qui existe ne sert à rien si personne ne l'atteint.</li>
            <li><strong>Le développement</strong> : du code propre et maintenable, une seule base pour iOS et Android, prêt à évoluer sans repartir de zéro dans six mois.</li>
          </ul>

          <h2>Ce qui fait réellement qu'une application rapporte</h2>
          <p>Il n'y a pas de secret, il y a des décisions. Elles ne sont ni techniques ni mystérieuses, elles sont simplement rarement prises au bon moment :</p>
          <ul>
            <li><strong>Le modèle économique décidé avant le code</strong> : abonnement, freemium, achat intégré ou commission. Ce choix détermine l'architecture et les écrans, il ne se rajoute pas à la fin.</li>
            <li><strong>Le moment de valeur atteint vite</strong> : la seconde où l'utilisateur comprend à quoi sert ton application. S'il ne l'atteint jamais, aucune offre ne le convaincra.</li>
            <li><strong>L'offre placée au bon endroit</strong> : l'écran qui propose de payer arrive après la valeur, pas avant. Mal placé, il fait fuir. Bien placé, il transforme un curieux en client.</li>
            <li><strong>Une raison de revenir</strong> : un revenu récurrent suppose une valeur qui se renouvelle. Si ton application est consommée une seule fois, l'abonnement ne tiendra pas.</li>
          </ul>
          <p>Tu n'as pas besoin de maîtriser ces leviers. C'est précisément pour ça que tu fais appel à un expert. Si tu veux le détail, j'ai écrit un guide de fond sur <a href={lienInterne('/blog/rentabiliser-application-mobile')} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer('/blog/rentabiliser-application-mobile') } }}>comment rentabiliser une application mobile</a>.</p>

          <h2>Les preuves</h2>
          <ul>
            <li><strong>+1 million de téléchargements</strong> pour une application dont j'ai conçu la première version, sur iOS et Android.</li>
            <li><strong>Plus de 20 applications</strong> publiées sur l'App Store et Google Play.</li>
            <li><strong>Mes propres applications</strong> en production, donc une vision de l'usage réel et pas seulement de la commande client.</li>
          </ul>

          <h2>Expert indépendant, agence ou intelligence artificielle</h2>
          <p>Une agence te livre une application et passe au projet suivant. Tu parles à un chef de projet, rarement à la personne qui conçoit, et le budget tourne plutôt entre 30 000 et 60 000 €. De mon côté il y a un seul interlocuteur, joignable directement 6j/7, et un prix fixe écrit avant de commencer, autour de 10 000 €.</p>
          <p>Quant à l'intelligence artificielle, je l'utilise moi-même. Aujourd'hui, tout le monde peut écrire du code avec une IA. Ce qui fait qu'une application marche, ce n'est pas le code : c'est que ses utilisateurs restent, reviennent et paient chaque mois. L'IA ne décide pas ce qui est payant, ni où placer l'offre, ni à quel prix, ni pourquoi quelqu'un reviendrait demain. Elle te permet surtout d'arriver plus vite à une application qui ne rapporte rien. C'est développé dans <a href={lienInterne('/blog/creer-application-avec-ia')} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer('/blog/creer-application-avec-ia') } }}>créer une application avec l'IA</a>.</p>

          <h2>Les trois situations dans lesquelles j'interviens</h2>
          <ul>
            <li><strong>Créer</strong> une application à partir d'une idée, avec une première version pensée business.</li>
            <li><strong>Reprendre</strong> une application existante, instable ou abandonnée, et la remettre sur de bonnes bases.</li>
            <li><strong>Faire évoluer</strong> une application déjà en ligne, sans casser ce qui fonctionne.</li>
          </ul>
        </Corps>

        <BlocAudit
          onAuditApp={onAuditApp}
          onBookCall={onBookCall}
          titre="Ton idée peut-elle générer des revenus ?"
          texte="Réserve un appel gratuit de 30 minutes : potentiel, budget à prévoir et délai réaliste."
        />

        <ResumerAvecIA chemin="/expertise" titre="Concevoir une application mobile qui génère des revenus" />

        <MaillageInterne exclure={['/expertise']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /creation-application-mobile ────────────────────────────────────────────

const ETAPES = [
  {
    n: '01',
    titre: 'Cadrage : on décide ce qui rapporte avant de coder',
    texte: "On part de ton activité et de ta cible, pas d'une liste de fonctionnalités. On définit ce que l'application doit produire (un abonnement, une réservation, une vente, des leads), puis on arbitre le périmètre de la première version. C'est l'étape qui évite de payer pour des écrans que personne n'utilisera.",
  },
  {
    n: '02',
    titre: 'Conception : le parcours qui mène à la valeur, puis à l\'achat',
    texte: "Tu vois et tu valides les écrans de ton application avant que la moindre ligne de code soit écrite. On dessine le chemin le plus court entre l'ouverture et le moment où l'utilisateur comprend l'intérêt, puis l'endroit où l'offre payante a du sens. Rien n'est validé au feeling, tout se discute sur écran.",
  },
  {
    n: '03',
    titre: 'Développement : une base propre pour iOS et Android',
    texte: "Une seule base de code pour les deux plateformes, écrite pour être maintenue et reprise. Tu as des points réguliers et des versions testables, pas un tunnel de plusieurs semaines pendant lequel tu n'as aucune visibilité.",
  },
  {
    n: '04',
    titre: 'Lancement : en ligne, là où tes utilisateurs sont',
    texte: "Pour une application mobile, je m'occupe de la publication, des fiches store et des allers-retours de validation, qui sont la première source de retard imprévu. Tu n'as pas à apprendre les règles d'Apple et de Google. Pour une application web, il n'y a personne à qui demander la permission : nom de domaine, hébergement, mise en ligne le jour où on veut. C'est souvent deux à trois semaines de moins.",
  },
  {
    n: '05',
    titre: 'Après la mise en ligne : je ne disparais pas',
    texte: "Corrections, mises à jour, évolutions et lecture de ce qui se passe réellement dans l'application. C'est souvent là que les revenus se jouent : les premiers chiffres disent ce qu'il faut ajuster, et personne ne le devine à l'avance.",
  },
]

export function PageMethode({ onAccueil, onBookCall, onAuditApp, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/creation-application-mobile',
      title: "Créer une application mobile rentable : ma méthode | Noé Calmes",
      description: "Ma méthode en 5 étapes pour créer une application mobile pensée pour rapporter : cadrage, conception, développement, lancement sur les stores et suivi.",
    })
  }, [])

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Ma méthode" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Ma méthode pour créer une application mobile qui rapporte
        </h1>

        <Corps>
          <p>Créer une application mobile n'est pas un problème technique. C'est une suite de décisions, prises dans un ordre précis, dont la plupart n'ont rien à voir avec le code. Voici comment je travaille, du premier message au suivi après la mise en ligne. Si tu cherches d'abord à comprendre les étapes elles-mêmes, avant de choisir avec qui les faire, lis <a href={lienInterne('/blog/creer-application-mobile-guide')} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer('/blog/creer-application-mobile-guide') } }}>faire développer une application mobile : les étapes, dans le bon ordre</a>.</p>
        </Corps>

        <ol className="mt-10 flex flex-col gap-4 list-none p-0">
          {ETAPES.map((e) => (
            <li key={e.n} className="bg-card border border-card-border rounded-[15px] p-6 md:p-7">
              <span className="block text-brand font-bold text-[0.8rem] tracking-widest mb-2">ÉTAPE {e.n}</span>
              <h2 className="font-heading text-text text-[1.05rem] md:text-[1.15rem] font-bold leading-snug mb-2.5">
                {e.titre}
              </h2>
              <p className="text-grey text-[0.9rem] md:text-[0.93rem] leading-relaxed">{e.texte}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Corps>
            <h2>Combien de temps, et pour quel budget</h2>
            <p>1 à 2 mois, du cadrage à la mise en ligne : environ 1 mois pour une application web, 2 mois pour une application mobile, 2 mois et demi pour les deux. Le développement ne prend pas de retard. Ce qui peut allonger, c'est ta société et la validation de tes comptes par Apple et Google : plus tu t'en occupes tôt, plus vite tu es en ligne. Ton délai est écrit dans ton devis.</p>
            <p>Côté budget, autour de 10 000 €, selon la taille et la complexité de ton projet. Le prix est fixe et écrit dans ton devis : pas de compteur qui tourne, pas de rallonge en cours de route. Un ajout passe par un nouveau devis, que tu acceptes ou non. Ce qui fait varier le prix est détaillé dans <a href={lienInterne('/blog/combien-coute-application-mobile')} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer('/blog/combien-coute-application-mobile') } }}>combien coûte une application mobile</a>.</p>

            <h2>Ce que tu dois avoir avant de me contacter</h2>
            <p>Une idée, une cible, et ton budget prêt pour la lancer. C'est tout. Pas de cahier des charges, pas de maquette, pas de vocabulaire technique : traduire une idée en périmètre, c'est justement une partie de mon travail. Si tu veux arriver avec une première lecture du potentiel, du budget et du délai, teste ton idée en deux minutes avant notre échange.</p>

            <h2>Et si ton application existe déjà</h2>
            <p>La méthode s'adapte. Pour une application instable ou abandonnée, on commence par un audit technique avant tout développement, comme décrit dans <a href={lienInterne('/blog/reprendre-application-mobile-existante')} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer('/blog/reprendre-application-mobile-existante') } }}>reprendre une application mobile existante</a>. Pour une application en ligne qui doit grandir, l'enjeu est d'ajouter sans casser, c'est le sujet de <a href={lienInterne('/blog/faire-evoluer-application-mobile')} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer('/blog/faire-evoluer-application-mobile') } }}>faire évoluer une application mobile</a>.</p>
          </Corps>
        </div>

        <BlocAudit
          onAuditApp={onAuditApp}
          onBookCall={onBookCall}
          titre="On cadre ton projet ?"
          texte="Réserve un appel gratuit de 30 minutes : potentiel, budget à prévoir et délai réaliste."
        />

        <ResumerAvecIA chemin="/creation-application-mobile" titre="Ma méthode pour créer une application mobile qui rapporte" />

        <MaillageInterne exclure={['/creation-application-mobile']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /application-mobile-sur-mesure ──────────────────────────────────────────
//
// Page commerciale, ajoutee le 16/11/2026. Search Console (28 jours au 14/11)
// montre des requetes d'acheteur sans page pour y repondre : « application
// mobile sur mesure » (31 impressions, position 41), « devis application
// mobile » (9, position 28), « conception application mobile » (59, position
// 34). Un acheteur qui tape « devis » veut le prix, le delai, la methode et un
// bouton, pas un article. Phase 0 faite : aucune page ni article ne portait
// « sur mesure » ni « devis » en titre ou en H2 ; /creation-application-mobile
// couvre la methode, pas l'offre. Les chiffres viennent de l'article prix
// (combien-coute-application-mobile) et de l'article delai : aucun chiffre neuf.

// LE PRIX : UN SEUL CHIFFRE, « autour de 10 000 € » (27/11/2026, offre du Drive « Banger offre », même règle que
// l'accueil : jamais « à partir de », jamais une fourchette, le visiteur retient le chiffre du bas). Les paliers
// d'avant (5 000 à 8 000 €, 8 000 à 12 000 €, 12 000 à 15 000 €, 15 000 à 18 000 €) sont retirés : « à partir de
// 5 000 € » attirait des personnes qui ne sont pas la cible, et a fait peur à un prospect qui l'était. Le risque
// noté le 16/11/2026 (« un chiffre publié devient un plafond ») est tenu par « selon la taille et la complexité de
// ton projet » : la fourchette se donne au premier appel, le prix fixe est écrit dans le devis.

export function PageSurMesure({ onAccueil, onBookCall, onAuditApp, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/application-mobile-sur-mesure',
      title: "Développement d'application mobile sur mesure : prix, devis",
      description: "Une application mobile conçue pour ton activité : autour de 10 000 €, un prix fixe écrit dans le devis, environ 2 mois, et des écrans validés par toi.",
    })
  }, [])

  const lien = (chemin, texte) => (
    <a href={lienInterne(chemin)} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer(chemin) } }}>{texte}</a>
  )

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Application sur mesure" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Application mobile sur mesure : prix, délai, et comment obtenir un devis
        </h1>

        <Corps>
          <p>Sur mesure, ça veut dire une application conçue pour ton activité et tes clients, pas un modèle qu'on habille à tes couleurs. Je la prends en charge de bout en bout, du cadrage à la mise en ligne, à un tarif fixe posé avant de commencer. Voici ce que ça coûte, combien de temps ça prend, et comment on arrive au devis.</p>

          <h2>Ce que « sur mesure » veut dire chez moi</h2>
          <p>Trois choses, et elles font la différence avec une application générée ou un modèle tout fait. D'abord, le modèle de revenu est décidé avant la première ligne de code : qui paie, à quel moment, pour quoi. Ensuite, le parcours est dessiné pour ton utilisateur précis, avec des maquettes que tu valides avant le développement. Enfin, le code t'appartient, il est propre et lisible, ce qui compte le jour où tu veux la faire évoluer ou la revendre. Si tu hésites avec une application louée à ton logo, je compare les deux dans {lien('/blog/application-marque-blanche-ou-sur-mesure', 'application en marque blanche ou sur mesure')}.</p>
          <p>Sur mesure ne veut pas dire mobile à tout prix. Si ton produit se sert au bureau, sur un écran, avec plusieurs profils et une administration, c'est une application web qu'il te faut, et je te le dis avant le devis : son offre est sur {lien('/application-web-sur-mesure', 'la page application web sur mesure')}. Le support se décide sur l'usage, et {lien('/quiz/application-ou-site-web', 'le test application mobile ou web')} tranche en deux minutes.</p>

          <h2>Le prix d'une application mobile sur mesure</h2>
          <p>Autour de 10 000 €, selon la taille et la complexité de ton projet. En agence, c'est plutôt 30 000 à 60 000 €, parce qu'elle fait payer une équipe, un chef de projet et des processus. Tu as ta fourchette dès le premier appel, et ton prix fixe dans ton devis, avant de signer.</p>
          <p>Le prix ne dépend presque pas de la technologie. Il dépend de ce que l'application fait : le nombre de types d'utilisateurs (tes clients seuls, ou tes clients et ton équipe), le paiement, une fonction en direct comme une messagerie, et une application web à côté pour tout gérer depuis l'ordinateur. Le détail de ce qui fait monter un devis est dans {lien('/blog/combien-coute-application-mobile', "l'article sur le prix d'une application mobile")}.</p>
          <p>Le prix est fixe : il est écrit dans le devis, et il ne bouge pas en cours de route. Un ajout passe par un nouveau devis, que tu acceptes ou non. Pas de compteur horaire. Les corrections sont incluses pendant 30 jours après la mise en ligne.</p>
          <p>Tu as déjà reçu un devis ailleurs ? Montre-le-moi pendant l'appel, je te donne {lien('/second-avis-devis-application-mobile', 'un second avis sur ton devis')}.</p>

          <h2>Le délai</h2>
          <p>Environ 2 mois pour une application mobile, du cadrage à la mise en ligne, et 2 mois et demi avec une application web à côté. Le développement ne prend pas de retard. Ce qui peut allonger, c'est ta société et la validation de tes comptes par Apple et Google : plus tu t'en occupes tôt, plus vite tu es en ligne. Une application web seule va plus vite, environ 1 mois, parce qu'il n'y a pas de validation par Apple ni par Google. Ton délai est écrit dans ton devis, à côté du prix. Le détail est dans {lien('/blog/combien-de-temps-creer-application-mobile', "combien de temps pour créer une application mobile")}.</p>

          <h2>Comment obtenir un devis</h2>
          <p>Tu n'as pas besoin de cahier des charges. Une idée, une cible et ton budget prêt suffisent, traduire l'idée en périmètre fait partie de mon travail. Voici comment ça se passe. Tu ne paies rien avant d'avoir signé ton devis.</p>
        </Corps>

        <ol className="mt-6 flex flex-col gap-4 list-none p-0">
          {[
            { n: '1', titre: 'Tu me parles de ton projet', texte: 'Tu réponds à quelques questions. Ensuite tu choisis ton créneau pour l\'appel, ou c\'est moi qui t\'appelle.' },
            { n: '2', titre: 'On s\'appelle 30 minutes', texte: 'Je te pose les questions qui comptent : qui paie, à quel moment, et si ton produit a sa place sur un téléphone ou sur un ordinateur. Tu repars avec un avis franc, même si c\'est non.' },
            { n: '3', titre: 'Tu reçois ton devis et ton cahier des charges', texte: 'Le cahier des charges dit tout ce qui sera fait. Le devis dit ton prix fixe, ton délai et ce qui est inclus après la mise en ligne. Tu paies en trois fois, et à chaque paiement tu as quelque chose de plus entre les mains.' },
            { n: '4', titre: 'Tu valides tes écrans avant que je développe', texte: 'Une fois ton devis signé, je dessine ton logo et les écrans de ton application. Tu les vois, on les ajuste, et je ne développe rien tant que tu ne les as pas validés.' },
          ].map((e) => (
            <li key={e.n} className="bg-card border border-card-border rounded-[15px] p-6 md:p-7">
              <span className="block text-brand font-bold text-[0.8rem] tracking-widest mb-2">ÉTAPE {e.n}</span>
              <h3 className="font-heading text-text text-[1.05rem] md:text-[1.15rem] font-bold leading-snug mb-2.5">{e.titre}</h3>
              <p className="text-grey text-[0.9rem] md:text-[0.93rem] leading-relaxed">{e.texte}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Corps>
            <h2>Ce que le devis comprend, et ce qu'il ne comprend pas</h2>
            <p>Il comprend le cadrage, ta charte graphique (ton logo, tes couleurs), le design des écrans, le développement pour iPhone et Android, la publication sur l'App Store et Google Play ou la mise en ligne sur ordinateur, et 30 jours de corrections. Il ne comprend pas les frais fixes qui ne dépendent pas de moi : le compte développeur Apple, l'hébergement, et les services tiers que ton application utilise. Je te les liste avant, pour qu'il n'y ait pas de surprise. Le détail est dans {lien('/blog/combien-coute-application-mobile', 'ce que le devis ne dit pas')}.</p>

            <h2>Pour qui, et pour qui pas</h2>
            <p>Pour toi si tu as déjà ton activité et tes clients, une idée d'application en rapport avec ton métier, et ton budget prêt pour la lancer. Si tu veux un résultat, sans avoir à t'occuper de la technique. Pour une entreprise qui a besoin d'un outil pour ses équipes ou ses clients, ou pour une application déjà en ligne qui doit être {lien('/blog/reprendre-application-mobile-existante', 'reprise')} ou refondue.</p>
            <p>Pas pour toi si tu cherches le prix le plus bas, si tu veux juste un développeur qui exécute tes consignes, ou si ton budget n'est pas encore prêt. Pas pour un site vitrine, que je ne fais pas. Pas pour un projet sans réponse à la question « qui paie » : dans ce cas, on commence par y répondre, et {lien('/audit-app', 'le test de ton idée')} est fait pour ça.</p>

            <h2>Pourquoi un indépendant plutôt qu'une agence</h2>
            <p>Tu parles directement à celui qui conçoit et qui construit, sans chef de projet entre nous. Pas de marge d'agence, pas de perte d'information. Plus de 20 applications publiées, dont la première version d'une application qui dépasse aujourd'hui 1&nbsp;million de téléchargements. Ma façon de travailler, étape par étape, est décrite dans {lien('/creation-application-mobile', 'ma méthode')}.</p>
          </Corps>
        </div>

        <BlocAudit
          onAuditApp={onAuditApp}
          onBookCall={onBookCall}
          titre="Tu veux un devis pour ton application ?"
          texte="Réserve ton appel gratuit de 30 minutes, tu repars avec un avis franc et une fourchette de prix."
        />

        <ResumerAvecIA chemin="/application-mobile-sur-mesure" titre="Application mobile sur mesure : prix, délai, et comment obtenir un devis" />

        <MaillageInterne exclure={['/application-mobile-sur-mesure']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /application-web-sur-mesure ─────────────────────────────────────────────
//
// Page d'offre, ajoutee le 16/11/2026, le jour de la page mobile. Le trou du
// site : la moitie de l'offre est web depuis octobre, Search Console (28 jours
// au 14/11) ne montre aucune requete web, parce qu'aucune page n'en parle.
// Phase 0 : des sections existent (article prix, article MVP, article Claude
// web), aucune page ni aucun article ne porte « application web sur mesure »
// ou « logiciel sur mesure » en titre. Chiffres : moyennes du positionnement
// (un seul prix, autour de 10 000 €, depuis le 27/11/2026 : voir la page mobile), 78 % encaisses contre
// 70 % sur un store, environ 1 mois au lieu de 2 sur mobile. Vocabulaire :
// « ordinateur » au prospect, « SaaS » une fois et accompagne, jamais « site »
// pour une application web, et on ne compare jamais le prix des deux supports.

// Le prix : un seul chiffre, comme la page mobile (27/11/2026). Les paliers d'avant (6 000 à 8 000 €, 8 000 à
// 10 000 €, 10 000 à 15 000 €, 15 000 à 18 000 €) sont retirés, la raison est au-dessus de la page mobile.

export function PageWebSurMesure({ onAccueil, onBookCall, onAuditApp, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    // Titre du 20/12/2026 (SEO du lundi) : la page sort en position 11,5 sur « SaaS sur mesure », sans clic. Le chiffre
    // et le mot tapé dans le titre ; « SaaS » entre parenthèses derrière « web » (vocabulaire, règle 6 bis). Ancien titre :
    // « Développement d'application web sur mesure : prix et devis ». Commentaire hors du bloc : le build lit title juste
    // après path. À mesurer le 18/01/2027.
    appliquerMeta({
      path: '/application-web-sur-mesure',
      title: "Application web (SaaS) sur mesure : autour de 10 000 €, 1 mois",
      description: "Développement d'une application web sur mesure pour ton activité : autour de 10 000 €, prix fixe écrit dans le devis, environ 1 mois, sans store.",
    })
  }, [])

  const lien = (chemin, texte) => (
    <a href={lienInterne(chemin)} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer(chemin) } }}>{texte}</a>
  )

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Application web sur mesure" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Application web sur mesure : prix, délai, et comment obtenir un devis
        </h1>

        <Corps>
          <p>Une application web, c'est un logiciel qu'on ouvre dans un navigateur, sur ordinateur, avec un identifiant : on s'y connecte, on y gère des comptes, on y encaisse. Un logiciel de facturation en ligne, une plateforme de réservation, un espace où tes clients suivent leur dossier. Ce qu'on appelle aussi un SaaS. Ce n'est pas un site vitrine, que je ne fais pas. Je la conçois pour ton activité, de bout en bout, à un tarif fixe posé avant de commencer.</p>

          <h2>Quand c'est une application web qu'il te faut</h2>
          <p>Le support se décide sur l'usage, pas sur la mode. C'est une application web quand ceux qui s'en servent sont des professionnels, assis devant un écran, pour des sessions longues, souvent avec plusieurs rôles : un gérant, ses salariés, ses clients. Un outil de travail ne se cherche pas dans l'App Store.</p>
          <p>Ce que ça change pour toi, concrètement :</p>
        </Corps>

        <ul className="mt-5 flex flex-col gap-3 list-none p-0">
          {[
            { t: 'Tu encaisses plus', d: 'Sans commission de store, il te reste environ 78 % du prix affiché, contre environ 70 % sur l\'App Store ou Google Play. À l\'échelle d\'un abonnement, c\'est la marge.' },
            { t: 'Tu sors plus vite', d: 'Pas de compte développeur à ouvrir, pas de validation par Apple ni par Google : la mise en ligne se fait le jour voulu, en 1 mois environ, contre 2 mois pour une application mobile.' },
            { t: 'Tu ne demandes rien à installer', d: 'Un lien, un identifiant, et ton client ou ton salarié est dedans, sur n\'importe quel ordinateur.' },
            { t: 'Et le téléphone, si besoin', d: 'Quand une partie de tes utilisateurs est debout, dehors, et a besoin de notifications, on ajoute une application mobile à côté. On en parle dès le premier appel.' },
          ].map((e) => (
            <li key={e.t} className="bg-card border border-card-border rounded-[15px] p-5 md:p-6">
              <p className="font-heading text-text text-[1rem] font-bold leading-snug mb-1.5">{e.t}</p>
              <p className="text-grey text-[0.9rem] leading-relaxed">{e.d}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Corps>
            <p>Si tu hésites entre le téléphone et l'ordinateur, {lien('/quiz/application-ou-site-web', 'le test application mobile ou web')} tranche en deux minutes, et je te donne mon avis avant le devis, gratuitement. Si ton produit est pour le grand public, sur téléphone, c'est {lien('/application-mobile-sur-mesure', "l'application mobile sur mesure")} qu'il te faut.</p>

            <h2>Le prix d'une application web sur mesure</h2>
            <p>Autour de 10 000 €, selon la taille et la complexité de ton projet. En agence, c'est plutôt 30 000 à 60 000 €. Tu as ta fourchette dès le premier appel, et ton prix fixe dans ton devis, avant de signer.</p>
            <p>Le prix ne dépend pas de la technologie. Il dépend de ce que l'application fait : le nombre de rôles, le paiement, l'espace d'administration, une connexion à un outil extérieur, et une application mobile à côté si tes clients en ont besoin sur leur téléphone.</p>
          </Corps>
        </div>

        <Corps>
          <p>Le prix est fixe, écrit dans le devis, et il ne bouge pas en cours de route. Un ajout passe par un nouveau devis, que tu acceptes ou non. Les corrections sont incluses pendant 30 jours après la mise en ligne. Ce qui fait monter un devis est détaillé dans {lien('/blog/combien-coute-application-mobile', "l'article sur le prix d'une application")}.</p>

          <h2>Le délai de développement d'une application web</h2>
          <p>Environ 1 mois du cadrage à la mise en ligne, parce qu'il n'y a ni store ni validation à attendre. Avec une application mobile à côté, compte 2 mois et demi. Le développement ne prend pas de retard : ce qui peut allonger, c'est la création de ta société si elle n'existe pas encore. Ton délai est écrit dans ton devis, à côté du prix.</p>

          <h2>Comment obtenir un devis</h2>
          <p>Tu n'as pas besoin de cahier des charges. Une idée, une cible, ce que tu veux encaisser et ton budget prêt suffisent. Tu ne paies rien avant d'avoir signé ton devis.</p>
        </Corps>

        <ol className="mt-6 flex flex-col gap-4 list-none p-0">
          {[
            { n: '1', titre: 'Tu me parles de ton projet', texte: 'Tu réponds à quelques questions. Ensuite tu choisis ton créneau pour l\'appel, ou c\'est moi qui t\'appelle.' },
            { n: '2', titre: 'On s\'appelle 30 minutes', texte: 'Je te pose les questions qui comptent : qui s\'en sert, qui paie, à quel moment, et si c\'est bien sur ordinateur que ça doit vivre. Tu repars avec un avis franc, même si c\'est non.' },
            { n: '3', titre: 'Tu reçois ton devis et ton cahier des charges', texte: 'Le cahier des charges dit tout ce qui sera fait. Le devis dit ton prix fixe, ton délai et ce qui est inclus après la mise en ligne. Tu paies en trois fois, et à chaque paiement tu as quelque chose de plus entre les mains.' },
            { n: '4', titre: 'Tu valides tes écrans avant que je développe', texte: 'Une fois ton devis signé, je dessine ton logo et les écrans de ton application. Tu les vois, on les ajuste, et je ne développe rien tant que tu ne les as pas validés.' },
          ].map((e) => (
            <li key={e.n} className="bg-card border border-card-border rounded-[15px] p-6 md:p-7">
              <span className="block text-brand font-bold text-[0.8rem] tracking-widest mb-2">ÉTAPE {e.n}</span>
              <h3 className="font-heading text-text text-[1.05rem] md:text-[1.15rem] font-bold leading-snug mb-2.5">{e.titre}</h3>
              <p className="text-grey text-[0.9rem] md:text-[0.93rem] leading-relaxed">{e.texte}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Corps>
            <h2>Ce que le devis comprend, et ce qu'il ne comprend pas</h2>
            <p>Il comprend le cadrage, ta charte graphique (ton logo, tes couleurs), le design des écrans, le développement, la mise en ligne sur ton nom de domaine, et 30 jours de corrections. Il ne comprend pas les frais fixes qui ne dépendent pas de moi : l'hébergement, le nom de domaine, et les services que ton application utilise, comme l'envoi d'emails ou le paiement par carte, qui prennent un petit pourcentage par transaction. Je te les liste avant, pour qu'il n'y ait pas de surprise.</p>

            <h2>Ce qu'un logiciel généré ne règle pas</h2>
            <p>Les outils qui génèrent une application web à partir d'une phrase vont vite, et je m'en sers moi-même pour écrire du code. Ce qu'ils ne décident pas : qui paie, à quel moment, et pourquoi il revient le mois suivant. Ils laissent aussi de côté ce qui fait qu'un logiciel tient : la mise en ligne, les comptes, la sécurité, le paiement. Si tu as déjà un prototype qui tourne, je peux le reprendre ou le refaire proprement, c'est le sujet de {lien('/blog/creer-application-web-avec-claude', "créer une application web avec Claude")}. Et si ton logiciel existe déjà mais vieillit, c'est {lien('/refonte-application-web', 'la refonte d\'application web')}.</p>

            <h2>Pour qui, et pour qui pas</h2>
            <p>Pour un professionnel qui a déjà son activité et ses clients et veut leur proposer son logiciel, une entreprise qui a besoin d'un outil pour ses équipes ou ses clients, un indépendant qui veut que ses clients suivent leur dossier en ligne. Avec un budget prêt, et une réponse à la question « qui paie ». Si cette réponse n'existe pas encore, {lien('/audit-app', 'le test de ton idée')} est fait pour la trouver.</p>
            <p>Pas pour toi si tu cherches le prix le plus bas, ou si tu veux juste un développeur qui exécute tes consignes. Pas pour un site vitrine, que je ne fais pas. Pas pour un produit grand public qui vit sur le téléphone : dans ce cas, c'est une application mobile, et je te le dirai à l'appel.</p>

            <h2>Pourquoi un indépendant plutôt qu'une agence</h2>
            <p>Tu parles directement à celui qui conçoit et qui construit, sans chef de projet entre nous. Plus de 20 applications publiées, dont la première version d'une application qui dépasse aujourd'hui 1&nbsp;million de téléchargements. Ma façon de travailler, étape par étape, est décrite dans {lien('/creation-application-mobile', 'ma méthode')}.</p>
          </Corps>
        </div>

        <BlocAudit
          onAuditApp={onAuditApp}
          onBookCall={onBookCall}
          titre="Tu veux un devis pour ton application web ?"
          texte="Réserve ton appel gratuit de 30 minutes, tu repars avec un avis franc et une fourchette de prix."
        />

        <ResumerAvecIA chemin="/application-web-sur-mesure" titre="Application web sur mesure : prix, délai, et comment obtenir un devis" />

        <MaillageInterne exclure={['/application-web-sur-mesure']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /refonte-application-mobile ─────────────────────────────────────────────
//
// Page d'offre des cas 2 et 3 du positionnement (reprendre, faire evoluer ou
// refondre), ajoutee le 23/11/2026. Search Console (28 jours au 21/11) : depuis
// l'enrichissement « refonte » de l'article evolution (16/11), les requetes
// « refonte application », « refonte applicative », « refonte application
// mobile », « quand refondre une application » font une trentaine d'impressions
// en position 22 a 86 : Google voit le sujet, aucune page de vente n'y repond.
// Slug sur « refonte » parce que c'est le mot tape (aucune requete « reprendre »).
// Une seule page pour reprise ET refonte : les deux s'adressent a quelqu'un qui
// a deja une application, et c'est l'audit qui tranche entre les deux. Phase 0 :
// les deux articles (reprendre, faire-evoluer) expliquent ; cette page vend.
// Chiffres : audit court et borne (article reprise), refonte au prix d'une
// creation (autour de 10 000 €, depuis le 27/11/2026), 1 a 2 mois, 30 jours de
// corrections. Bouton WhatsApp seul : le lecteur a deja une application, le
// test d'idee ne lui sert pas (garde-fou n°4 du runbook).

export function PageRefonte({ onAccueil, onBookCall, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/refonte-application-mobile',
      title: "Refonte d'application mobile : audit, prix, délai | Noé Calmes",
      description: "Ton application bloque, vieillit ou ne rapporte pas : un audit court, puis reprise ou refonte à tarif fixe, en gardant tes utilisateurs et leurs comptes.",
    })
  }, [])

  const lien = (chemin, texte) => (
    <a href={lienInterne(chemin)} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer(chemin) } }}>{texte}</a>
  )

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Refonte ou reprise" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Refonte ou reprise d'une application existante : audit, prix et délai
        </h1>

        <Corps>
          <p>Ton application est en ligne, mais quelque chose cloche : le développeur n'est plus là, chaque mise à jour casse autre chose, Apple menace de la retirer, ou elle a des utilisateurs et ne rapporte rien. Je reprends des applications dans cet état, et quand il le faut, je les refais. La décision entre les deux ne se prend pas sur une impression : elle se prend après un audit, sur le code réel.</p>

          <h2>Reprise ou refonte : c'est l'audit qui tranche</h2>
          <p>Une reprise, c'est continuer le code existant : on le lit, on met à jour ce qui a vieilli, on corrige ce qui est fragile, puis on avance dessus. Une refonte, c'est reconstruire : on repart du périmètre et des écrans, et l'ancien code sert au mieux de documentation.</p>
          <p>Trois signaux font pencher vers la refonte : chaque ajout coûte plus cher que le précédent, le produit a changé de cible ou de façon de gagner de l'argent, ou la première version était un prototype qui a grossi, souvent généré ou codé vite, et que plus personne ne peut lire. Si aucun des trois n'est là, on reprend. Le détail de ces trois signaux est dans {lien('/blog/faire-evoluer-application-mobile', "faire évoluer ou refondre une application mobile")}.</p>

          <h2>L'audit : court, borné, et il débouche sur un plan</h2>
          <p>Quelques jours, pas des semaines. Je lis le code, je teste l'application, je vérifie les comptes, la sécurité et l'état des dépendances. À la fin, tu as un plan d'action et un budget écrits, pas une facture ouverte. L'audit se chiffre selon la taille du projet, et il est toujours borné à l'avance. Il te faut trois choses pour le lancer : l'accès au code, aux comptes développeur Apple et Google, et à l'hébergement.</p>

          <h2>Le prix</h2>
          <p>Une reprise dépend de l'état du code, et c'est l'audit qui la chiffre. Une refonte complète se chiffre comme une création, parce que c'en est une : autour de 10&nbsp;000&nbsp;€, selon la taille et la complexité de ton application. Améliorer une partie seulement, le design ou un parcours, coûte bien moins cher. Le périmètre fait le prix, pas la technologie.</p>
          <p>La refonte a un avantage que la première version n'avait pas : tu sais ce que tes utilisateurs font vraiment. On coupe ce qu'ils n'ouvrent jamais, on garde ce qui les fait revenir, et la nouvelle version est souvent plus simple que l'ancienne. Le prix est fixe, écrit dans le devis, et les corrections sont incluses 30 jours après la mise en ligne. Ce qui fait monter un devis est détaillé dans {lien('/blog/combien-coute-application-mobile', "l'article sur le prix d'une application mobile")}.</p>

          <h2>Le délai</h2>
          <p>Pour une refonte, 1 à 2 mois du cadrage à la mise en ligne, comme une création. Pour une reprise, le délai dépend de ce que l'audit a trouvé : la remise en état d'une base saine se compte en semaines, pas en mois. Dans les deux cas, le délai est posé dans le devis avant de commencer.</p>

          <h2>Ce qu'on ne perd pas en route</h2>
        </Corps>

        <ul className="mt-5 flex flex-col gap-3 list-none p-0">
          {[
            { t: 'Tes utilisateurs', d: 'L\'ancienne version reste en ligne jusqu\'au jour où la nouvelle la remplace, sur les mêmes fiches App Store et Google Play. Tes utilisateurs font une mise à jour, pas une réinstallation.' },
            { t: 'Leurs comptes et leurs abonnements', d: 'Personne ne se réinscrit ni ne repaie. C\'est la partie la plus délicate techniquement, et celle qu\'on cadre en premier.' },
            { t: 'Ce qui marchait', d: 'Quand le socle le permet, on refond parcours par parcours, en commençant par celui qui mène au paiement, plutôt que tout d\'un coup.' },
          ].map((e) => (
            <li key={e.t} className="bg-card border border-card-border rounded-[15px] p-5 md:p-6">
              <p className="font-heading text-text text-[1rem] font-bold leading-snug mb-1.5">{e.t}</p>
              <p className="text-grey text-[0.9rem] leading-relaxed">{e.d}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Corps>
            <h2>Comment ça commence</h2>
          </Corps>
        </div>

        <ol className="mt-6 flex flex-col gap-4 list-none p-0">
          {[
            { n: '1', titre: 'Tu me parles de ton projet', texte: 'Tu réponds à quelques questions. Ensuite tu choisis ton créneau pour l\'appel, ou c\'est moi qui t\'appelle.' },
            { n: '2', titre: 'On s\'appelle 30 minutes', texte: 'Je te dis franchement ce que je vois de l\'extérieur, et ce qu\'il faut pour aller plus loin. Si je pense que ça ne vaut pas le coup, je te le dis aussi.' },
            { n: '3', titre: 'L\'audit', texte: 'Quelques jours sur le code réel, bornés et chiffrés à l\'avance. Tu reçois un plan d\'action écrit : ce qui est gardé, ce qui est corrigé, ce qui est reconstruit.' },
            { n: '4', titre: 'Le devis à tarif fixe', texte: 'Reprise ou refonte, le périmètre, le prix, le délai, et ce qui est inclus après la mise en ligne, noir sur blanc.' },
          ].map((e) => (
            <li key={e.n} className="bg-card border border-card-border rounded-[15px] p-6 md:p-7">
              <span className="block text-brand font-bold text-[0.8rem] tracking-widest mb-2">ÉTAPE {e.n}</span>
              <h3 className="font-heading text-text text-[1.05rem] md:text-[1.15rem] font-bold leading-snug mb-2.5">{e.titre}</h3>
              <p className="text-grey text-[0.9rem] md:text-[0.93rem] leading-relaxed">{e.texte}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Corps>
            <h2>Pour qui, et pour qui pas</h2>
            <p>Pour une application en ligne dont le développeur ou l'agence n'est plus là, une application qui a des utilisateurs mais qui ne rapporte pas, une application que les stores menacent de retirer, ou un prototype généré qui a grossi et que personne ne peut plus faire évoluer. Mobile d'abord, c'est là que j'ai mes preuves. Pour un logiciel métier ou une application web, c'est {lien('/refonte-application-web', 'la refonte d\'application web')}.</p>
            <p>Pas pour une application sans accès au code ni aux comptes développeur : c'est le premier point à débloquer, et je t'aide à le faire avant tout le reste. Et si le code est irrécupérable, je te le dis clairement, avec les raisons, et on compare honnêtement une remise en état et une réécriture. Comment se passe une reprise, étape par étape : {lien('/blog/reprendre-application-mobile-existante', "reprendre une application mobile existante")}.</p>

            <h2>Pourquoi un indépendant plutôt qu'une agence</h2>
            <p>Tu parles directement à celui qui lit le code et qui le reprend, sans chef de projet entre nous. Plus de 20 applications publiées, dont la première version d'une application qui dépasse aujourd'hui 1&nbsp;million de téléchargements. Ma façon de travailler est décrite dans {lien('/creation-application-mobile', 'ma méthode')}.</p>
          </Corps>
        </div>

        <div className="mt-14 p-7 md:p-8 bg-card border border-card-border rounded-[15px] text-center">
          <h2 className="font-heading text-text text-lg md:text-xl font-bold mb-3">Ton application bloque, vieillit ou ne rapporte pas ?</h2>
          <p className="text-grey text-[0.93rem] mb-5 max-w-130 mx-auto">Réserve un appel gratuit de 30 minutes, avec son lien et ce qui coince. Je regarde, et je te dis franchement ce qui est récupérable.</p>
          <button
            onClick={onBookCall}
            className="inline-flex justify-center items-center gap-2.5 bg-brand text-surface font-semibold text-[0.95rem] px-7 py-3.5 rounded-full cursor-pointer"
          >
            Réserver mon appel gratuit
          </button>
        </div>

        <ResumerAvecIA chemin="/refonte-application-mobile" titre="Refonte ou reprise d'une application existante : audit, prix et délai" />

        <MaillageInterne exclure={['/refonte-application-mobile']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /refonte-application-web ────────────────────────────────────────────────
//
// Page d'offre, ajoutee le 20/12/2026 (audit SEO du soir). Search Console, 90 jours au 18/12 : les
// recherches « refonte » font 76 impressions, dont 11 seulement sur le mobile. Le reste parle de web
// ou de logiciel metier : « refonte applicative » (16), « quand refondre une application metier » (12),
// « refonte application web » (4), « reprise d'application web » (6), « refonte application legacy ».
// Elles tombaient sur la page refonte mobile et l'article evolution, en position 56 a 80. Ces gens ont
// deja paye une application : le budget existe (regle de Noe du 16/12, la cible se trie par le budget).
// Phase 0 : aucune page ni aucun article ne porte « refonte d'application web » ni « logiciel metier »
// en titre. Pas de copie de la page mobile : ici, ce qu'on garde, ce sont les donnees, les roles et
// les habitudes d'une equipe, pas des fiches de store. Chiffres : ceux du site (autour de 10 000 €,
// 1 a 2 mois, 30 jours de corrections, audit borne). Vocabulaire : jamais « site » pour une
// application web, « SaaS » une fois et accompagne.

export function PageRefonteWeb({ onAccueil, onBookCall, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/refonte-application-web',
      title: "Refonte d'application web ou logiciel métier : audit, prix, délai",
      description: "Ton logiciel métier ou ton application web vieillit, ralentit ton équipe ou plus personne ne sait le modifier : audit court, puis refonte à prix fixe.",
    })
  }, [])

  const lien = (chemin, texte) => (
    <a href={lienInterne(chemin)} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer(chemin) } }}>{texte}</a>
  )

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Refonte d'application web" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Refonte d'une application web ou d'un logiciel métier : audit, prix et délai
        </h1>

        <Corps>
          <p>Ton équipe travaille tous les jours dans un logiciel qui a vieilli. Il est lent, chaque modification coûte plus cher que la précédente, celui qui l'a construit n'est plus là, ou il ne colle plus à ta façon de travailler et tout le monde le contourne avec des tableurs. Je refais ce genre d'outil : une application web qu'on ouvre dans un navigateur, avec des comptes et des rôles, ce qu'on appelle aussi un SaaS quand tes clients s'en servent. Avant de reconstruire quoi que ce soit, un audit dit s'il faut refaire, ou seulement reprendre.</p>

          <h2>Quand refondre une application métier</h2>
          <p>Un logiciel ne se refait pas parce qu'il est ancien. Il se refait quand il coûte plus qu'il ne rapporte. Quatre signaux font pencher vers la refonte :</p>
        </Corps>

        <ul className="mt-5 flex flex-col gap-3 list-none p-0">
          {[
            { t: 'Chaque changement devient un chantier', d: 'Une case à ajouter prend des semaines, et corriger un écran en casse un autre. Le code ne se lit plus, il se subit.' },
            { t: 'Ton équipe le contourne', d: 'Des tableurs à côté, des copier-coller entre deux outils, des étapes faites à la main parce que le logiciel ne sait pas les faire. Le temps perdu se paie chaque mois.' },
            { t: 'Plus personne ne peut le modifier', d: 'Le développeur ou l\'agence est parti, la technologie n\'est plus maintenue, et chaque mise à jour de sécurité est repoussée.' },
            { t: 'Ton activité a changé', d: 'De nouveaux clients, une nouvelle offre, un abonnement à encaisser, un espace pour tes clients : l\'outil a été pensé pour l\'entreprise d\'il y a cinq ans.' },
          ].map((e) => (
            <li key={e.t} className="bg-card border border-card-border rounded-[15px] p-5 md:p-6">
              <p className="font-heading text-text text-[1rem] font-bold leading-snug mb-1.5">{e.t}</p>
              <p className="text-grey text-[0.9rem] leading-relaxed">{e.d}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Corps>
            <p>Si aucun de ces signaux n'est là, on ne refait pas : on reprend le code existant, on met à jour ce qui a vieilli et on avance dessus. C'est moins cher, et c'est l'audit qui le dit.</p>

            <h2>L'audit : court, borné, et il débouche sur un plan</h2>
            <p>Quelques jours, pas des semaines. Je lis le code, j'utilise le logiciel avec ceux qui s'en servent, je regarde où sont les données, comment elles sont rangées, et ce qui est fragile côté sécurité. À la fin, tu as un plan écrit : ce qu'on garde, ce qu'on corrige, ce qu'on reconstruit, et le budget. L'audit se chiffre selon la taille du logiciel, et il est toujours borné à l'avance. Il me faut l'accès au code, à l'hébergement et à la base de données.</p>

            <h2>Le prix d'une refonte d'application web</h2>
            <p>Une refonte complète se chiffre comme une création, parce que c'en est une : autour de 10&nbsp;000&nbsp;€, selon la taille et la complexité de ton logiciel. Améliorer une partie seulement, le design ou un module, coûte bien moins cher. Ce qui fait varier le prix, ce n'est pas la technologie&nbsp;: c'est le nombre de rôles, la quantité de données à reprendre, et les outils extérieurs auxquels le logiciel doit rester branché. Une reprise dépend de l'état du code, et c'est l'audit qui la chiffre.</p>
            <p>La refonte a un avantage que la première version n'avait pas : tu sais ce que ton équipe fait vraiment dans l'outil. On coupe les écrans que personne n'ouvre, on automatise ce qui se fait à la main, et la nouvelle version est souvent plus simple que l'ancienne. Le prix est fixe, écrit dans le devis, et les corrections sont incluses pendant 30 jours après la mise en ligne.</p>

            <h2>Le délai</h2>
            <p>1 à 2 mois du cadrage à la mise en ligne, selon ce qu'il y a à reprendre. Le plus long n'est presque jamais le développement : c'est la reprise des données, qu'on prépare dès le début et qu'on répète avant le jour du passage. Le délai est écrit dans le devis, à côté du prix.</p>

            <h2>Ce qu'on ne perd pas en route</h2>
          </Corps>
        </div>

        <ul className="mt-5 flex flex-col gap-3 list-none p-0">
          {[
            { t: 'Tes données', d: 'Clients, dossiers, factures, historique : tout est repris dans la nouvelle version, vérifié avant le passage, et l\'ancienne base est gardée de côté.' },
            { t: 'Les comptes et les rôles', d: 'Chacun retrouve son accès et ce qu\'il a le droit de faire. Personne ne doit se réinscrire.' },
            { t: 'Le travail de ton équipe', d: 'L\'ancien logiciel tourne jusqu\'au jour du passage. Quand c\'est possible, on refait module par module, en commençant par celui qui fait perdre le plus de temps.' },
          ].map((e) => (
            <li key={e.t} className="bg-card border border-card-border rounded-[15px] p-5 md:p-6">
              <p className="font-heading text-text text-[1rem] font-bold leading-snug mb-1.5">{e.t}</p>
              <p className="text-grey text-[0.9rem] leading-relaxed">{e.d}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Corps>
            <h2>Comment ça commence</h2>
          </Corps>
        </div>

        <ol className="mt-6 flex flex-col gap-4 list-none p-0">
          {[
            { n: '1', titre: 'Tu me parles de ton projet', texte: 'Tu réponds à quelques questions. Ensuite tu choisis ton créneau pour l\'appel, ou c\'est moi qui t\'appelle.' },
            { n: '2', titre: 'On s\'appelle 30 minutes', texte: 'Je te dis franchement ce que j\'en pense, et ce qu\'il faut pour aller plus loin. Si une reprise suffit, ou si ça ne vaut pas le coup, je te le dis aussi.' },
            { n: '3', titre: 'L\'audit', texte: 'Quelques jours sur le code et les données réels, bornés et chiffrés à l\'avance. Tu reçois un plan écrit : ce qui est gardé, corrigé ou reconstruit.' },
            { n: '4', titre: 'Le devis à tarif fixe', texte: 'Le périmètre, le prix, le délai, la reprise des données et ce qui est inclus après la mise en ligne, noir sur blanc.' },
          ].map((e) => (
            <li key={e.n} className="bg-card border border-card-border rounded-[15px] p-6 md:p-7">
              <span className="block text-brand font-bold text-[0.8rem] tracking-widest mb-2">ÉTAPE {e.n}</span>
              <h3 className="font-heading text-text text-[1.05rem] md:text-[1.15rem] font-bold leading-snug mb-2.5">{e.titre}</h3>
              <p className="text-grey text-[0.9rem] md:text-[0.93rem] leading-relaxed">{e.texte}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Corps>
            <h2>Pour qui, et pour qui pas</h2>
            <p>Pour un logiciel métier utilisé chaque jour par une équipe, un espace client en ligne, une plateforme de réservation ou de gestion, ou un prototype généré qui a grossi et que plus personne ne peut faire évoluer. Pour une application sur téléphone, c'est {lien('/refonte-application-mobile', 'la refonte d\'application mobile')}. Pour un nouvel outil sans existant, c'est {lien('/application-web-sur-mesure', 'l\'application web sur mesure')}.</p>
            <p>Pas pour un site vitrine, que je ne fais pas. Et si le code ou les données sont irrécupérables, je te le dis clairement, avec les raisons, avant le moindre devis.</p>

            <h2>Pourquoi un indépendant plutôt qu'une agence</h2>
            <p>Tu parles directement à celui qui lit le code et qui le refait, sans chef de projet entre nous. Plus de 20 applications publiées, dont la première version d'une application qui dépasse aujourd'hui 1&nbsp;million de téléchargements. Ma façon de travailler est décrite dans {lien('/creation-application-mobile', 'ma méthode')}.</p>
          </Corps>
        </div>

        <div className="mt-14 p-7 md:p-8 bg-card border border-card-border rounded-[15px] text-center">
          <h2 className="font-heading text-text text-lg md:text-xl font-bold mb-3">Ton logiciel ralentit ton équipe ?</h2>
          <p className="text-grey text-[0.93rem] mb-5 max-w-130 mx-auto">Réserve un appel gratuit de 30 minutes. Tu me dis ce qu'il fait et ce qui coince, et je te dis franchement s'il faut le refaire.</p>
          <button
            onClick={onBookCall}
            className="inline-flex justify-center items-center gap-2.5 bg-brand text-surface font-semibold text-[0.95rem] px-7 py-3.5 rounded-full cursor-pointer"
          >
            Réserver mon appel gratuit
          </button>
        </div>

        <ResumerAvecIA chemin="/refonte-application-web" titre="Refonte d'une application web ou d'un logiciel métier : audit, prix et délai" />

        <MaillageInterne exclure={['/refonte-application-web']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /second-avis-devis-application-mobile ───────────────────────────────────
//
// Page d'offre, ajoutee le 16/12/2026. Le critere de Noe est le budget, pas le
// metier : celui qui a deja un devis a un projet defini et un budget en tete.
// Les requetes « prix » et « devis » font 40 % des impressions du site (28
// jours au 14/12), et aucune page ne s'adressait a celui qui a un devis en main.
// Ce n'est PAS une offre de plus : c'est l'appel gratuit de 30 minutes, avec
// son devis comme point de depart.
//
// Concurrence (verifiee le 16/12/2026) : agenceapplicationmobile.fr propose deja
// un second avis gratuit. La difference tient en deux points, a garder : Noe dit
// qu'il construit aussi des applications (donc pas neutre), et il donne son prix
// en un seul chiffre. Ne jamais ecrire qu'il est le seul a le faire.
//
// Regles : ne jamais denigrer une agence, ne pas demander qui a ecrit le devis,
// pas de page par ville (Paris, Monaco, Luxembourg : une phrase suffit).

// Les lignes d'un devis clair (20/12/2026) : les recherches « devis application mobile », « devis création
// application mobile » et « exemple devis application mobile » montent (37, 10 et 2 affichages sur 28 jours), et
// Google y montre des exemples de devis. Aucun montant par ligne : le prix de Noé reste un seul chiffre.
const LIGNES_DEVIS = [
  { ligne: 'Le cadrage et la maquette', dit: 'Les écrans de ton application, vus et validés avant le développement' },
  { ligne: 'Le développement', dit: 'La liste des écrans et des fonctions, et pour qui : tes clients seuls, ou tes clients et ton équipe' },
  { ligne: 'iPhone et Android', dit: 'Les deux, ou un seul, écrit en toutes lettres' },
  { ligne: 'Les paiements', dit: 'Abonnement ou achat à l\'unité, et sur quel compte l\'argent arrive' },
  { ligne: 'L\'espace pour gérer', dit: 'L\'endroit où tu vois tes inscrits et ce que tu encaisses' },
  { ligne: 'Les tests', dit: 'Sur de vrais téléphones, avec une version que tu essaies toi-même' },
  { ligne: 'La mise en ligne', dit: 'Les fiches App Store et Google Play, et qui s\'en occupe' },
  { ligne: 'Après la mise en ligne', dit: 'La durée des corrections comprises, et comment se chiffre un ajout' },
  { ligne: 'Le prix et les paiements', dit: 'Un prix fixe, et ce que tu reçois à chaque paiement' },
  { ligne: 'La propriété', dit: 'Le code et les comptes à ton nom, une fois l\'application payée' },
  { ligne: 'Ce qui reste à ta charge', dit: 'Les frais d\'Apple et de Google, l\'hébergement, les services que l\'application utilise' },
]

export function PageSecondAvis({ onAccueil, onBookCall, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/second-avis-devis-application-mobile',
      title: "Devis d'application mobile reçu ? Un second avis gratuit",
      description: "Tu as reçu un devis pour ton application ? En 30 minutes gratuites, je te dis ce qu'il couvre, ce qui manque, et ce que je demanderais.",
    })
  }, [])

  const lien = (chemin, texte) => (
    <a href={lienInterne(chemin)} onClick={(e) => { if (onNaviguer) { e.preventDefault(); onNaviguer(chemin) } }}>{texte}</a>
  )

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="Second avis sur ton devis" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-8">
          Tu as reçu un devis pour ton application ? Je te donne un second avis
        </h1>

        <Corps>
          <p>Tu as une idée d'application, un budget, et un devis sur ton bureau. Parfois deux ou trois, qui vont du simple au triple pour la même chose. Avant de signer, montre-le-moi : pendant un appel gratuit de 30 minutes, je te dis ce que ce devis couvre, ce qui n'y est pas, et les questions à poser à celui qui l'a écrit.</p>
          <p>Je préfère te le dire tout de suite : je construis aussi des applications, donc je ne suis pas neutre. C'est pour ça que je te donne mon prix dans la même conversation, pour que tu puisses comparer les deux. Si ton devis est bon, je te dis de le signer.</p>

          <h2>Exemple : les lignes d'un devis d'application mobile clair</h2>
          <p>Un devis d'application tient en une ou deux pages. Voici les lignes qu'on doit y trouver, et ce que chacune doit dire. S'il en manque une dans le tien, c'est la première question à poser.</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Ligne du devis</th><th>Ce qu'elle doit dire</th></tr>
              </thead>
              <tbody>
                {LIGNES_DEVIS.map((l) => (
                  <tr key={l.ligne}><td><strong>{l.ligne}</strong></td><td>{l.dit}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Ce que je regarde en premier dans ton devis</h2>
          <ul>
            <li><strong>Est-ce que chaque ligne se lit d'une seule façon.</strong> Si deux personnes peuvent lire la même ligne et imaginer deux applications différentes, la ligne ne protège personne.</li>
            <li><strong>Prix fixe ou temps passé.</strong> Au temps passé, le montant en bas de page est une estimation. Il faut savoir qui paie si ça dure plus longtemps.</li>
            <li><strong>Ce que tu as entre les mains à chaque paiement.</strong> Un bon échéancier te fait payer quand tu reçois quelque chose, pas seulement quand une date arrive.</li>
          </ul>

          <h2>Les trois réponses que je peux te donner</h2>
          <p><strong>« Il est bon, tu peux signer. »</strong> Le travail est bien décrit, le prix correspond, et la personne en face te convient. Je n'ai rien à y ajouter.</p>
          <p><strong>« Il manque des choses, demande ça avant de signer. »</strong> Tu repars avec la liste des questions à poser. Souvent, la réponse suffit à rendre le devis clair.</p>
          <p><strong>« Tu paies pour plus que ce dont tu as besoin. »</strong> Le devis couvre une application plus grosse que celle qui te permettrait de commencer. Je te dis ce que je garderais pour la première version, et ce que je demanderais pour la faire.</p>

          <h2>Pourquoi deux devis pour la même idée n'ont rien à voir</h2>
          <p>Une application se situe autour de 10 000 € avec moi, et 30 000 à 60 000 € en agence. L'écart a des raisons : une agence met plusieurs personnes sur ton projet, un chef de projet et des processus, et pour certains projets c'est justifié. Avec moi, tu parles directement à celui qui conçoit et qui construit, et je prends peu de projets à la fois.</p>
          <p>Mais la première cause d'écart est ailleurs : deux devis chiffrent rarement le même travail. Sur une idée racontée en trois phrases, chacun remplit les trous à sa façon. Tout ce qui fait bouger un prix est détaillé dans {lien('/blog/combien-coute-application-mobile', "l'article sur le prix d'une application mobile")}.</p>

          <h2>Ce que tu me montres, et ce que tu gardes pour toi</h2>
          <p>Le devis suffit. Cache le nom de l'entreprise et tout ce qui est confidentiel : je n'ai pas besoin de savoir qui l'a écrit, et je ne commente pas les gens, je commente ce qui est écrit. Si tu n'as pas encore raconté ton idée à grand monde, dis-le-moi, on peut parler du devis sans entrer dans les détails.</p>

          <h2>À Paris, à Monaco, au Luxembourg ou ailleurs</h2>
          <p>Je suis près de Toulouse et je travaille à distance. L'appel se fait au téléphone ou en visio, et le projet aussi : où que tu sois en France, à Monaco, au Luxembourg, en Belgique ou en Suisse, ça ne change ni le prix, ni la façon de travailler.</p>

          <h2>Pour qui, et pour qui pas</h2>
          <p>Pour toi si tu as une idée d'application, un devis en main ou un montant annoncé, et un budget prêt pour la lancer. Pas pour toi si tu cherches seulement le prix le plus bas, ou si tu veux un développeur qui exécute tes consignes.</p>
          <p>Tu n'as pas encore de devis ? L'appel est le même : tu me racontes ton idée, et tu repars avec mes conseils et une fourchette de prix. Ce que je construis est décrit sur les pages {lien('/application-mobile-sur-mesure', 'application mobile sur mesure')} et {lien('/application-web-sur-mesure', 'application web sur mesure')}. Et si ton devis concerne une application qui existe déjà, regarde {lien('/refonte-application-mobile', 'la refonte ou la reprise')}.</p>
        </Corps>

        <div className="mt-14 p-7 md:p-8 bg-card border border-card-border rounded-[15px] text-center">
          <h2 className="font-heading text-text text-lg md:text-xl font-bold mb-3">Ton devis, relu avant de signer</h2>
          <p className="text-grey text-[0.93rem] mb-5 max-w-130 mx-auto">30 minutes, gratuites, au téléphone ou en visio. Prépare ton devis, je m'occupe du reste.</p>
          <button
            onClick={onBookCall}
            className="inline-flex justify-center items-center gap-2.5 bg-brand text-surface font-semibold text-[0.95rem] px-7 py-3.5 rounded-full cursor-pointer"
          >
            Réserver mon appel gratuit
          </button>
        </div>

        <ResumerAvecIA chemin="/second-avis-devis-application-mobile" titre="Tu as reçu un devis pour ton application ? Je te donne un second avis" />

        <MaillageInterne exclure={['/second-avis-devis-application-mobile']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}

// ─── /faq ────────────────────────────────────────────────────────────────────
//
// Les donnees structurees FAQPage ne sont PAS injectees ici : elles sont
// ecrites dans le HTML servi par `scripts/generate-routes.js`, qui lit
// `FAQ_ITEMS` ci-dessus. React ne touche pas au <head> sur ce point, donc le
// balisage survit au rendu. En injecter une seconde copie cote client
// creerait un doublon de FAQPage, que Google traite comme une erreur.

export function PageFaq({ onAccueil, onBookCall, onAuditApp, onNaviguer }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    retirerPrerender()
    appliquerMeta({
      path: '/faq',
      title: "FAQ, créer une application mobile qui rapporte | Noé Calmes",
      description: "Budget, délai, reprise d'une application existante, stores, suivi après la mise en ligne : les réponses aux questions qu'on me pose le plus.",
    })
  }, [])

  return (
    <Coquille>
      <EnteteSeo onAccueil={onAccueil} onBookCall={onBookCall} />
      <main className="max-w-160 mx-auto px-5 pt-32 md:pt-36 pb-20">
        <FilAriane courant="FAQ" onAccueil={onAccueil} />

        <h1 className="font-heading text-text text-[1.75rem] md:text-[2.25rem] font-bold tracking-tight leading-[1.2] mb-6">
          FAQ, créer une application mobile
        </h1>

        <Corps>
          <p>Les questions qu'on me pose le plus souvent, avec des réponses directes. Si la tienne n'y est pas, pose-la-moi pendant l'appel gratuit de 30 minutes, c'est moi qui réponds.</p>
        </Corps>

        <div className="mt-10 flex flex-col gap-4">
          {FAQ_ITEMS.map(({ q, a }) => (
            // <details> ouvert par defaut : le contenu doit etre lisible sans
            // interaction. Un accordeon ferme reste indexable, mais autant ne
            // pas dependre de ca sur une page dont le contenu EST la reponse.
            <details key={q} open className="group bg-card border border-card-border rounded-[15px] px-6 py-1">
              <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer text-text font-semibold text-[0.95rem] md:text-base">
                <h2 className="font-heading text-[0.95rem] md:text-base font-semibold m-0">{q}</h2>
                <span className="text-brand text-xl shrink-0 w-6 text-center group-open:hidden">+</span>
                <span className="text-brand text-xl shrink-0 w-6 text-center hidden group-open:block">&minus;</span>
              </summary>
              <p className="pb-5 text-grey text-[0.9rem] md:text-[0.93rem] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>

        <BlocAudit
          onAuditApp={onAuditApp}
          onBookCall={onBookCall}
          titre="Une question sur ton projet précis ?"
          texte="Réserve un appel gratuit de 30 minutes : potentiel, budget à prévoir et délai réaliste."
        />

        <ResumerAvecIA chemin="/faq" titre="FAQ, créer une application mobile qui rapporte" />

        <MaillageInterne exclure={['/faq']} onNaviguer={onNaviguer} />
      </main>
      <RetourEnHaut />
    </Coquille>
  )
}
