# Architecture — Landing Page

## Role

Site public `noecalmes.fr` pour vendre le positionnement de Noe Calmes : expert en application mobile, de la strategie au lancement. Le site sert a convertir le trafic en appel reserve sur l'accueil (calendrier Cal.com, section `#contact`, depuis le 27/11/2026), audit gratuit et conversation WhatsApp.

Le chemin prioritaire pour les visiteurs qui se posent une question de prix/budget est : landing page -> `/audit-app` -> verdict -> WhatsApp. Depuis le 27/11/2026, les boutons de l'accueil menent au calendrier Cal.com ; WhatsApp reste ouvert par l'icone de la barre du haut et par la route `/whatsapp` (fin du formulaire Meta).

## Stack

- React + Vite
- Tailwind CSS v4
- Routes SPA maison dans `src/App.jsx`
- Build : `npm run build` puis `scripts/generate-routes.js`
- Hebergement GitHub Pages / domaine `noecalmes.fr`

## Routes principales

Routes gerees dans `src/App.jsx` :

- `/` — l'accueil (`src/Accueil.jsx`, depuis le 27/11/2026). `/accueiltest`, sa page test, renvoie a `/`
- `/expertise` — page SEO autonome : ce que je fais qu'un developpeur ne fait pas (`src/PagesSeo.jsx`)
- `/creation-application-mobile` — page SEO autonome : la methode en 5 etapes (`src/PagesSeo.jsx`)
- `/faq` — page SEO autonome + donnees structurees FAQPage (`src/PagesSeo.jsx`)
- `/quiz` et `/quiz/{slug}` — pages quizz SEO (`src/Quiz.jsx`)
- `/projets` — page de confiance principalement consultée sur téléphone après un premier appel (`src/Projets.jsx`, styles `src/projets.css`) : deux captures fixes (SmoothRide et WakeUp), cadres propres inclinés sur un halo violet, résultats contextualisés, avis clients, prise en charge et suivi, puis cadre du devis. Les chiffres ne sont pas répétés dans une barre séparée. Plouff Habitudes est présenté en 30 jours du design au lancement (Noé, 19/10/2026) ; ce cas précis ne modifie pas le délai moyen du site. Pas de prix d'appel sur cette page : le montant dépend du projet, le devis et le cahier des charges précisent livrables, calendrier et prix avant engagement. Pas de nouvelle promesse de maquette ici. La méthode détaille les décisions produit, la réalisation et la poursuite de la collaboration après les 30 jours de corrections incluses (`strategie-commerciale.md`). Le contact final reste discret (écrire ou rappeler), le prospect ayant déjà le numéro de Noé. Les avis restent partagés avec l'accueil (`src/AvisClients.jsx`).
- `/audit-app` — audit gratuit d'idee d'application
- `/rendez-vous` — l'accueil, descendu au formulaire a trois besoins (`#contact`). C'est la ou menent les boutons de contact des autres pages ; plus le calendrier Cal.com depuis le 25/12/2026
- `/rdv/` — page publique autonome des invitations de rendez-vous Nowork (`public/rdv/index.html`). Le jeton est dans le fragment `#` de l'URL courte partagée ; la page lit la fonction Firebase `meetingInvite`, puis propose le lien Meet, Google Agenda et un fichier `.ics`. Elle est exclue de l'indexation et ne doit pas être confondue avec `/rendez-vous`.
- `/avis` — les avis clients de la home, sous le bouton du contact (`#avis-clients`)
- **Ancres de l'accueil** (11/10/2026) : chaque id est le libellé de sa section, en minuscules et sans accents : `#realisations`, `#etapes-et-tarif`, `#pour-qui`, `#contact`, `#avis-clients`, `#faq`, `#audit`, `#instagram`. Lisibles dans l'adresse, et dans les liens « Aller à » que Google affiche parfois sous un résultat. Les anciens noms (`#calories-proof`, `#offre`, `#confiance`, `#contact-section`, et `#avis`, qui était l'id de la section Instagram et mène maintenant aux avis comme la route /avis), déjà partagés, mènent toujours au bon endroit : `ANCIENNES_ANCRES` dans `src/App.jsx`, lu par l'effet « ancre à l'arrivée », qui fait aussi défiler jusqu'à la section quand on arrive par une adresse en « # » (le navigateur ne le fait pas seul, la page étant construite après son arrivée). Une nouvelle section prend un id de ce genre ; si un id change, l'ancien va dans `ANCIENNES_ANCRES`.
- `/documents` — sommaire des familles de documents (`src/DocumentsIndex.jsx`). Adresse generique et stable : elle NE redirige PAS vers l'application mobile, pour rester juste le jour ou une deuxieme famille arrive. Alias reecrits en canonique : `/document`, `/docs`, `/doc`.
- `/documents/app-mobile` — les acces a creer avant developpement (`src/Documents.jsx`), et ses guides `/documents/app-mobile/{nom-de-domaine,new-membre,google-play-console,apple-developer,flutter-firebase}`. **`nom-de-domaine` ouvre la liste**, et pas par gout de l'ordre : le compte Apple Developer reclame un site au nom de la societe et une adresse e-mail a ce domaine, donc un client qui commence par Apple se fait arreter au milieu du formulaire le plus long. Son PDF se regenere (`python3 scripts/guides/generer-guide.py`, texte et captures dans `scripts/guides/`) ; les trois guides plus anciens, composes a la main, n'ont pas de source. Alias : `/documents/appmobile`, `/mobile`. Les anciennes adresses des guides (`/new-membre`, `/google-play-console`, `/apple-developer`, `/documents/flutter-firebase`) ouvrent le bon guide puis se reecrivent en canonique : ces liens sont colles dans des devis deja envoyes.
- Toutes ces adresses sont definies dans `src/routesDocuments.js`, jamais ecrites a la main ailleurs.
- `/blog` et `/blog/...`
- `/espace-client/:clientSlug/:token` et `/espace-client/:token` — facade publique vers l'espace client de Nowork, URL propre sans `/nowork` visible
- `/maquette-visuel/:clientSlug/:quoteId` — facade publique vers les maquettes de Nowork, URL propre sans `/nowork` visible
- `/maquette/smoothride`
- `/maquette/aretha`
- `/maquette/kingfit-coach`
- `/maquette/pac-assist`, `/maquette/cvc-assist`
- `/contactnoe`, `/legal`, `/mentions`, `/privacy`, `/cgv`
- `/linkedin/{nom}` — les ressources LinkedIn de Noé (lead magnets, depuis le 20/12/2026) : une page par ressource, envoyée en message privé à ceux qui commentent son post. Première : `/linkedin/application-coach-sportif` (`src/RessourceCoachSportif.jsx`, `src/ressource-linkedin.css`, classes `lr-*`) : la maquette complète d'une application de coach, côté client sur téléphone (6 écrans, certains se cliquent) et côté coach sur ordinateur, sous chaque écran « pourquoi ça marche », un calculateur, trois erreurs, puis le calendrier Cal.com (`ReserverAppel` avec `source="linkedin-coach-sportif"` pour la mesure Meta). **Noindex, hors sitemap** : `scripts/generate-routes.js` lit chaque adresse `/linkedin/` dans `src/App.jsx` et prend son aperçu de partage dans `LINKEDIN_PARTAGE` (une adresse sans aperçu fait échouer le build). Image de partage : `public/assets/images/meta/linkedin-coach-sportif-og.png`. Écrans et chiffres présentés comme des exemples ; vocabulaire « téléphone » / « ordinateur ».

La page `/projets/` et son message WhatsApp utilisent un ton neutre (sans tutoiement ni vouvoiement). Le bloc « Budget & collaboration » est distingué par un fond violet clair et des icônes euro, devis et poignée de main. Il évoque une collaboration dans la durée : « Une réduction est proposée sur les devis suivants » (Noé, 19/10/2026), sans pourcentage affiché. Les deux icônes sont centrées verticalement sur la ligne de leur titre, indépendamment du paragraphe. Son image de partage dédiée, `projets-og.jpg`, est aussi servie pour l'alias `/projet/` et les ancres. Elle reprend le style abstrait des aperçus espace client et maquettes ; les autres routes conservent leur image habituelle. Les métadonnées de cette image sont déclarées dans `src/Projets.jsx`, lues au build, puis rétablies en navigation par `src/seo.js`.

`scripts/generate-routes.js` genere des dossiers SEO dans `dist` pour les routes importantes apres le build, **et genere aussi `dist/sitemap.xml`**.

### L'exemple de charte graphique : `/chartegraphique/nalyko/` (27/12/2026)

Les devis maquette de Nowork montrent le guide de la marque de Nalyko et un bouton « Voir la charte graphique ». Ce
bouton ouvre `noecalmes.fr/chartegraphique/nalyko/` (adresse voulue par Noé). Deux fichiers dans
`public/chartegraphique/` : `nalyko/index.html`, une page fixe qui ne fait qu'ouvrir le PDF (`noindex, nofollow`,
aucun lien depuis le site, hors du sitemap), et `nalyko.pdf`, le guide de 18 pages (son titre, celui que l'onglet du
navigateur affiche, est « Charte graphique Nalyko, par Noé Calmes » depuis le 27/12/2026 : il disait « pret » ; seule
la fiche d'information du fichier a changé, les pages sont les mêmes). Noé a dit avoir l'accord du
client pour le montrer avant la sortie de l'application. Ne pas renommer ni déplacer ces deux fichiers : l'adresse
est gravée dans les PDF des devis déjà envoyés (`LIEN_EXEMPLE_CHARTE`, `nowork/src/lib/devisMaquette.ts`).

**La page `/projets` montre aussi ce guide (27/12/2026, demande de Noé : « fais toutes les modifs que tu ferais en tant
qu'expert »).** Un seul bloc ajouté, entre les réalisations et les avis (`.pjt-charte-*`) : « Nalyko, Sport et
bien-être », le titre « Derrière chaque application, je crée une vraie marque. » (ses mots), la phrase « Le logo, les
couleurs, les écrans : tout l'univers de l'application. », le bouton « Voir la charte graphique » et l'image du guide
(`public/assets/images/marque/nalyko-guide.webp`), qui ouvrent tous deux `/chartegraphique/nalyko/` dans un nouvel
onglet. Nalyko et pas « pala » : sur `/projets` tout est du vrai travail, la marque inventée reste sur l'accueil.
On n'y écrit pas que l'application est sortie. Le reste de la page n'a pas changé. Sur l'accueil, la phrase de la
section « Une vraie marque » a perdu « pensé comme un tout » (Noé : « pas ouf ») : les deux pages disent la même.

### Regles SEO non negociables (MaJ 20/08/2026)

Ces trois regles sont verifiees automatiquement : le build echoue si l'une est violee. Ne pas les contourner.

1. **Toute URL interne porte la barre finale.** Les pages sont ecrites en `chemin/index.html`, donc GitHub Pages sert `/chemin/` et repond a `/chemin` par une 301. Une canonique ou un lien sans barre envoie Google dans une boucle de redirection : c'est ce qui a tenu 27 pages hors de l'index de mars a aout 2026. Utiliser `lienInterne()` / `urlPublique()` de `src/seo.js`, jamais un chemin ecrit a la main.
2. **Une seule source par meta.** `metaTitle` et `description` des articles vivent dans `src/Blog.jsx`, celles des pages SEO dans `src/PagesSeo.jsx`, celles des quizz dans `src/Quiz.jsx`. `generate-routes.js` les LIT, il ne les redefinit pas. Les redefinir les ferait diverger du DOM rendu, qui est la version que Google indexe.
3. **Chaque article a au moins 2 liens entrants**, declares dans la table `ARTICLES_LIES` de `src/Blog.jsx`.

Deux consequences pratiques :

- **`/projets` n'est plus indexee** (26/11/2026, decision de Noe) : c'est le support envoye apres un premier appel, pas une page d'acquisition. `scripts/generate-routes.js` lui pose `noindex, follow` (et a son alias `/projet`), ne la declare plus au sitemap et ne la cite plus dans `llms.txt`. Les liens internes vers elle restent. La carte Calorie en est retiree le meme jour. La page entiere est refaite le meme jour (`src/Projets.jsx`, `src/projets.css`) : la messagerie au million, quatre applications au meme format (ecran d'ordinateur et telephone), les avis, une seule question pour finir ; essayee d'abord sur `/projetstest`, supprimee une fois validee.
- Le **sitemap est genere**, plus maintenu a la main. `public/sitemap.xml` a ete supprime. Une nouvelle page indexable entre au sitemap parce qu'elle appelle `declarerSitemap()`, pas parce qu'on a pense a editer un fichier.
- Le **bloc pre-rendu** (`[data-seo-prerender]`) est retire du DOM des que React est monte (`retirerPrerender()`), pour ne pas laisser un second `<h1>` et un pave de texte cache dans la page rendue.
- Les **entites du JSX** (`&nbsp;`, `&apos;`, `&amp;`...) sont decodees avant d'ecrire le texte des robots (`decoderEntites` dans `scripts/generate-routes.js`, 11/10/2026). Avant, elles etaient echappees une seconde fois et les robots lisaient « d'euros&nbsp;: » en toutes lettres, douze fois sur l'accueil. Un paragraphe de moins de cinq mots n'entre pas dans ce texte (« Je connais ce milieu », par exemple) : c'est voulu, la phrase suivante porte le sens.

### Visibilite dans les moteurs de reponse (GEO)

Les robots des IA generatives **n'executent pas le JavaScript**. GPTBot,
ClaudeBot et PerplexityBot telechargent parfois les fichiers .js mais ne les
lancent jamais (etude Vercel/MERJ sur des centaines de millions de requetes).
Google et Copilot font exception : ils heritent du rendu de Googlebot et Bingbot.

Consequence mesuree le 10/09/2026, avant correction : un article de 2 044 mots
avec 12 sections n'exposait que **165 mots et zero `<h2>`** dans le HTML servi.
Google voyait l'article entier, ChatGPT et Claude voyaient un resume.

Trois regles en decoulent, toutes appliquees au build :

1. Le corps COMPLET de l'article est servi dans le `<noscript>`, pas seulement
   un resume. C'est la que les robots des IA lisent.
2. **Un seul `<h1>` dans le HTML servi.** Le meme bloc etait auparavant emis a
   l'identique dans la div masquee et dans le `<noscript>`, ce qui en donnait
   deux. La div masquee ne porte plus de `<h1>`, seulement un resume.
3. `llms.txt` et `robots.txt` sont **generes**, jamais ecrits a la main. Le
   premier oriente les moteurs de reponse, le second nomme explicitement les
   robots des IA. Ne pas recreer `public/robots.txt`, il serait ecrase.

### Donnees structurees

`index.html` sert de gabarit a toutes les pages generees. Attention : tout JSON-LD ajoute dans `index.html` se retrouve **sur chaque page generee**. C'est pour ca que `generate-routes.js` retire le bloc `FAQPage` partout sauf sur la home et `/faq`, ou il est regenere depuis `FAQ_ITEMS`. Une page qui declare une FAQ invisible enfreint les regles de Google.

## Le blog en plus visuel (20/12/2026)

Noé : « vraiment visuel c'est mieux », modèle firstapp.fr/blog, « écrit par Noé Calmes avec ma photo », un appel
qui reste à l'écran et une fenêtre quand on a beaucoup défilé. Code : `src/BlogVisuel.jsx` et `src/blog-visuel.css`.

- **Une couverture par article** (`CouvertureArticle`), quatrième version, calquée sur firstapp.fr/blog après les
  retours de Noé (« ça fait généré », « pas en lettres partout, 2 icônes pas 10 », « c'est éclaté ; pas d'écran
  d'application, en plus coupé ; un truc au milieu, derrière du texte ») : fond très clair avec un fin cadre, UN mot
  gris en majuscules, droit, derrière, et UN petit objet droit au centre : un ou deux vrais logos (Claude, App
  Store…), une ou deux icônes de ses applications, ou une petite carte d'interface. Pas de capture d'écran, pas
  d'étiquette, pas de rotation. Décorative (`aria-hidden`). **Pour un nouvel article : ajouter une ligne à
  `COUVERTURES`** (la règle est écrite au-dessus du tableau) ; sans ligne, il prend le dessin de son thème. Jamais
  l'icône de l'application confidentielle ou de Calorie. Les chiffres viennent de l'article.
- **La barre du haut** (20/12/2026) : elle glisse hors de l'écran quand on descend et revient dès qu'on remonte
  (`useBarreCachee`). Elle affiche « Noé Calmes » sur /blog comme sur un
  article ; sur un article, le bouton dit « J'ai une idée d'application » sur ordinateur.
- **Les encadrés des articles** (`.encadre`, `.chiffre` dans `src/index.css`) : l'icône est centrée sur la ligne du
  titre et le grand chiffre est centré en hauteur sur son texte (Noé : « décalé, pas centré »). Icônes en SVG, plus
  d'emojis : leur hauteur change d'un appareil à l'autre. Les prochains articles en héritent sans rien faire.
- **« Tester mon idée en 2 min » retiré de partout** (Noé, 20/12/2026 ; le pied de page l'avait déjà perdu le 02/12) :
  blog, pages d'offre, tests. Les appels du milieu et de fin d'article, et les phrases des articles, mènent à
  l'appel de 30 minutes (`/rendez-vous`). La page `/audit-app` existe toujours (les pubs y mènent) mais plus aucun
  bouton du site n'y renvoie. `finalCta: 'audit'` ne change plus que le texte de l'appel (une idée à cadrer).
- **La largeur** : le blog et ses articles vont jusqu'à 1 200 px sur ordinateur (920 avant, Noé : « très réduit »),
  la barre du haut aussi sur ces pages. Cartes sans cadre, comme firstapp ; l'accueil du blog range les articles par
  thème, tous restent liés depuis la page.
- **En haut d'un article** : fil d'Ariane « Accueil / Blog » sans le titre répété ; au-dessus du titre, le thème, la
  date (celle de mise à jour s'il y en a une) et le temps de lecture (`MetaHaut`). Pas de signature sous
  l'accroche (retirée par Noé le soir même) : son nom est dans la barre du haut et dans le bloc auteur en fin d'article,
  qui mène à `/mon-histoire` (« Voir mes applications » retiré). Photo : `me.webp`, la même que dans la barre du haut (Noé, 20/12/2026). En bas de /blog, un seul bouton, l'appel, en
  bleu nuit comme le bouton flottant ; « Voir les tests » retiré (/quiz reste lié depuis les pages d'offre).
- **Le pied de page n'apparaît plus seul au chargement** : `App.jsx` réserve la hauteur de l'écran pendant que le
  blog se charge.
- **L'article** : titre, accroche, signature, grande couverture, puis sur ordinateur (1024 px et plus) deux colonnes : l'article à
  gauche, à droite le sommaire qui suit la lecture (`SommaireLateral`) et le bloc d'appel (`CarteAppel`), collés à
  l'écran. Sur téléphone : une colonne et le sommaire repliable. « À lire aussi » : trois cartes avec couverture.
- **L'accueil du blog** : l'article mis en avant et les cartes ont leur couverture, la date et l'auteur avec sa photo.
- **Le bouton d'appel flottant et la fenêtre au défilement** (`AppelFlottant`) : bouton en bas à droite après 600 px ;
  fenêtre « Tu as un projet d'application ? » une seule fois par visite, à 55 % de la page (sessionStorage), petite
  carte en bas, croix ou Échap pour fermer. Sur le blog, et sur toutes les pages d'offre par `EnteteSeo`
  (`src/PagesSeo.jsx`). Sur un article vu sur ordinateur, pas de bouton flottant : le bloc de droite le remplace.
  Pas sur l'accueil du site. Tous mènent au formulaire (`/rendez-vous`). Sur une page qui porte
  elle-même le formulaire (ressource LinkedIn), ils s'effacent dès qu'il est à l'écran (25/12/2026).

## La vitesse de l'accueil (21/12/2026)

L'accueil n'a pas de photo (voir plus bas). Mesuré sur téléphone avec Lighthouse : 50 sur 100 en ligne avant, 83 à 85
en local après. Cinq réglages, à ne pas défaire :

- **Le calendrier Cal.com attend** (`src/ReserverAppel.jsx`) : 1,8 Mo, il ne part qu'au premier geste du visiteur
  (toucher, défilement, clavier) ou quand le bloc est à moins de 1 500 px de l'écran. Blocage : 1,4 s → 0,4 s.
- **La galerie ne charge que l'application affichée** (`src/ExemplesMetier.jsx`, état `proche`) : les autres images
  partent quand la galerie entre dans l'écran. `loading="lazy"` ne suffisait pas, les scènes sont empilées.
- **Le titre part sans attendre** (`src/accueil.css`, `at-titre-entree`) : sans délai et à peine visible dès la
  première image. Un titre qui part d'invisible n'est compté par Google qu'à la fin de son attente.
- **Le bloc caché de l'accueil est hors du flux** (`scripts/generate-routes.js`, `position:absolute`) : sa marge de
  40 px faisait sauter toute la page quand React le remplaçait (CLS 0,05 → 0,005).
- **La police des titres est en woff2 et demandée dès le HTML** (`src/index.css`, `<link rel="preload">` dans
  `index.html`) : 30 Ko au lieu de 95. Les `.ttf` restent pour les scripts d'images (`scripts/og`, `scripts/guides`).

Mesurer : `npm run build && node scripts/photographier-pages.mjs`, servir `dist/` (`npx serve dist`), puis
`npx lighthouse@12 http://localhost:PORT/ --only-categories=performance --form-factor=mobile`. Ce qui reste : les
scripts de mesure Meta et Google (0,3 s de blocage), gardés tels quels pour ne perdre aucune visite des pubs.

Résultat sur PageSpeed le 21/12/2026 (accueil, téléphone et ordinateur) : vitesse 99, accessibilité 100, bonnes
pratiques 100, SEO 100. L'accessibilité a demandé trois retouches : le repère `<main>` autour du contenu
(`src/Accueil.jsx`), `role="img"` sur les étoiles des avis (`src/AvisClients.jsx`), et un gris plus foncé pour
« Expert en applications » (`.at-sous-nom`, `#6b6b6b`, contraste 5,3). Remesuré chaque lundi (commande `seo-lundi`,
étape 3 bis) ; les autres pages n'ont pas été remesurées ce jour-là.

## La photo des pages (20/12/2026)

Le site est une application React : le HTML envoyé contenait le texte pour Google, caché hors de
l'écran (`data-seo-prerender`), et un `#root` vide. Le visiteur voyait une page blanche jusqu'à la
fin du chargement du code (3,9 à 6,2 s sur téléphone pour l'article prix, Lighthouse).

- **Au déploiement**, après `npm run build`, `scripts/photographier-pages.mjs` ouvre chaque page
  du sitemap (sauf l'accueil, dont le film et les variantes dépendent de l'écran) dans un navigateur
  sans écran, attend qu'elle soit dessinée, et recopie le rendu dans `#root` (attribut
  `data-photo`). Il ajoute dans l'en-tête les feuilles de style et le code chargés en route
  (`Blog-*.css`, `Blog-*.js`), et retire le bloc caché pour Google (un seul H1). Google, Meta,
  Cal.com et Firebase sont bloqués pendant la photo.
- **Au chargement**, `src/main.jsx` sort la photo de `#root`, laisse React dessiner la vraie page
  invisible par-dessus, et l'affiche quand elle a son titre et que sa hauteur est stable trois
  images de suite : la photo part dans la même image, sans saut. Filet de 8 s.
- **Si l'étape échoue** (Playwright absent, page qui ne se dessine pas), la page garde son HTML
  d'avant : elle est juste plus lente. L'étape est en `continue-on-error` dans `deploy.yml`.
- **En local** : `npm run build && node scripts/photographier-pages.mjs`, puis l'aperçu
  `landing-page-dist` (`.claude/launch.json`, port 4790).
- **Piège** : une page dont le contenu dépend de la largeur de l'écran (`matchMedia`,
  `innerWidth`) ne doit pas être photographiée telle quelle ; c'est pourquoi l'accueil est exclu.

## La page refonte d'application web (20/12/2026)

`/refonte-application-web`, composant `PageRefonteWeb` de `src/PagesSeo.jsx`, câblée comme les
autres pages d'offre (App, pied de page « Refonte web », pré-rendu, sitemap, navigation des robots,
llms.txt, maillage). Raison et chiffres : `documentation/strategy/seo/README.md`, section du
20/12/2026.

**Le prix d'une refonte (23/12/2026, accord de Noé)** : une refonte COMPLÈTE se chiffre comme une création, autour de
10 000 € ; « Améliorer une partie seulement, le design ou un parcours, coûte bien moins cher. » suit toujours ce prix, sans
second chiffre, parce que le formulaire propose une refonte à partir de 1 000 €. Écrit à neuf endroits, à changer ensemble :
les deux pages refonte (`src/PagesSeo.jsx`), l'article `faire-evoluer-application-mobile` (`src/Blog.jsx` : résumé, question,
texte) et les textes pour les robots et `llms.txt` (`scripts/generate-routes.js`).

## La newsletter du blog (20/12/2026)

Un formulaire en bas de chaque article (`src/NewsletterBlog.jsx`, placé dans `src/Blog.jsx` avant « Pour qui »), et nulle part ailleurs : ni l'accueil, ni la liste `/blog`.

- **Promesse** (constante `CONSENTEMENT`, copiée mot pour mot dans Nowork `functions/newsletter/coeur.cjs`, un test Nowork compare les deux) : un email par mois, des conseils pour créer une application qui a du sens et qui rapporte vraiment, désinscription en un clic. La changer ici = la changer là-bas.
- **Envoi** vers la fonction Nowork `inscriptionNewsletter` (`https://europe-west1-devis-app-8e216.cloudfunctions.net/inscriptionNewsletter`), remplaçable par `VITE_NEWSLETTER_URL` pour tester sur le banc d'essai de Nowork. Aucun secret dans le site : la fonction n'accepte que les origines noecalmes.fr et localhost, limite par connexion et par jour, et ignore le champ piège `site`.
- **Ce que ça fait dans Nowork** : fiche « Newsletter » avec badge, liste « Newsletter » d'Emailing, désabonnement qui retire le badge. Détail : `nowork/documentation/systems/emailing.md`, « La newsletter du blog ».
- **Données** : `src/PolitiqueConfidentialite.jsx` (mise à jour du 20/12/2026) décrit la finalité, la base (consentement) et la durée (jusqu'à la désinscription).

## « Mon histoire » (16/12/2026)

Deux choses, ajoutées le même jour après le module Branding de l'accompagnement (le « WHO » de Noé) :

- **Un bloc au bas de l'accueil, juste avant Instagram** (`#qui-suis-je` dans `src/Accueil.jsx`, classes `at-moi*` de
  `src/accueil.css`). Place choisie par Noé (« à la fin, avant Instagram »). Forme arrêtée par lui après neuf essais :
  UNE photo (lui enfant devant un écran), « Moi c'est Noé » et une flèche vers sa tête, le petit titre « Qui je
  suis ? », SA phrase (« Tout petit, je me passionne pour l'informatique. ») et UN bouton, « Voir mon histoire ».
  Ce qu'il a refusé en chemin, à ne pas reproposer : plusieurs paragraphes à côté de la photo, quatre vignettes
  d'étapes, des dessins à la place des photos, une capture d'écran d'application, « Lire mon histoire » et « Voir
  toute mon histoire » (« toute » laisse croire qu'il en a déjà lu une partie).
  « Moi c'est Noé » et la flèche sont ÉCRITS par-dessus la photo (`figcaption` + SVG, tailles en `cqw`), pas dans
  l'image : nets à toute taille, jamais collés au bord. La flèche a la couleur de la marque, la même que
  « l'informatique » ; sur le mur gris elle paraît plus bleue, c'est un effet d'optique.
  Pour garder l'alternance des fonds, Instagram est passé sur fond gris et le dernier bouton sur fond clair.
- **La page `/mon-histoire`** (`src/MonHistoire.jsx`, `src/mon-histoire.css`, classes `mh-*`). Une page À PART, et
  surtout PAS une page de blog (Noé : « j'ai jamais demandé un mode blog ») : ni fil d'Ariane, ni « Voir mes
  réalisations », ni liste de profils. Six moments, le texte et l'image changent de côté de l'un à l'autre : tout
  petit, à 18 ans, les premières applications (le seul bloc sombre : « Elles marchent. Mais elles ne rapportent
  rien. »), le déclic (« Pour moi, le code, c'est 20 % du succès », montré par une barre 20 / 80), « +1 million de
  téléchargements », aujourd'hui (trois de ses applications sur téléphone). Elle finit sur UN bouton, « Discuter
  avec Noé ».
  Règles d'écriture, données par Noé : sa cible n'est pas technique. « Elles marchent » (pas de panne) et « elles
  rapportent » (de l'argent) ne sont jamais confondus ; pas de « décollent », pas de « ce qui décide du revenu »,
  pas de « à quel moment » (c'est à lui de le savoir, pas au client) ; les sites et les logiciels n'y sont pas ;
  « 20 % » est SON avis (« Pour moi »), jamais un fait ; le million est dit sans nom, sans icône et sans parler
  d'argent ; peu de texte, des titres et des images de taille modeste.
  Elle est déclarée dans `scripts/generate-routes.js` (`SOURCES_META`, `sectionRoutes`, `corpsSeoPages`, lien du
  pré-rendu de l'accueil) : son titre et sa description vivent dans `appliquerMeta` de `MonHistoire.jsx`, entre
  guillemets doubles, le script les lit.

**Reste à faire.** Les photos (`public/assets/images/profile/noe-*.webp`) sont des captures de son Canva, mises en
ligne telles quelles à sa demande : à remplacer par les fichiers d'origine. Et « D'où je viens » de `/a-propos`
raconte encore l'ancienne histoire (300 000 utilisateurs, presque pas d'argent) : à accorder avec `/mon-histoire`.

## L'accueil (depuis le 27/11/2026)

**noecalmes.fr affiche depuis le 27/11/2026 la page construite sur `/accueiltest`** (Noé : « remplace la landing page
noecalmes.fr par accueiltest », puis « supprime l'ancienne, accueiltest devient la page d'accueil »). L'adresse est
`noecalmes.fr/`, rien d'autre.

- **Le code** : `src/Accueil.jsx` et `src/accueil.css` (classes préfixées `at-`), prise de rendez-vous
  `src/ReserverAppel.jsx` (section « Prise de rendez-vous par Cal.com » plus bas). `src/App.jsx` rend `Accueil` pour
  `/` et pour toute adresse sans page propre.
- **L'ancien accueil est supprimé** : son code dans `App.jsx` (et le carrousel `src/AppShowcase.jsx`, qui ne servait
  qu'à lui ; ses styles `app-showcase.css` restent, `ExemplesMetier` et `/projets` s'en servent). Dernier état
  complet : commit `c8a13b3`. Sa documentation est archivée : `documentation/archive/architecture/ancien-accueil-2026-10.md`.
- **`/accueiltest`** n'existe plus : l'adresse renvoie à `noecalmes.fr/` (`history.replaceState`).
- **Pour les robots**, `scripts/generate-routes.js` lit `src/Accueil.jsx` : texte du composant, puis ses tableaux
  `ETAPES`, `ENGAGEMENTS` et `QUESTIONS` (rendus par des `.map()`, lus par `lireTableauAccueil`, jamais recopiés),
  titre « Je transforme ton idée en application qui rapporte vraiment. ». La FAQ balisée de l'accueil reprend ses dix
  `QUESTIONS`.
- **L'accueil parle aussi à celui qui a déjà une application et à celui qui veut une maquette (23/12/2026, accord de
  Noé)**, parce que le formulaire propose les trois. Créer une application reste le message principal : le titre, la
  phrase dessous et le film ne changent pas. Quatre changements dans `src/Accueil.jsx` :
  - « Pour qui » : plus de montant (« autour de 10 000 € » faisait partir celui qui veut une maquette à partir de
    1 000 €) : « Tu as un budget prêt pour ton projet. », et dans les « Non » « Tu n'as encore aucun budget. ». Un
    « oui » en plus : « Tu as déjà une application, et elle ne te rapporte pas assez. »
  - La FAQ : « J'ai déjà une application, on peut l'améliorer ? » et « Je veux seulement une maquette, c'est
    possible ? » (pas de « Tu peux… ? » dans une question : c'est le visiteur qui parle). Retirées, la page y répond déjà :
    « Je n'ai qu'une idée, c'est trop tôt pour t'appeler ? » et « Quelle différence avec une agence ? ».
    **« Autour de 10 000 € » n'est plus écrit que là**, à « Combien coûte une application ? ».
  - « Pourquoi avec moi » : « La différence ne vient pas du code, mais de la psychologie de tes utilisateurs. »
  - Le bouton de la barre du haut : « J'ai un projet » (avant, « J'ai une idée »).
- **La section « Pas juste une application. Une vraie marque. » (27/12/2026, accord de Noé)** : entre « Mes
  réalisations » et « Pourquoi avec moi » (`#marque`, classes `.mq-*`). Le visiteur vient de voir de vraies applications ;
  il voit ensuite qu'une application repart avec son logo, ses couleurs et son univers. Ordre voulu par Noé : le titre,
  une phrase (« Le logo, les couleurs, les écrans : tout l'univers de l'application. »), les images,
  puis la phrase de fin (« On ne retient pas une application. On retient une marque. C'est elle qu'on reconnaît, qu'on
  recommande, et qui donne de la valeur au projet. »). Règles : texte NEUTRE, sans « je » ni « tu » ; ni « branding », ni
  « écosystème » (sa cible ne dit pas ces mots) ; pas d'« affiches » dans le texte (elles sont dans le pack de lancement,
  pas dans l'application) ; aucune promesse de revente. La marque montrée est **inventée pour cette section** (« pala »,
  un club de padel) : aucun client, donc aucun accord à demander ; ne pas la remplacer par la marque d'un client sans son
  accord. Six images dans `public/assets/images/marque/` (`pala-logo.svg`, `pala-icone.svg`, `pala-telephone.webp`,
  `pala-terrain.webp`, `pala-panneau.webp`, `pala-club.webp`) : la disposition d'une planche de marque, quatre colonnes
  sur ordinateur, deux sur téléphone. Pas de film (essayé, refusé par Noé). La phrase de fin est grossie et sa
  deuxième ligne, « On retient une marque. », est soulignée d'un trait violet tracé à la main (`.mq-trait`) : une
  ligne de stylo fine, un peu ondulée, qui monte vers la droite, du « O » au point, un peu sous le texte (Noé,
  27/12/2026, réglé avec lui au pixel : « léger, plus naturel, plus main »). Essayés et refusés le même jour :
  l'encadré, le trait épais, le trait droit et régulier, le trait décalé à droite. Le même soir, à sa demande : la
  ligne « On retient une marque. » est écrite en violet (`#665dff`, celui du trait) et le trait est raccourci de 4 % de
  chaque côté, toujours centré (il a choisi entre 4 % et 8 %). Ne pas y retoucher sans lui.
  Les deux images extérieures (`pala-panneau.webp`, `pala-club.webp`) portent la lumière du lieu, très légère (Noé,
  27/12/2026 : « prendre en compte que c'est dehors ») : l'affiche est imprimée et éclairée par ses quatre spots
  (plus claire en haut, couleurs moins vives qu'un écran, un peu de grain), l'enseigne est un caisson lumineux
  (plus fort au centre, un halo discret sur la façade). Même cadrage, mêmes noms de fichiers. La section reste AVANT « Pourquoi avec
  moi » : le visiteur voit (réalisations, puis marque), ensuite il lit les arguments.
- **Le logo est compris (27/12/2026, accord de Noé)** : dans la maquette seule comme dans l'application. Trois textes le
  disent : la réponse de la FAQ « Je veux seulement une maquette, c'est possible ? » (« Oui. Ton logo, tes couleurs et tes
  écrans, pensés pour… ») et le choix « maquette » du formulaire (`detail` dans `src/demandeAppel.js` : « Le logo, les
  couleurs et les écrans. »). Et l'étape 4 des pages `/application-mobile-sur-mesure` et `/application-web-sur-mesure` :
  « Une fois ton devis signé, je dessine ton logo et les écrans de ton application. » Noé préfère ces trois mots à « charte graphique », que tout le monde ne comprend pas. Pas de
  question en plus dans la FAQ (il y en a déjà beaucoup), et pas de « compris dans chaque application » dans la section
  « Une vraie marque » (le visiteur le sait, et la section a déjà assez de texte). La fiche de positionnement a le détail.
- **La phrase sous le titre (depuis le 17/12/2026)** : « Tu as déjà une activité et des clients ? Il ne te manque plus
  que l'application. » C'est la phrase de Noé, la même que sur sa bannière LinkedIn. Elle dit à qui il parle sans fermer
  la porte à celui qui a seulement une idée : c'est une question, et la FAQ répond « oui » à l'idée sans rapport avec le
  métier. Avant : « Tu connais ton métier. On en fait une nouvelle source de revenus. » Elle est écrite à deux endroits,
  à changer ensemble : `src/Accueil.jsx` et `PHRASE_ACCUEIL` dans `scripts/generate-routes.js` (le bloc servi aux robots
  avant que React soit monté).
- **Deux phrases ajustées le même jour (17/12/2026, 18 h, accord de Noé)**, après relecture de l'accueil face à son
  profil LinkedIn. (1) Bloc « Pourquoi avec moi » : une troisième ligne sous « Toi… / Moi… », « Ensemble, on en fait une
  nouvelle source de revenus. » (`.at-roles-nous`). C'est la seule phrase de l'accueil qui dit « nouvelle source de
  revenus » depuis le changement de la phrase sous le titre ; elle ne dit pas « en plus de ton activité », pour valoir
  aussi pour celui qui n'a qu'une idée. (2) Bloc « Pour qui », premier « Oui, si… » : « Tu as déjà une activité et des
  clients. Ou une idée d'application, et tu sais à qui elle s'adresse. » (avant : « Tu as une idée d'application. Encore
  mieux si tu as déjà des clients ou un réseau prêts à l'utiliser. »). Les deux portes y sont : celui qui vient de
  LinkedIn (des clients, pas forcément d'idée) et celui qui vient des pubs (une idée). Le film du haut ne change pas :
  il part de l'idée et finit sur « Il ne te manque plus que l'application ». La ligne rouge reste le budget.
- **Retiré à la mise en ligne** : le titre d'onglet « Page test » et la balise `noindex, nofollow` que la page posait
  elle-même.
- **Ordre de la fin de l'accueil depuis le 27/11/2026** (Noé) : « Pour qui », puis les avis (Trustpilot, puis
  WhatsApp), puis « 30 minutes avec Noé » et le calendrier, puis les questions, Instagram, et un dernier bouton
  « Discuter avec Noé » (section `#dernier-appel`) qui mène au calendrier. Avant, les avis étaient sous le calendrier
  et la page finissait sur Instagram. L'avis Trustpilot de Lucie (il annonçait la maquette gratuite, que le site ne
  dit pas) est remplacé par celui de Charly, recopié mot pour mot.
- **Le bloc « Ce que rapporte l'application d'un client » (18 450 € en décembre 2025, nom masqué) est MASQUÉ**
  depuis le 27/11/2026 au soir, à la demande de Noé (« masque, on réactive plus tard »), après quelques heures en
  ligne le même jour. Rien n'est supprimé : `src/ApercuResultat.jsx` reste, et `Accueil.jsx` le réaffiche après
  « Pourquoi moi » dès que `AFFICHER_RESULTAT` repasse à `true`. Ne pas le réactiver sans que Noé le demande. Hors du
  texte servi aux robots. Si l'application ne fait plus ces montants, écrire le mois ou retirer le bloc.
- **La preuve Calorie (« 13 000 €/mois ») a quitté tout le site le 27/11/2026** (section suivante).
- **`/rendez-vous`** (noindex) s'appelle « Réserver un appel avec Noé » et descend au formulaire (au calendrier Cal.com jusqu'au 25/12/2026).
- **L'onglet qui appelle au retour** (`src/App.jsx`, pages de vente seulement) : depuis le 02/12/2026, 10 secondes après
  que la personne a changé d'onglet, le titre alterne toutes les 3 secondes entre « Ton app t'attend » et « 30 min
  offertes », et l'icône porte un point rouge ; tout revient dès qu'elle revient. Pas de faux « (1) ». « Ton app
  t'attend » remplace « Ton idée t'attend » depuis le 27/12/2026 (mots de Noé, qui lève ici la règle « pas de app »). Avant : « Parlons de ton idée d'app » au bout d'une minute (et « Maquette offerte pour ton app » jusqu'au 27/11).
- **Ni bouton WhatsApp flottant ni chatbot** sur l'accueil : WhatsApp passe par l'icône de la barre du haut.
- **« Pas encore prêt à écrire ? »** (le lien vers le test de l'idée, en bas de page) est **masqué** depuis le
  27/11/2026 (Noé : « juste masque, peut-être plus tard je rajoute »). Le bloc vit dans `src/AccueilAudit.jsx`, hors
  du texte servi aux robots ; pour le remettre, poser `<AccueilAudit />` avant `<Footer />` dans `Accueil.jsx`.
- **La carte « Coaching sportif » du carrousel** porte la pastille « Maquette d'application » (27/11/2026, Noé :
  « pour application »), pas « Application » : le projet n'est pas construit (devis envoyé, pas signé). Ses images
  montrent le nom et le logo « Pulso » d'un projet de prospect : il a donné son accord (Noé, 27/11/2026).
- **La carte « Bien-être » (Plouff Habitudes) du carrousel, refaite le 26/12/2026** : le site plouff-habitudes.com a
  été refait la veille. L'ordinateur montre son nouveau haut de page (`exemples/plouff-site.webp`, capture du site en
  ligne à 1440 x 810, ramenée à 1245 x 700). Le téléphone montre un AUTRE écran que l'accueil de l'application, déjà
  visible dans le site : « Un moment pour toi » (`captures/plouff-moment.webp`, découpé dans le visuel de la boutique).
  Règle : jamais le même écran sur l'ordinateur et sur le téléphone. La page `/projets` n'est pas touchée (Noé,
  25/12/2026) : elle garde `exemples/plouff-ordinateur.webp` et `captures/plouff-habitudes.webp`, à ne pas supprimer.
- **La carte « Immobilier » (Bailora) du carrousel, refaite le 26/12/2026** : le site bailora-app.fr a été refait le
  même jour. L'ordinateur montre son nouveau haut de page (`exemples/bailora-site.webp`, capture du site en ligne à
  1440 x 810, ramenée à 1245 x 700). Le téléphone montre un AUTRE écran que l'accueil de l'application, déjà visible
  dans le site : le suivi des loyers (`captures/bailora-loyers.webp`, capture de l'application à 660 x 1320). La page
  `/projets` n'est pas touchée : elle garde `exemples/bailora-ordinateur.webp` et `captures/bailora-accueil.webp`, à
  ne pas supprimer.
- **La carte « Réveil » (WakeUp Alarme) du carrousel, refaite le 26/12/2026** : le site wakeupalarm.app a été refait
  le même jour. L'ordinateur montre maintenant ce site (`exemples/wakeup-site.webp`, capture du site en ligne à
  1440 x 810, ramenée à 1245 x 700) à la place du visuel de présentation. Le téléphone garde l'accueil de
  l'application, qui n'est pas l'écran montré dans le site. La page `/projets` n'est pas touchée : elle garde
  `exemples/wakeup-ordinateur.webp`, à ne pas supprimer.
- **La carte « Automobile » (SmoothRide) du carrousel, refaite le 26/12/2026** : le site smoothride.fr a été refait
  le même jour, en clair. L'ordinateur montre son nouveau haut de page (`exemples/smoothride-site.webp`, capture du
  site en ligne à 1440 x 810, ramenée à 1245 x 700). Le téléphone garde la navigation (`captures/smoothride-navigation.webp`),
  claire elle aussi et différente de l'écran montré dans le site. Image refaite le soir même après deux retouches du
  site (bouton Google Play noir dans le bloc du bas, écran du téléphone sans le logo). **Exception voulue par Noé** : la
  page `/projets` montre elle aussi cette image (« change l'image, et aussi sur /projets », 26/12/2026) ; rien d'autre
  n'y a changé. `exemples/smoothride-ordinateur.webp` n'est plus utilisée. Le même soir, smoothride.fr est repassé en
  noir par défaut (avec un bouton clair / sombre) : l'image est la capture du site noir, sur l'accueil et sur `/projets`.
  Dernier choix de Noé (26/12/2026, 18 h 50) : ici il veut **la version blanche**, avec l'écran du téléphone **sans
  l'icône ni le nom de l'app**. L'image n'est donc plus une capture brute du site en ligne : c'est le site en clair,
  photographié en local avec cet écran sans logo (la ligne `.srv-brand` retirée dans la capture de la maquette).
  Image refaite à 19 h 30 avec le fond léger du haut de page (la grande bosse pâle derrière le téléphone).
- **La carte « Chauffeur privé » du carrousel, refaite le 26/12/2026 au soir** (Noé : « refaire les deux écrans,
  vraiment wow », puis « une belle carte derrière, pas une vraie photo de voiture ») : les deux images
  (`exemples/chauffeur-ordinateur.webp`, `exemples/chauffeur-telephone.webp`, mêmes dimensions qu'avant) ne sont plus
  des captures de `/maquette/portier`. Ce sont deux écrans dessinés pour l'occasion puis photographiés. Le code qui
  les a fabriqués (`scripts/exemples/chauffeur/`) a été retiré du dépôt le soir même, à la demande de Noé (« c'est que
  pour la capture ») : pour les refaire, le reprendre dans l'historique git (commit `a25138d`). La carte est une vraie
  carte de Bordeaux en relief (données OpenStreetMap, tuiles OpenFreeMap, sans clé), recolorée ; le crédit reste
  écrit sur l'image. L'itinéraire est un vrai trajet routier. La voiture est une image générée, détourée. Charte :
  panneaux d'encre, ville couleur pierre, accent champagne, un seul bouton clair. La page `/projets` montre les mêmes
  images. La page `/maquette/portier` garde son ancienne charte bleue.
- **La carte « Mariage » du carrousel, refaite le 26/12/2026 au soir** (Noé : « pas beau, beaucoup d'éléments,
  trouver sa DA », et « la charte graphique est pas mal ») : les deux images (`exemples/mariage-ordinateur.webp`,
  `exemples/mariage-telephone.webp`, mêmes dimensions qu'avant) ne sont plus des captures de `/maquette/oui`. Les
  couleurs d'origine sont gardées (vert forêt, ivoire, terre cuite). Téléphone : un faire-part, la photo des mariés
  sur tout l'écran, leurs noms en grandes lettres, une seule question et le bouton « Oui ». Ordinateur : la photo, le
  grand « 84 oui », trois invités à placer, et la salle vue du dessus (tables, chaises sans initiales, piste en
  rectangle dans l'angle). Logo : celui de Noé (un cœur tracé d'un seul trait, qui se lit comme la coche du « oui », blanc sur terre cuite ; il a remplacé les alliances le soir même, « pas de trucs alliance »). Navigation (Noé, le même soir : « je ne veux pas de template », les deux écrans d'ordinateur avaient la même colonne d'icônes) : le mariage garde sa colonne verte, mais les icônes sont des mots écrits de bas en haut, comme le dos d'un album ; le chauffeur n'a plus de colonne, la carte prend tout l'écran et la navigation flotte en pastille (son logo, un P tracé dessiné par Noé, puis « En direct », « Courses », « Factures »). Une prochaine carte du carrousel ne reprend ni l'une ni l'autre. Visages de
  banque d'images ordinaires (Noé : « une personne moins connue »). Le code qui a fabriqué les images a été retiré
  du dépôt à la mise en ligne, comme pour le chauffeur : le reprendre dans l'historique git (commit `a25138d`,
  dossier `scripts/exemples/mariage/`). La page `/projets` montre les mêmes images. `/maquette/oui` garde son
  ancien dessin. Ordre (Noé, le même soir : « mets dans la landing page après SmoothRide ») : la carte est la
  deuxième du carrousel de l'accueil, et la première de la rangée des maquettes de `/projets` (elle ne se mélange
  pas aux réalisations, règle de la page).
  Ordre du carrousel de l'accueil arrêté ce soir-là : SmoothRide, Mariage, Bailora, Chauffeur privé, WakeUp
  Alarme, puis Bien-être (la carte coaching reste masquée).
- **La page `/projets`, le 26/12/2026 au soir** (Noé : « dans projets, mets les nouveaux écrans Bailora, WakeUp ») :
  Bailora y montre `exemples/bailora-site.webp`, WakeUp Alarme `exemples/wakeup-site.webp`,
  comme le carrousel de l'accueil. Rien d'autre n'a changé sur la page ; Plouff y garde ses anciennes images.
  `bailora-ordinateur.webp` et `wakeup-ordinateur.webp` ne sont plus utilisées ; `bailora-accueil.webp` sert encore à
  la page « Mon histoire ».
- **Le téléphone de Bailora, 26/12/2026 à 18 h 56** (Noé : « remets l'écran Bailora comme avant, celui du mobile, le
  premier, sur projets et sur la landing ») : le carrousel de l'accueil ET `/projets` montrent de nouveau le premier
  écran de l'application (`captures/bailora-accueil.webp`), à côté du site refait. La règle « jamais le même écran sur
  l'ordinateur et sur le téléphone » ne s'applique donc plus à cette carte : c'est son choix. `captures/bailora-loyers.webp`
  ne sert plus.
- **L'image du site Bailora, 26/12/2026 à 19 h 14** (`exemples/bailora-site.webp`, accueil et `/projets`) : Noé ne veut
  pas « Bientôt disponible » sur CETTE image. Elle est donc photographiée en local, avec les libellés que le site
  affichera une fois l'application publiée (« Télécharger sur l'App Store », « Disponible sur Google Play ») ; le vrai
  site bailora-app.fr garde « Bientôt disponible » tant que les liens des stores sont vides. À refaire depuis le site en
  ligne le jour où l'application est publiée.

## L'offre du Drive sur tout le site (27/11/2026)

Noé : « dans la landing page, positionnement, cible et prix, mets tout à jour en fonction du Drive Banger Offer », et
« passe à 30 min partout ». Source : le dossier Drive « Création de l'offre » (« Offre : ce qu'il faudra changer après
validation », partie « Le site », et « Mon offre sur une page »). Ce qui vaut partout, accueil compris :

- **Le prix : un seul chiffre**, « autour de 10 000 € », selon la taille et la complexité du projet ; en agence,
  « 30 000 à 60 000 € » sur tout le site depuis le 20/12/2026 (Noé ; avant, « autour de 30 000 € », médiane du
  baromètre 2026 de La Fabrique du Net, qui reste citée dans l'article sur le prix). Jamais « à partir de » (il attirait des
  personnes hors cible et a fait peur à un prospect qui l'était), jamais une fourchette (le visiteur retient le chiffre
  du bas), jamais un prix par support. « Ta fourchette dès le premier appel, ton prix fixe dans ton devis. » Les
  tableaux de paliers de `/application-mobile-sur-mesure`, `/application-web-sur-mesure`, `/refonte-application-mobile`
  et des articles sont retirés ; ce qui fait varier le prix reste, sans chiffre. Les scénarios de calcul du blog (« une
  application à 8 000 € se rembourse avec… ») restent : ce ne sont pas des prix de Noé.
- **Le délai : « 1 à 2 mois »** (environ 1 mois sur le web, 2 mois sur mobile, 2 mois et demi pour les deux), avec sa
  condition quand la place le permet : le développement ne prend pas de retard, ce qui allonge, c'est la société et la
  validation des comptes par Apple et Google. Plus de « 45 jours », ni de « 4 à 6 semaines de développement ».
  L'article MVP s'appelle « MVP d'application mobile : lancer ton idée en 1 à 2 mois ».
- **La cible : le professionnel qui a déjà son activité et ses clients.** Les blocs « Pour qui, et pour qui pas » des
  pages d'offre reprennent les lignes du Drive : pas pour celui qui cherche le prix le plus bas, qui veut juste un
  développeur qui exécute, ou dont le budget n'est pas prêt.
- **La preuve : la messagerie au million de téléchargements, sans son nom** (« j'ai conçu la première version d'une
  application qui dépasse aujourd'hui le million de téléchargements »). Seule `/projets`, non indexée et envoyée par Noé
  lui-même, garde le nom Hush (décision de Noé du 26/11/2026).
- **Calorie : plus de nom nulle part.** Retirée des pages ; dans les articles qui reposent sur l'exemple, au passé et sans
  nom, avec la formule du Drive : « une application que j'ai conçue a généré jusqu'à 13 000 € par mois ».
- **La maquette n'est plus un cadeau** : jamais « gratuite » ni « offerte ». **Depuis le 25/12/2026, Noé ne l'offre plus à
  personne** : plus aucune page ne promet de voir l'application avant de signer. On dit « avant de signer, tu as ton cahier des charges,
  avec tout ce qui sera fait, et ton prix fixe » (Noé : « dans le devis, il y a le cahier des charges aussi »), puis « tu valides
  tes écrans avant que je développe » (pages d'offre, quatre articles, textes pour les robots ; dans la FAQ, Noé a retiré la
  phrase sans la remplacer). La maquette est la première étape du projet, après le devis signé (ordre confirmé par Noé). Le même
  jour, l'étape 1 des quatre pages d'offre devient « Tu me parles de ton projet » : le bouton ouvre le formulaire, le créneau vient
  après, s'il en veut un. Les boutons gardent « Réserver mon appel gratuit ». Avant ce jour, on disait « tu vois ton application avant de
  t'engager », et « tu ne paies ton application qu'après l'avoir vue et avoir signé ton devis ». Jusqu'au 06/12/2026 :
  « avant de payer » et « tu ne paies rien avant… », faux depuis que la maquette a un prix (offerte seulement au bon
  prospect) : voir `documentation/context/positionnement.md`, « Le parcours d'un prospect et la maquette ».
- **Accueil, 07/12/2026 (Noé)** : la carte d'engagement « Tu la vois avant de t'engager » est remplacée par « Tu suis
  tout, chaque semaine » (« Un point chaque semaine », sans dire écrit ou visio) : elle était fausse pour celui qui paie
  sa maquette, et le site ne parle plus du tout de la maquette (offerte ou payante, Noé tranche à l'appel). Depuis le
  23/12/2026, la maquette SEULE est dans le formulaire et dans la FAQ de l'accueil ; la maquette offerte ne s'annonce toujours pas. La carte du
  prix ne parle plus des ajouts (« ça fait peur ») : « Tout ce qui est écrit dans ton devis est compris, jusqu'à
  l'application finie. » « Pour qui » : « Tu as une idée d'application. Encore mieux si tu as déjà des clients ou un
  réseau prêts à l'utiliser. » La ligne rouge reste le budget, pas le métier. L'étape 2 ne change pas.
- **L'appel : 30 minutes, partout.**
- **Le titre Google de l'accueil** (Noé : « c'est toi l'expert, tu ferais quoi ? ») : « Ton application mobile ou web, vue
  avant de payer | Noé Calmes » (62 caractères ; sans « & », que le contrôle du build compte « &amp; », cinq
  caractères, sur une limite de 65). Le mot cherché reste, la promesse de revenus sort (le Drive : « je ne promets pas des revenus », elle attire ceux qui veulent de l'argent sans budget), et
  il dit ce qu'aucun concurrent ne dit. Description : « Tu as déjà ton activité et tes clients ? En 1 à 2 mois, ton
  application est en ligne, et tu la vois avant de payer. Réserve un appel gratuit de 30 minutes. » (`META_HOME` et
  `index.html`). Avant : « Application mobile & web qui génère des revenus ». **Le titre du haut de page ne change
  pas** (« Je transforme ton idée en application qui rapporte vraiment. », « une nouvelle source de revenus ») :
  c'est l'accroche de Noé, que le Drive veut travailler avec le coach. (La phrase sous le titre a changé le 17/12/2026 :
  voir « L'accueil ».)

Pas encore aligné :

- **L'audit de `/audit-app`** calcule ses estimations avec une IA, dont les consignes vivent dans
  `src/audit-app/backend/prompts.ts` (projet Firebase à part, déployé à part) : elles disent encore « autour de 5 000 à
  6 000 € » pour un projet simple, et `orchestrator.ts` a ses propres textes de repli. Le site n'a changé que le texte de
  repli de l'écran (`AuditAppVerdict.jsx`).
- **Les documents de `documentation/strategy/`** gardent l'ancien discours, sauf le script d'appel et la prospection
  Meta, passés à 30 minutes : ce sont des archives de travail.

## Film du hero

En haut de l'accueil, un film de 59 secondes en motion design (voix off à la troisième personne et bruitages,
pas de musique : Noé a écouté deux essais avec un fond musical le 02/12/2026 et a gardé la version sans). C'est le
film v12, en ligne depuis le 2 décembre 2026 ; il finit sur « Réserve ton appel gratuit, juste en dessous. ».
La phrase « Regarde la vidéo avant de réserver ton appel. », entre la vidéo et le bouton, est retirée le 02/12/2026
(Noé) : le film amène lui-même au bouton. Sur ordinateur, UN SEUL bouton, au-dessus de la vidéo, sans flèche (Noé, 02/12/2026 : pas de bouton sous la vidéo sur ordinateur, ne pas le reproposer). Sur téléphone, le bouton est sous la vidéo. Le dernier bouton de la page, « Discuter avec Noé », porte une bulle de discussion à la place de la flèche.
Code : `src/HeroVideo.jsx` et `src/hero-video.css`.
Depuis le 03/12/2026, c'est le montage 11 du même film (« chaque mois à son fondateur » écrit à l'écran, ombres des
icônes réparées, un son sur la courbe des 40 000 €, sons un peu moins forts), puis le montage 12 le même jour : **« plus de 30 000 € chaque mois »** à la place de 40 000 (Noé s'était trompé de chiffre),
à l'écran et dans la voix (seule la fin de la phrase est remplacée). Numéro v14 pour le cache.
Fichiers : `public/assets/videos/hero-v14-1080.mp4` (ordinateur), `hero-v14-720.mp4` (mobile,
connexion lente, économiseur de données) et la miniature `hero-v10-miniature.webp` (et `-960`), celle du film d'avant (« Ton application va décoller. »), gardée par Noé.
Les sources (textes, scènes, repères de la voix, sons, fabrication) sont dans `content/video-hero/v12/`.
La voix : ElevenLabs « Victor », modèle Eleven v3 (suivi dans le Projet Claude « landing-page »).
Pour publier un nouveau montage, changer le numéro dans les noms de fichiers (v15…) : le navigateur ne ressert pas l'ancien film en cache.

Le lecteur reprend celui d'Ikovaline (ikovaline.com), à la demande de Noé :

- Tant que la vidéo n'a rien montré, une miniature est posée dessus, comme chez Ikovaline (une « diapo »,
  peu d'éléments) : le fond blanc du film (celui de « En 2026, un vrai pari »), « Ton application va
  décoller. » (« Ton app va décoller. » jusqu'au 11/10/2026, Noé : « mets plutôt ton application ») centré en haut (« décoller. » dans le dégradé violet, comme dans le film) et une courbe qui reste à plat
  puis monte vers le haut à droite jusqu'à un point violet, avec un léger dégradé dessous. La phrase est
  plus petite que le titre du hero, pour qu'il reste le plus gros de la page. Tout tient dans les deux
  tiers du haut : sur ordinateur, on ne voit que le haut de la vidéo à l'arrivée, et en descendant on la
  lance (« mets-toi à la place de l'utilisateur », Noé) ; sur téléphone, la barre du lecteur couvre le
  dernier tiers. Choisie par Noé le 10/10/2026 (« l'image courbe 1 ») parmi trois : la courbe, des barres
  qui montent, la carte « Revenus » du film. Sa demande : « un graphique qui monte, pour faire ressentir
  ton app va décoller », sur ce fond blanc, sans les dés ni le texte. Refusés avant : une vraie image du
  film (« Ils paient chaque mois. », le téléphone et trois abonnements, sur violet puis sur blanc : « trop
  de design, trop d'éléments »), « Et si ton idée décollait ? » avec une courbe fine en flèche (« pas
  beau »), l'image « 8 apps sur 10 » (« ça donne pas envie de regarder »), une couverture avec sa photo
  et « Regarde la vidéo » (« pas ma tête »), le titre du hero répété. Source :
  `content/video-hero/v10/src/miniature.cjs`.
- Le film se charge en fond 0,7 s après l'affichage, mais ne démarre que quand on fait défiler la page
  jusqu'à lui (demande de Noé, octobre 2026) : au moins 24 px de défilement et la moitié de la vidéo à
  l'écran. Il joue alors seul et en boucle, depuis le début. Pourquoi : au chargement, on lit le
  titre ; s'il partait tout de suite, on raterait son début.
- **Ce premier départ essaie le son** (Noé, 11/10/2026 : « Ikovaline met le son direct ; force le son, et si
  ça ne marche pas, affiche le son comme maintenant »). C'est le navigateur qui décide, pas le site : il
  accepte quand la personne a déjà touché la page, ou sur un ordinateur où elle a souvent écouté des vidéos
  du site (c'est pour ça qu'Ikovaline parle chez Noé) ; il refuse toujours sur iPhone et dans le navigateur
  d'Instagram ou de Facebook, sans un geste. Donc la plupart des visiteurs des pubs voient encore la vidéo
  partir muette, avec « Activer le son ». Refusé même muet : le gros bouton « Lancer la vidéo ». Code :
  `demarrer` dans `src/HeroVideo.jsx`.
- Une barre reste toujours visible en bas de la vidéo : lecture/pause, avancement (clic ou glisser),
  « Activer le son », plein écran. Un clic sur la vidéo la met en pause ou la relance. Clavier : espace,
  M, F, flèches. À la fin, elle reprend au début (boucle), comme chez Ikovaline.
- En plus d'Ikovaline : le premier geste pour la regarder (lecture, « Activer le son », clic sur la
  vidéo, plein écran) la lance avec le son, depuis le début, pour entendre le film en entier. Ensuite,
  le bouton coupe et remet le son sans revenir en arrière.
- Une fois partie, elle se met en pause sous 15 % à l'écran, même avec le son, et reprend là où elle
  était quand elle revient. Si elle est sortie entièrement de l'écran, la miniature revient, et au retour
  le film repart du début, sans le son, quand on en voit la moitié (demande de Noé du 10/10/2026 : « si
  je reviens, ça revient au début »). Sans le son, on n'a pas une voix qui surgit en remontant la page ;
  « Activer le son » le relance avec le son, depuis le début. Dans un onglet masqué : en pause si elle est
  muette, elle continue avec le son.
- Plein écran : le bloc entier sur ordinateur, Android et iPad (la barre s'efface quand la souris ne
  bouge plus) ; le lecteur natif sur iPhone.
- Lecture automatique refusée (iPhone en mode économie d'énergie, Safari ou Firefox réglés pour bloquer,
  navigateur intégré d'une application) ou non souhaitée (`prefers-reduced-motion`, économiseur de
  données, rien n'est chargé d'avance) : l'affiche reste, avec un gros bouton « Lancer la vidéo », qui la
  lance avec le son.

## Maquettes

Les maquettes HTML faites a la main vivent dans la landing page avec des routes `/maquette/...`.

**Telecharger les ecrans d'une maquette** (9 decembre 2026, maquette vendue seule de Nowork) :
`src/maquette-commun/Telechargement.jsx`. `<Ecran nom="…">` autour de chaque ecran ajoute son bouton
« Telecharger l'image » ; `<TelechargerTout nomProjet="…" />` donne un .zip de toutes les images, dans l'ordre.
L'image est rendue par le navigateur (`html-to-image`), seules les polices ecrites sur les ecrans sont embarquees
(`telechargement.js`, teste par `npm test`). Les photos d'une maquette se rangent dans `public/`, jamais chargees
depuis un autre site : un site qui refuse la copie laisse un rond gris dans l'image. Methode :
`nowork/documentation/guides/creation-maquette-seule.md`.

Ne pas confondre avec Nowork :

- `/maquette/smoothride`, `/maquette/aretha`, `/maquette/cvc-assist` = pages landing page.
- `/maquette/kingfit-coach` = page de maquettes pour l'application coach/salle de sport.
- `/maquette-visuel/{clientSlug}/{quoteId}` = galerie publique generee par Nowork.

Pour les URLs collees dans un devis, preferer des slugs minuscules et stables :

- `https://noecalmes.fr/maquette/smoothride/`
- `https://noecalmes.fr/maquette/aretha/`
- `https://noecalmes.fr/maquette/kingfit-coach/`
- `https://noecalmes.fr/maquette/cvc-assist/`

### Reference de structure pour nouvelles maquettes

Quand une nouvelle maquette client doit etre creee, prendre Aretha comme reference de structure, pas comme contenu a copier.

- Reference publique : `https://noecalmes.fr/maquette/aretha/`
- Fichiers locaux : `src/ArethaMockups.jsx` et `src/aretha-mockups.css`
- Attendu : page autonome, hero sobre, galerie de cartes, frames mobile ou ordinateur propres selon le support (application mobile, application web ou les deux), titre et sous-titre pour chaque ecran, finition visuelle coherente.
- Adapter a chaque projet : parcours, ecrans, style, couleurs, illustrations, textes et niveau de detail doivent rester propres au client.
- Si le client demande un lien dans le devis, coller l'URL `/maquette/{slug}` generee dans ce dossier, pas une galerie `/maquette-visuel/...` sauf si les images viennent de Nowork.

## Contact WhatsApp

Calendly a ete retire de la landing le 22/06/2026. **Depuis le 27/11/2026, l'accueil se reserve par Cal.com** (section suivante). WhatsApp reste : l'icone de la barre du haut de l'accueil (message pre-rempli avec la page d'origine, `src/Accueil.jsx`) et la route `/whatsapp`, fin du formulaire Meta (`WHATSAPP_NUMBER` dans `src/App.jsx`). Ce qui suit decrit l'ancien accueil.

Tous les CTA de contact de la home et des pages de contenu renvoient d'abord vers `/rendez-vous`, qui affiche la section `#calendly-section`. Seuls deux acces ouvrent WhatsApp directement :

- le bouton principal dans la section `/rendez-vous` ;
- le bouton flottant WhatsApp.

### Les messages pre-remplis (MaJ 04/08/2026)

**Regle absolue : le message pre-rempli ne demande RIEN au prospect.** Il doit
pouvoir partir en un seul tap. Les anciennes versions finissaient par « ton idee
en 2 mots : » — c'etait un devoir a faire au moment ou la personne est la plus
motivee, et ca faisait fuir ceux qui craignent de devoiler leur idee a un
inconnu. La qualification se fait dans la **premiere reponse de Noe**, jamais
dans le message pre-rempli.

Tous commencent par **`Bonjour Noé`** (et non plus `Salut`).

Chaque point d'entree a sa propre formulation, pour que Noe sache d'ou vient le
contact sans rien demander :

| Point d'entree | Fichier | Message |
|---|---|---|
| Section contact + bouton flottant | `src/App.jsx` (`WHATSAPP_PREFILL`) | Bonjour Noé, j'ai un projet d'application, on peut en parler ? |
| Page `/contactnoe` | `src/ContactNoe.jsx` (`WHATSAPP_URL`) | Bonjour Noé, j'ai un projet d'application, on peut en parler ? |
| Chatbot | `src/chatbot/Widget.jsx` (`DEFAULT_WHATSAPP_URL`) | Bonjour Noé, j'ai une question sur mon projet d'application. |
| Haut de `/audit-app` | `src/audit-app/AuditAppHero.jsx` (`DIRECT_WHATSAPP_URL`) | Bonjour Noé, j'ai un projet d'application et j'aimerais ton avis. |
| Fin d'audit | `src/audit-app/AuditAppVerdict.jsx` (`buildWhatsAppUrl`) | Bonjour Noé, moi c'est {prenom}. Je viens de faire ton audit… |
| Retour formulaire Meta (`/whatsapp`, `/wa`) | `src/App.jsx` (route) | Bonjour Noé, je viens de remplir ton formulaire pour mon projet d'application. |

Le tutoiement reste la regle **dans la conversation** (cf. `nowork` /
`whatsapp-conversations.md`), il n'y a que la salutation qui passe en « Bonjour ».

> Si un prospect refuse de decrire son idee (« c'est secret »), **ne pas sortir
> le NDA en reponse** : ca formalise sa peur et alourdit l'echange. Repondre
> qu'on n'a pas besoin de l'idee, poser une question factuelle (activite
> existante ? delai ?) et proposer l'appel. Le NDA s'annonce au moment de
> proposer l'appel, comme rassurance, jamais comme condition.

Pour les CTA prix/budget, `/audit-app` reste le chemin des pages de contenu. Exception dans la section comparaison de l'accueil : le lien secondaire `Combien coûterait mon app ?` mene a `/rendez-vous` (section WhatsApp) depuis le 02/10/2026, a la demande de Noe ; il pointait vers `/audit-app` avant.

Le code Calendly a ete entierement retire du repo (07/2026) : plus de `CALENDLY_URL`, plus de no-op `loadCalendlyScript`, la section contact s'appelle `#contact-section` (ancien id `#calendly-section`). La route `/merci` (page post-RDV Calendly) et `src/Merci.jsx` ont ete supprimes ; `/merci` reste prerendu en noindex pour les vieilles URLs indexees. Detail du retrait : `documentation/archive/funnels/funnel-calendly-2026-06.md` et l'historique git.

### Prise de rendez-vous par Cal.com, sur l'accueil (construite le 26/11/2026, en ligne le 27/11/2026)

Decision de Noe : un seul agenda pour le site et la pub Meta. **En ligne sur l'accueil depuis le 27/11/2026.** Essais du meme jour abandonnes (Calendly, puis un formulaire sur mesure avant le calendrier) : dans l'historique git.

- **Le parcours** (`src/ReserverAppel.jsx`, section `#contact`) : le widget en ligne officiel de Cal.com (`app.cal.com/embed/embed.js`), seul. Le visiteur choisit son creneau, puis Cal.com lui demande nom, e-mail, telephone et cinq questions (six jusqu'au 21/12/2026). Aucun tri par le budget : tout le monde peut reserver.
- **L'evenement** : « Appel decouverte », `cal.com/noecalmes-app/appel`. **Depuis le 01/12/2026, au telephone ou en visio** (Noe, apres une visio avec un prospect bien meilleure qu'un appel : « Google Meet ou telephone, telephone par defaut ») : deux lieux, « Par téléphone (je t'appelle) » coche par defaut (lieu personnalise de Cal.com, Noe appelle, son numero n'est jamais affiche) et « Google Meet » (lien cree par l'agenda Google, envoye dans l'e-mail de confirmation et le rappel d'une heure avant). Le numero est demande a tout le monde, une seule fois (question « Numéro de téléphone », obligatoire). « Google Meet » ne se renomme pas chez Cal.com, et la ligne « 2 options de lieu » de la page ne se masque pas. Les phrases du site disent « au téléphone ou en visio » (dernier bloc de l'accueil, description de `/rendez-vous`) ; apres la reservation, plus de bandeau vert « C'est reserve » au-dessus du cadre (retire par Noe le 01/12/2026 : il prenait le regard au moment d'« Ajouter au calendrier ») ; la page remonte en haut du cadre, ou Cal.com affiche « Le rendez-vous est planifie », le recap, les boutons « Ajouter au calendrier », decaler et annuler. Le titre de l'evenement dans l'agenda et l'objet des e-mails : « Noé Calmes et {Scheduler} : ton idée d'application » (01/12/2026), le meme pour lui et pour Noe, qui voit ainsi le nom du prospect ; la page de reservation garde « Appel strategique ». Avant : le seul lieu « numero de telephone du participant ». Questions, avec leurs identifiants (lus par Nowork dans le webhook), libelles a l'inversion depuis le 30/11/2026 (Noe : moins de « tu » en debut de ligne, plus pro a l'ecrit) : « As-tu déjà une activité dans ce domaine ? », « Quand veux-tu lancer ton application ? », « Quel budget as-tu prévu pour ton projet ? », « Veux-tu un accord de confidentialité (NDA) avant qu'on en parle ? » ; toutes a choix en **liste deroulante** (« Choisis une reponse », choix de Noe) sauf l'idee en texte libre : `activite`, `idee`, `stade` (« Ou en est ton projet ? » : j'y reflechis, j'ai besoin d'aide pour le structurer / mon cahier des charges est pret / mon projet est defini, je cherche quelqu'un pour le lancer ; idee reprise du formulaire d'Ikovaline, raccourcie et tutoyee), `lancement`, `budget` (« Quel budget as-tu prévu pour ton projet ? » depuis le 30/11/2026, avant « Tu as un budget en tete pour ton projet ? » ; depuis le même jour, de 5 000 a 10 000 €, de 10 000 a 15 000 €, de 15 000 a 20 000 €, plus de 20 000 €, les tranches de la pub Meta. « Moins de 5 000 € » retire par Noe : il ne prend pas ces projets, et celui qui n'a pas le budget renonce en voyant la plus petite tranche. PAS de prix dans la question (essaye le 30/11, retire par Noe : le prix depend du projet, et celui qui a 20 000 € cocherait moins en lisant « autour de 10 000 € »)), `source`, `confidentialite` (Oui / Non obligatoire, « Oui (je t'envoie par e-mail un accord a signer avant l'appel) » : l'accord part par e-mail, a la main pour l'instant). « Notes supplementaires » et « Ajouter des invites » masques.
- **La couleur** : la couleur de marque est payante chez Cal.com (offre Equipes). L'integration impose le violet du site (`cssVarsPerTheme`, `src/reserverAppel.js`) : sur le site, le jour choisi et les boutons sont violets.
- **Agenda et messages** : disponibilites 9 h 45 - 18 h 45 en semaine, 10 h - 15 h le samedi, un creneau toutes les 15 minutes (sinon Cal.com aligne sur l'heure et la demi-heure, et le premier creneau tombait a 10 h au lieu de 9 h 45), preavis minimum de 2 h. Les agendas « Agenda de Noe » (Google) et « Noe Apple perso » bloquent les heures deja prises ; chaque reservation s'ajoute dans « Agenda de Noe ». Cal.com envoie la confirmation (e-mail et invitation d'agenda). Workflow « Rappel 1 h avant l'appel » (pas 24 h : le prospect reserve souvent pour le jour meme ou le lendemain) : un e-mail (texte standard de Cal.com, au vouvoiement : le texte personnalise est payant ; expediteur « Noé Calmes ») et un SMS « Bonjour {prenom}, c'est Noé. Je t'appelle aujourd'hui a {heure} pour parler de ton projet d'application. Je t'attends ! », qui ne part que si le compte a des credits SMS (solde a 0 le 26/11/2026 ; 1 credit = 0,01 $, prix Twilio + 80 %, par segment de 160 caracteres).
- **Sur ordinateur**, l'iframe de Cal.com garde 520 px (`!important`, Cal.com ecrit sa hauteur en style en ligne) : c'est Cal.com qui defile a l'interieur, horaires puis formulaire, comme chez Mirim (mirim-agency.fr). Sur telephone, il prend toute sa hauteur.
- **Titre de l'evenement Cal.com** : « Appel strategique » (choix de Noe, 26/11/2026 au soir, sur le modele de Mirim), avec une description en programme (« Voici le programme : », trois lignes, « En 30 minutes, et c'est gratuit. ») ; « Parlons de ton idee d'application » et « Appel conseil gratuit » essaye le meme jour, refuse par Noe ; avant « Discuter de ton projet d'application », puis « Appel decouverte »). « Audit » ne parle pas a tout le monde (Noe). C'est aussi l'objet des e-mails de Cal.com. L'adresse reste `noecalmes-app/appel`. L'appel dure **30 minutes** : la page le dit partout (etape 1 et son dessin).
- **Haut de page (26/11/2026, en vue de la video face camera)** : sur telephone, la video, puis « Regarde la video avant de reserver ton appel. », puis le bouton ; sur ordinateur, le bouton reste au-dessus de la video. Le bouton dit « Reserver mon appel gratuit » et n'est jamais bloque tant que la video n'est pas vue. Styles `.at-hero-bas` dans `accueil.css`.
- **Au-dessus du calendrier** (26/11/2026, tard) : le titre « 30 minutes avec Noe. Pas un commercial. » et la phrase « Je prends un seul nouveau projet par mois. Reserve ton appel : » (voulue par Noe). Le message WhatsApp de l'icone de la barre finit par « Depuis la page : » et l'adresse de la page, puis « Mon idee : ». La question « Depuis combien de temps tu as cette idee ? » et la pastille sont retirees (Noe ne comprenait plus la question sans sa chute).
- **Pas de bouton WhatsApp flottant** sur l'accueil : il faisait concurrence au calendrier et a ses questions.
- **Plus de SMS dans le workflow de rappel (27/11/2026)** : l'action « Envoyer un SMS au participant » est supprimee du workflow « Rappel 1 h avant l'appel ». C'est elle qui faisait afficher sous le numero de telephone « En saisissant votre numero de telephone, vous consentez a recevoir des SMS… Des frais de SMS peuvent s'appliquer », qui pouvait faire fuir (Noe). Le rappel par e-mail reste. Ne pas remettre d'action SMS sans accepter le retour de cette mention.
- **La question « Comment tu m'as connu ? » est masquee dans Cal.com (27/11/2026, Noe : « enlever »)** : interrupteur de la question dans Formulaire de reservation, etiquette « Masque ». Elle n'est pas supprimee : son identifiant `source` existe toujours, le visiteur ne la voit plus. Il reste six questions visibles.
- **La question « Où en est ton projet ? » est masquée dans Cal.com (21/12/2026, Noé : « à enlever, trop long »)** : même interrupteur, étiquette « Masqué ». Elle n'est pas supprimée : son identifiant `stade` existe toujours. Il reste cinq questions visibles : l'activité, l'idée, le lancement, le budget, l'accord de confidentialité. Nowork l'a retirée de sa liste le même jour (`functions/rendezVous/questions.cjs`), les fiches d'avant gardent leur réponse.
- **Une seule reservation a venir par personne (27/11/2026, Noe : « la meme personne a max une reservation »)** : Cal.com › Appel strategique › Limites et delais › « Limiter le nombre de reservations a venir par utilisateur » = 1, avec « Proposer de reprogrammer la derniere reservation au nouveau creneau » coche. Essayee en vrai le 27/11/2026 : la deuxieme reservation est refusee, mais APRES que la personne a rempli tout le formulaire, avec un message brut de Cal.com (« Le rendez-vous n'a pas pu etre reserve. Vous avez atteint la limite de 1 reservations a venir », code 400) et sans proposition de deplacement. **Limite retiree le 27/11/2026** (Noe : « c'est toi l'expert, je te laisse faire ») : Nowork range deja deux reservations d'une meme personne sur une seule fiche, la plus recente compte. Elle supprime en pratique le cas relevé cote Nowork (deux reservations vivantes pour une meme fiche).
- **Mesure Meta (26/11/2026)** : a la confirmation de Cal.com (`bookingSuccessfulV2`), `trackCallBooked` envoie l'evenement standard « Schedule » (« Planifier » dans le gestionnaire de publicites), une fois par visite, sans aucune donnee du visiteur. C'est l'evenement sur lequel regler une campagne de rendez-vous. Le clic sur l'icone WhatsApp de la barre envoie « Lead », comme les autres boutons WhatsApp du site. Apres la reservation, le visiteur reste sur la page (confirmation de Cal.com dans le cadre, bandeau « C'est reserve ») : pas de page de remerciement, la redirection de Cal.com est payante et la mesure n'en a pas besoin. Teste par `src/metaTracking.test.js`.
- **Les etapes avant la reservation (26/11/2026)**, en evenements personnalises, une fois par visite, sans donnee du visiteur : `BookingClick` (un bouton qui mene au calendrier), `CalendarViewed` (le haut du calendrier a depasse le tiers bas de l'ecran), `CalendarUsed` (un vrai clic dans le cadre du calendrier : jour, mois ou creneau, voir `ReserverAppel.jsx`), `BookingRescheduled`, `BookingCancelled`. Elles servent a voir ou les visiteurs s'arretent, et a regler une campagne sur une etape plus frequente tant que les reservations sont rares. ⚠️ En local, le pixel est charge : un clic de test part vraiment chez Meta.
- **Verification complete du 26/11/2026 (nuit)**, trois defauts trouves et corriges : `CalendarViewed` ne partait jamais sur telephone (il attendait la moitie d'un bloc de 2 400 px a l'ecran) ; `CalendarUsed` partait tout seul au chargement (le signal `__routeChanged` de Cal.com, remplace par la perte de focus vers le cadre) ; sur telephone, les boutons descendaient sur le calendrier en cachant le titre (ils visent maintenant `#reserver-titre`). Ajoutes : la silhouette de chargement de Cal.com (`cal.embed.pageType`), la marge de la barre sous 360 px, et le bouton sous les etapes qui dit « Reserver mon appel gratuit » comme celui du haut. Mesure sur 320, 360, 375, 390, 412, 430, 768, 1024, 1366 et 1440 px de large : aucun debordement horizontal.
- **30 minutes partout sur le site (26/11/2026)** : la page test et les trois pages d'offre (`PagesSeo.jsx`, « On s'appelle 30 minutes »). Dans Nowork, l'appel 1 apres un formulaire Meta reste a 15 minutes : le modele Meta valide promet « une quinzaine de minutes ».
- **Le webhook Cal.com vers Nowork est en service depuis le 27/11/2026** (fiche du prospect avec ses reponses, dans le CRM au jour du rendez-vous ; doc de Nowork : `documentation/systems/lead-auto-import.md`). Sans formulaire sur la page, celui qui ne reserve pas ne laisse aucune trace.

### Le formulaire à trois besoins, puis l'appel en option (22/12/2026)

**En ligne depuis le 23/12/2026** (`DEMANDE_EN_LIGNE` à vrai), à la place du calendrier Cal.com, gardé dans le code. Demande de Noé du
22/12/2026 ; elle remplace sa décision de la veille (garder le calendrier seul) et le formulaire court du 21/12
(historique git). Brief : « Formulaire du site - brief pour Claude Code », sur son bureau, corrigé par ses retours du
même jour (allure de formulaire, trois questions à chaque fois, appel facultatif, notre propre calendrier).

- **Pourquoi** : trois sortes de visiteurs (créer une application, refaire la sienne, une maquette). Celui qui veut une
  maquette partait en voyant « De 5 000 à 10 000 € ». Et Noé veut les coordonnées même sans rendez-vous pris.
- **Le parcours** (`src/DemandeAppel.jsx`, styles `src/demande-appel.css`, préfixe `da-`) : le besoin, trois questions,
  les coordonnées, puis « Parfait, c'est envoyé ». Une question à la fois ; toucher une réponse avance ; « Retour » garde
  tout. Sur téléphone, le programme de l'appel passe sous la carte, pour que les trois choix tiennent à l'écran.
- **Ça doit se voir que c'est un formulaire** (premier dessin refusé : « on dirait pas que c'est un formulaire ») :
  un rond à cocher devant chaque réponse. Première question : rien au-dessus. Dès la première réponse, une barre fine, déjà bien
  avancée (55 %), sans texte (Noé, 23/12/2026 : « réponds à ces questions, c'est rapide » et « dernière étape » enlevés). Pas de
  « étape 2 sur 4 » (refusé le 21/12).
- **Les trois premiers choix sont neutres**, ni « tu » ni « vous » (Noé, 23/12/2026), et commencent par un verbe :
  « Créer une application », « Améliorer mon application », « Créer une maquette ». Écartés par Noé : « Refaire » (« ça fait enfant »),
  « Refonte » en titre et « identité de marque » (mots de métier).
- **Chaque réponse se comprend seule**, sans relire la question (Noé, 23/12/2026 : « avoir mon idée, on ne comprend rien ») :
  pas de « À voir… », pas de « Le design, il a vieilli ». ⚠️ Changer une réponse : d'abord Nowork
  (`functions/demandeSite/questions.cjs`, l'ancienne dans `anciens`) et ses fonctions déployées, PUIS le site.
- **Les coordonnées à la fin** : Instapage a testé cette forme contre un formulaire d'une page (test A/B, 25 500 visites
  par variante, environ +20 % de demandes). Aucun chiffre trouvé sur l'ordre seul.
- **Les règles** (`src/demandeAppel.js`, testées) : questions et tranches par besoin, contrôles, ce qui part à Nowork
  (la phrase entière, mot pour mot). Changer de besoin oublie les réponses qui n'existent plus, garde le reste.
- **Le téléphone, pays par pays** : un choix d'indicatif avec drapeau (pays francophones, plus « Autre pays »), proposé
  d'après le fuseau du visiteur. « 0470 12 34 56 » (Belgique) était refusé avant. Un mobile d'outre-mer écrit « 0692… »
  prend son vrai indicatif. **En France, l'indicatif ne se voit pas** (Noé : « juste ton numéro ») : le choix du pays
  n'apparaît que pour un visiteur d'un autre pays, ou quand le numéro n'est pas compris.
- **L'appel est un plus** : la demande est déjà partie, Noé rappelle sous 24 à 48 h. « Réserver mon appel » ouvre **notre calendrier**
  (`src/ChoisirCreneau.jsx`, règles testées dans `src/creneauxAppel.js`) : le jour, l'heure, téléphone ou visio. Rien
  n'est redemandé. Un seul créneau par demi-heure, à l'heure du visiteur, entre 7 h et 22 h chez lui. Une heure prise est
  barrée, un jour où tout est pris est grisé (jamais caché). S'il ne reste rien, ou si l'agenda ne répond pas : « je
  t'appelle quand même ». L'heure qu'il a choisie est prise entre-temps : c'est dit, elle se barre, il reste sur son jour.
- **Noé peut couper les réservations** (22/12/2026) : l'interrupteur « Proposer un rendez-vous après le formulaire », dans
  Nowork › Bibliothèque › Outils › Disponibilités, sans remettre le site en ligne. Coupé : l'écran de fin dit seulement « Je t'appelle
  sous 24 à 48 h », sans bouton. Un calendrier déjà ouvert refuse la réservation et le dit. Un appel déjà réservé reste.
- **Jamais le jour même** (Noé, 22/12/2026) : interrupteur « À partir du lendemain » de Nowork, activé d'office. L'aperçu local fait pareil.
- **Un mauvais numéro se voit dès qu'il le quitte** (Noé, 22/12/2026) : incomplet, ou inexistant en France (070, 071, 072 et 08,
  `numeroInexistant`). Une faute qui donne le vrai numéro d'un autre ne se voit pas : l'écran de fin le lui fait relire.
  L'indicatif (+33) reste caché : la France est prise d'office. Il ne sort que pour un téléphone réglé ailleurs, un numéro qui ne
  commence pas par 06 ou 07, ou un numéro encore faux à l'envoi (Noé : « friction en plus »).
- **Numéro que Cal.com ne reconnaît pas quand même** (`numero`, vu en vrai le 22/12/2026 avec un 07 12…) : le site dit « Ton numéro n'est pas
  reconnu », grise le téléphone et choisit la visio, qui passe. Il ne dit pas « cette heure vient d'être prise ».
- **Le fuseau** du visiteur est trouvé tout seul et se change (« Heure de Paris », `FUSEAUX` dans `creneauxAppel.js`). L'heure
  réservée reste la même : 10 h à Montréal, c'est 16 h chez Noé.
- **« Ajouter à mon agenda »**, une fois l'appel réservé (`src/AjouterAgenda.jsx`, règles testées dans
  `src/agendaVisiteur.js`) : Google par un lien, Apple, Outlook et les autres par un fichier `.ics` fabriqué dans la page.
  Essayé sur iPhone (iOS 26, Safari) : la fenêtre « Ajouter » du téléphone s'ouvre, rappel 15 minutes avant. Le bouton Apple
  n'apparaît que sur un appareil Apple ; dans le navigateur d'Instagram, Facebook, LinkedIn ou TikTok, seulement Google.
- **Les heures viennent de Nowork** (`demandeSite/creneaux`), qui croise l'agenda de Noé (par Cal.com), les rendez-vous de
  Nowork, la pause de 30 minutes et **Bibliothèque › Outils › Disponibilités**. Elles sont relues à chaque ouverture : un rendez-vous
  ajouté ou retiré se voit dès que la page est actualisée, quand le visiteur revient sur l'onglet, et **tout seul en une minute
  au plus** si la page est restée ouverte (60 relectures au plus). Son jour, sa page et l'heure touchée ne bougent pas. Détail : `nowork/documentation/systems/lead-auto-import.md`.
- **Il revient plus tard** : l'écran de fin et le calendrier reviennent, sans rien redemander. Gardé dans son navigateur
  (`localStorage`) 48 heures, ou jusqu'à son appel s'il a réservé ; « Faire une autre demande » repart d'un formulaire neuf.
  Page rechargée en plein formulaire : ses réponses et sa question sont gardées dans l'onglet (`sessionStorage`), jusqu'à l'envoi.
  Le bouton de l'e-mail « merci » (`/?appel=<demande>#contact`) ouvre le calendrier sur n'importe quel appareil. À l'arrivée,
  Nowork dit où en est la demande (`/suivi`) : réservée ailleurs, déplacée ou annulée, l'écran suit, et la page ne bouge pas.
- **Essayé pour de vrai le 22/12/2026** (vrai Nowork, vrai Cal.com, événement masqué `noecalmes-app/appel-site`) : demande,
  fiche, notification sur l'iPhone de Noé, rendez-vous, e-mails, annulation qui libère l'heure.
- **L'e-mail « merci »** part 30 minutes après l'envoi, compté pour chaque personne, seulement si elle n'a pas réservé.
- **Le formulaire est partout depuis le 25/12/2026** : l'accueil, `/rendez-vous` (donc les boutons des autres pages, `goBookCall`
  dans `App.jsx`) et la page ressource LinkedIn (`source` « linkedin-coach-sportif »). Le calendrier Cal.com ne s'affiche plus
  nulle part ; il reste dans le code et revient partout avec `DEMANDE_EN_LIGNE` à faux. `src/demandeAppel.test.js` le surveille.
- **Les trois lignes à coches** : à gauche sur ordinateur ; sous 900 px, sous la carte et à l'aplomb de sa question (Noé, 25/12/2026).
- **Le voir** : `npm run dev`, l'accueil. Les vrais créneaux sont lus (les heures prises y sont
  devinées, `prisDevines` : en ligne, Nowork les donne) ; rien n'est envoyé, réservé ni mesuré.
- **L'adresse d'envoi** est `VITE_DEMANDE_APPEL_URL`, dans `.env.production` : le site en ligne envoie, l'aperçu local jamais.
  ⚠️ `npm run build` puis `npm run preview` envoie pour de vrai. Sans adresse, le calendrier d'avant reste affiché.
  L'envoi déclenche « Lead » (`trackCallRequest`), la réservation « Schedule » (`trackCallBooked`).
- **Revenir en arrière** : `DEMANDE_EN_LIGNE` à faux, rien d'autre.

## Tracking Meta

Le Pixel Meta est initialise dans `index.html`. Les evenements frontend sont centralises dans `src/metaTracking.js` et dedupliques par session :

- `Lead` (`Prospect` dans Meta) : premier clic WhatsApp direct de la session, ou clic WhatsApp apres un audit dont le budget est d'au moins 5 000 EUR. Un clic post-audit avec un budget inferieur ne declenche jamais cet evenement positif.
- `DirectWhatsAppLead` : clic WhatsApp sans qualification budget prealable (landing, bouton flottant ou sortie avant l'audit). Il reste compte comme `Lead`, car l'intention de contact est forte, mais porte le statut `unknown`.
- `AuditStart` : demarrage du formulaire `/audit-app`.
- `AuditComplete` : affichage du verdict, avec `budget_tier`.
- `QualifiedAuditComplete` : verdict affiche avec un budget d'au moins 5 000 EUR.
- `LowBudgetAudit` : verdict affiche avec un budget inferieur a 5 000 EUR.
- `WhatsAppClick` : tout clic WhatsApp apres verdict, quelle que soit la qualification.
- `QualifiedAuditLead` : clic WhatsApp apres verdict avec un budget d'au moins 5 000 EUR, en plus du `Lead` commun.
- `LowBudgetLead` : evenement historique conserve dans le code de tracking ; les nouveaux verdicts inferieurs a 5 000 EUR ne proposent plus de CTA WhatsApp commercial.

Le Pixel voit l'ouverture de WhatsApp, pas l'envoi reel du message. Suivre automatiquement les messages recus demanderait WhatsApp Business Platform avec webhook et Conversions API. L'application WhatsApp Business seule reste utile pour les reponses rapides et les libelles, mais ne remonte pas l'envoi au Pixel.

## Chatbot

Le widget public est dans `src/chatbot/Widget.jsx`. **Il n'est plus affiche nulle part depuis le 27/11/2026** : seul l'ancien accueil le montait (en mode WhatsApp). Le code reste, pret a etre rebranche ou supprime.

Le backend chatbot n'est pas dans ce repo : il appelle la Cloud Function du projet `devis-app-8e216`, configuree par `VITE_CHATBOT_API_URL`.

## Redirect GitHub Pages

`public/404.html` gere les chemins directs non resolus par GitHub Pages.

Cas sensible :

- `/nowork/...` doit renvoyer vers l'application admin.
- La redirection `/nowork/...` doit conserver la query string et le fragment : le bouton « Script » du CRM transmet le prénom, la date de création et l'idée du lead dans l'URL. Les perdre affiche les repères `[Prénom]` et `[jour du formulaire]` au lieu des valeurs.
- `/app-devis/...` doit rester redirige vers `/nowork/...` pour compatibilite avec les anciens liens.
- `/maquette-visuel/...` appartient a Nowork mais reste affiche sans `/nowork` via une facade landing page.
- `/espace-client/...` est une route publique landing page, sans afficher `/nowork`.
