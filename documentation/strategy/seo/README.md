# Dossier SEO — Noé Calmes (manager)

> **09/11/2026 : un seul lien externe vers le site** (smoothride.fr). C'est le premier frein au classement. Liste des sources et suivi mensuel : `liens-entrants.md`.


> Tout le SEO au même endroit. Ce fichier est le tableau de bord : ce qui est fait, ce qui tourne en automatique, ce qui reste à faire. Les détails sont dans les fichiers du dossier.

MàJ : 20/08/2026

## Les fichiers du dossier

- `roadmap.md` : la stratégie complète et l'ordre de priorité (le plan d'ensemble).
- `content-plan.md` : la file des sujets, les mots-clés cibles et les règles de rédaction.
- **`google-business.md` : audit de la fiche Google Business du 21/09/2026**, checklist en 8 points, nouvelle description et 4 publications prêtes. La fiche est validée mais sans aucun avis ni publication.
- **`audit-gsc-2026-09.md` : le relevé Search Console du 21/09/2026** (90 jours), avec le plan priorisé en 10 actions. À refaire vers le 21/12/2026 pour mesurer l'effet.
- **`publier-un-article.md` : la PROCÉDURE de bout en bout.** Le fichier à ouvrir en premier quand on publie. Huit phases, de la vérification anti-doublon jusqu'à la ligne d'indexation. Les deux fichiers ci-dessous en sont les annexes.
- `modele-article.md` : le FORMAT d'un article (champs obligatoires, blocs visuels, structure). À lire avant de rédiger.
- `journal.md` : **l'historique des chantiers et des arbitrages rendus.** À lire pour comprendre pourquoi une décision a été prise, avant de la remettre en cause.
- `idees-articles.md` : **la banque de briefs prêts à écrire.** C'est le fichier à ouvrir chaque semaine : tu prends le brief du haut, tu écris.
- `google-business.md` : le pas-à-pas de la fiche Google Business + tous les textes prêts à coller.
- `drafts/` : les brouillons d'articles écrits chaque semaine, à relire.

## Identité (à réutiliser partout)

- **Nom d'entreprise (Google Business)** : Noé Calmes (sans mots-clés ajoutés, sinon suspension).
- **Catégorie Google Business** : Développeur de logiciels (principale) + Consultant en informatique, Conception de sites Internet (secondaires).
- **Lien WhatsApp (Google Business, leads froids)** : `https://wa.me/33658308210?text=Salut%20No%C3%A9%2C%20j'ai%20un%20projet%20d'application%20mobile%20et%20j'aimerais%20en%20discuter.%20En%202%20mots%2C%20mon%20id%C3%A9e%20%3A%20`
- **Description Google Business** : voir `google-business.md`.
- **Angle SEO** : on possède la niche « application qui rapporte / monétisation » + le local « Toulouse / Occitanie ». On ne se bat pas sur « développeur mobile » (ingagnable).

## Ce qui est fait (technique, en attente de déploiement)

- [x] Meta, titres, descriptions, JSON-LD réécrits vers l'angle revenus, en « tu », sans tiret cadratin (index.html).
- [x] Pages section (generate-routes.js) + hero pré-rendu de la home resynchronisés.
- [x] Schema `Article` ajouté aux pages de blog.
- [x] Liens internes ajoutés sur les pages pré-rendues (Google en voyait 0).
- [x] `/avis` et `/rendez-vous` passés en noindex + retirés du sitemap (contenu dupliqué / page vide).
- [x] Page locale créée : `/blog/creation-application-mobile-toulouse`.
- [x] Sitemap rafraîchi (14 URLs, dates à jour).

> ⚠️ Rien n'est en ligne tant que Noé n'a pas fait `git add` + commit + `git push` (le GitHub Action build et déploie).
>
> ⚠️ Cette liste date du 24/06 et **décrit un correctif qui n'était appliqué
> qu'au HTML servi**. Lire la section « Chantier du 20 août 2026 » plus bas
> avant de s'y fier.

## Ce qui tourne en automatique

- **Tâche programmée `seo-blog-hebdo`** (chaque lundi ~9h) : rédige 1 brouillon d'article du cluster monétisation dans `drafts/`, met à jour `content-plan.md`, et donne l'URL + le rappel d'indexation. Ne publie rien : Noé relit et publie. Tourne en continu (génère de nouveaux sujets quand les 12 sont faits).
- **IndexNow** (depuis le 09/11/2026) : à chaque push sur `main`, la dernière étape de `.github/workflows/deploy.yml` envoie les URL du sitemap à `api.indexnow.org` (Bing, Yandex, Seznam). La clé vit dans `public/02be746d7eb78efdbd07bde9284dfb03.txt` ; ne pas renommer ce fichier. Réponse attendue dans le journal : `IndexNow : HTTP 202` ou `200`.
- **Bing Webmaster Tools** (depuis le 09/11/2026) : noecalmes.fr et wakeupalarm.app importés depuis Search Console avec le compte noecalmes.pro@gmail.com, sitemap envoyé, 39 URL soumises. Les rapports à suivre : « Performances de l'IA » (citations par Copilot et les assistants appuyés sur Bing) et « Liens retour ». SmoothRide et Bailora retirés à la demande de Noé.

## Le tableau de bord (8 chiffres, relevés chaque lundi)

Ajouté le 20/12/2026 après l'audit en six points (accessibilité, pages qui vendent,
compréhension par Google, local, tableau de bord). Une colonne par lundi, la plus
récente à droite. Le dernier chiffre est celui qui compte : le reste n'en est que
la cause.

| Chiffre | Où le lire | 20/12/2026 | 27/12/2026 |
|---|---|---|---|
| Clics (28 jours) | Search Console, Performances | 9 | 11 |
| Impressions (28 jours) | Search Console, Performances | 1 370 | 3 470 |
| Position moyenne | Search Console, Performances | 43 | 44,1 |
| Pages dans Google | Search Console, Pages, « Dans l'index » | 39 (5 « explorées, non indexées ») | 43 (2 « explorées, non indexées ») |
| Sites qui renvoient vers noecalmes.fr | Search Console, Liens, « Sites les plus liés » | 34 | 31 |
| Avis sur la fiche Google | La fiche Google, ou `avis-trustpilot.md` | 0 | 2 (vus le 21/12, 5 étoiles) |
| Vitesse mobile de l'article prix (contenu principal) | Lighthouse, mobile (commande dans la routine) | 3,8 s, aucun saut (3,9 à 6,2 s avant la photo des pages) | 3,5 à 3,7 s, aucun saut (accueil 2,6 s) |
| Appels venus de Google | La question « comment tu m'as trouvé ? » à l'appel, notée sur la fiche Nowork | à noter dès maintenant | non renseigné |

**Les 5 pages « explorées, actuellement non indexées » au 20/12** : `choisir-expert-application-mobile`
(lue le 22/09, réécrite le 20/12, indexation demandée), `combien-rapporte-application-mobile`,
`creer-application-avec-ia`, `application-par-abonnement` (et son ancienne adresse sans barre). Les
trois dernières sont déjà reliées par 5 à 8 pages : Google les juge trop proches de
`rentabiliser`, `combien-de-clients`, `application-audience-revenus-recurrents`, `creer-application-sans-savoir-coder`.
**Le 18/01/2027 : si elles sont toujours hors de Google, les fusionner dans leur voisine la plus proche.**
**27/12 : les quatre ont des impressions, donc elles sont dans Google. Plus de fusion à prévoir.**

## Stratégie arrêtée le 16/11/2026 : clients vite, autorité lentement

Relevé Search Console des 28 jours au 14/11 : 9 clics, 1 870 impressions, position
21,5. Le constat : 29 articles couvrent déjà les requêtes de la cible, le contenu
n'est plus le frein, l'autorité l'est (un seul lien externe). Donc :

- **Des clients vite, ce n'est pas le SEO.** À 9 clics par mois, aucune page ne
  ramène un client avant 4 à 6 mois. La prospection, les pubs Meta, la fiche
  Google Business et les avis restent la source de clients. Le SEO sert d'abord à
  ce que celui qui googlise Noé après un message trouve des preuves (avis
  Trustpilot, pages d'offre, projets).
- **Court terme (0 à 3 mois) : des pages d'offre sur les requêtes d'acheteur**,
  petites en volume mais près de l'argent : « application mobile sur mesure »,
  « devis application mobile », « expert application mobile ». Pas Toulouse en
  priorité (Noé, 16/11 : ses clients viennent des grandes villes, Paris, Monaco ;
  la page Toulouse reste, on n'en fait pas d'autres par ville). Pas un
  article : le prix, le délai, la méthode, un bouton. Première page en ligne le
  16/11 : `/application-mobile-sur-mesure` et `/application-web-sur-mesure` (le
  trou du site (aucune requête web dans Search Console alors que
  c'est la moitié de l'offre). Puis une page d'offre par cas d'usage (créer,
  reprendre, faire évoluer).
- **Long terme (6 à 12 mois) : l'autorité.** Liens entrants (JDN, sites clients,
  interviews, annuaires de qualité) avant tout nouvel article ; un article par
  semaine uniquement sur une requête d'acheteur que Search Console montre déjà ;
  titres avec un chiffre sur les pages en première page sans clic.
- **On ne court pas après « création application mobile »** (223 impressions,
  position 32) : requête d'agences, douze mois de liens pour y entrer.
- Mesure le 07/12, puis chaque mois : clics, impressions, positions des pages
  d'offre, nombre de liens externes.
- **Part du temps** : le SEO, c'est deux heures par semaine, pas plus. Le site a
  été lancé en mars 2026 mais Google n'y a accès correctement que depuis le
  8 août (boucle de canonique) : la vraie horloge SEO a trois mois, pas huit.
  Les clients rapides viennent de la prospection, des pubs, des recommandations
  des clients livrés et des apporteurs d'affaires (voir `strategie-commerciale.md`).

## 20/12/2026, après la « Nouvelle offre » : pas de pages par métier, le guide passe à « faire développer »

Noé a remis son document « Nouvelle offre » (cible : le professionnel installé,
coach, restaurant, salon, formateur). Vérification de la demande avant d'écrire :
- **Aucune recherche mesurable par métier.** Suggestions Google vides pour « créer
  une application pour coach / restaurant / salon / mes clients » ; « application
  coach sportif » est tapé par des particuliers qui cherchent une application à
  utiliser ; zéro requête coach, restaurant, salon ou formation sur les 226 requêtes
  de Search Console en trois mois. **Donc pas de pages par métier pour le SEO** :
  cet angle sert LinkedIn et les pubs (la page `/linkedin/application-coach-sportif`
  existe pour ça).
- **La demande qui existe, c'est le verbe d'achat** : Google suggère « faire
  développer une application », « comment faire développer une application »,
  « prix pour faire développer une application ». Sa première page y montre des
  outils pour créer soi-même (GoodBarber, Canva, Base44) : presque personne ne
  répond à celui qui veut payer quelqu'un.
- **Le guide `creer-application-mobile-guide` est repositionné** : « Faire
  développer une application mobile : les étapes, dans le bon ordre » (slug
  inchangé, `dateMaj`). Il avait perdu « création application mobile » au profit de
  l'accueil, et « comment créer » attire ceux qui veulent coder eux-mêmes, que
  l'offre écarte. Ajouts : section « À qui faire développer ton application »
  (liens vers `choisir-expert` et le second avis), FAQ sur le prix.
- **Où est le volume** : prix et devis (près de 700 impressions sur 1 370), en
  position 44 à 65. Le passage en première page dépend des liens externes vers
  l'article prix et la page second avis, pas d'une page de plus.
- **À mesurer le 18/01/2027** : impressions du guide sur « faire développer ».

## Dimanche 27/12/2026 (le lundi 28 avancé) : les impressions ×2,5, le site aligné sur le positionnement du 25/12

Relevé Search Console, 28 jours au 25/12 : **11 clics, 3 470 impressions, CTR 0,3 %, position 44,1**
(9 clics, 1 370 impressions au 18/12). Pages dans Google : 43 (39). Liens externes : 31 (34 ; bailora-app.fr
passe de 11 à 7).
- **L'article prix : 1 266 impressions** (644), position 56 (65). « prix application mobile » 247, « combien
  coute une application mobile » 177, « cout d'une application mobile » 106. Le titre de section du 20/12 n'a
  rien cassé. Toujours page 5 à 6 : ce sont les liens qui manquent, pas le texte.
- **Le guide « faire développer » est revenu : 701 impressions** (1 le 20/12), position 61. Le repositionnement
  du 20/12 et les liens du 16/12 ont joué : « développement application mobile » 127, « création application
  mobile » 81, « faire une application mobile » 46. La mesure prévue le 04/01 est faite.
- **« devis application mobile » : 117 impressions** (37), position 47. La page second avis : 102 (26).
- **Refonte** : la page web, en ligne depuis le 20/12, fait 154 impressions (position 59), la page mobile 99
  (position 33,5).
- **« application mobile entreprise » : 95 impressions**, position 43, sur l'article du même nom (96).
- **Indexation** : les quatre articles hors de Google le 20/12 (`choisir-expert`, `combien-rapporte`,
  `creer-application-avec-ia`, `application-par-abonnement`) ont maintenant des impressions (18, 87, 13, 25) :
  la fusion prévue le 18/01 n'a plus lieu d'être. Restent « explorées, non indexées » : l'ancienne adresse sans
  barre de `application-par-abonnement` (normal) et `application-mobile-meilleur-investissement` (lue le 11/08).
  « Détectées, non indexées » : `/audit-app/` et `/mon-histoire/`. `/projets/` a 1 impression mais porte bien
  `noindex` en ligne.
- **Article délai** (mesure du 28/12) : 88 impressions, position 19, aucun clic. Il n'est plus en première
  page : le titre n'est pas en cause, ne pas le retoucher.
- **Vitesse** : article prix 3,5 à 3,7 s (contenu principal), aucun saut ; accueil 2,6 s, accessibilité 100.
  L'article a 96 en accessibilité : des gris et des violets clairs du blog sont sous le seuil de contraste. C'est
  le design validé par Noé le 20/12, non touché ; à lui de décider.

**Le positionnement du 25 et du 27/12 (maquette plus jamais offerte, deux offres, la charte graphique comprise,
attirer puis faire payer et revenir) et le SEO** :
- **Pas de page « maquette » ni « charte graphique »** : les suggestions Google sont celles de gens qui veulent
  la faire eux-mêmes (« gratuit », « figma », « ia », « exemple »), aucune sur le prix ni sur « faire faire ».
  Aucune requête maquette, logo ou charte dans les 229 de Search Console. La maquette seule se vend par le
  formulaire et Instagram, pas par Google.
- **`llms.txt` disait encore « le client voit son application avant de payer »** et « un message sur
  WhatsApp ». Corrigé : la charte graphique comprise, les deux offres, la maquette jamais offerte, l'appel réservé
  par le formulaire du site.
- **L'article `application-mobile-pour-entreprise` ne parlait que d'outil interne**, ce que Noé ne vend plus
  comme message (17/12). Ajout de la section « Et si l'application était pour tes clients ? Le cas qui
  rapporte » (les quatre métiers, « rapporte deux fois », l'exemple 200 clients à 15 € par mois, la charte
  graphique comprise), une question de FAQ, description et `dateMaj`. Le titre et le slug ne bougent pas.
- **Pages d'offre mobile et web sur mesure** : « ce que le prix comprend » cite la charte graphique. Page FAQ :
  « écris-moi sur WhatsApp » remplacé par l'appel gratuit. Guide : l'étape des écrans est dite « une fois ton
  devis signé », avec le logo et les couleurs.
- **Non touché, à décider par Noé** : les pages « refonte » gardent « refonte » et « audit » dans leur titre
  alors que la fiche de positionnement préfère « améliorer » et doute du mot « audit ». Ce sont les mots tapés
  (plus de 250 impressions « refonte ») : les retirer du titre ferait perdre ces recherches.
- **Hors du site, signalé à Noé** : le test `/audit-app` promet encore « un devis avec une maquette de ton app »
  (`src/audit-app/backend/`), contraire à la règle du 25/12.

**Nouvel article, le même jour (Noé : « client ciblé, terrain inexploité »)** :
`/blog/application-marque-blanche-ou-sur-mesure/`. La recherche « application marque blanche » vient du
professionnel qui veut une application à son nom, la première page est tenue par de petites agences, et le site
n'en disait rien. Relié depuis l'article prix, l'article entreprise et la page mobile sur mesure. Les quatre
autres pistes regardées et écartées sont dans `idees-articles.md`, brief 8 de la nouvelle file.

**À mesurer le 25/01/2027** : impressions et position de l'article entreprise sur « application mobile
entreprise », et de l'article marque blanche. Le 18/01 reste la date des pages d'offre.

## Dimanche 20/12/2026 (le lundi 21 avancé) : les recherches « devis » montent

Relevé Search Console, 28 jours au 18/12 : **9 clics, 1 370 impressions, CTR
0,7 %, position 43** (8 clics, 1 040 impressions au 14/12). Liens externes : 34,
inchangé.
- **L'article prix : 644 impressions** (410 au 14/12, 112 au 05/12), position 65.
  Il fait à lui seul près de la moitié des impressions du site.
- **« devis application mobile » : 37 impressions** (9 avant), « devis création
  application mobile » 10, « exemple devis application mobile » 2. La page second
  avis, en ligne depuis quatre jours, est indexée : 26 impressions, position 44.
  Google y montre des calculateurs et un « exemple de devis ».
- **Les pages d'offre ont leurs premières impressions en première page** :
  application web sur mesure 9 impressions en position 10, application mobile sur
  mesure 6 en position 11,5. Refonte : 39 impressions, position 50 (57 avant).
- **« délai développement application web »** : 13 impressions, position 12,8,
  servie par l'article délai, qui n'avait pas de section web ni de lien vers la
  page d'offre web.
- L'article délai recule (97 impressions, position 17 ; 177 en position 12 avant
  le changement de titre du 30/11 et la réécriture du 27/11) : mesure du CTR
  prévue le 28/12, ne pas retoucher le titre avant.
- Le guide « créer une application mobile » est à 1 impression. Les liens du
  16/12 n'ont que quatre jours. À revoir le 04/01.

Fait : sur la page second avis, « Exemple : les lignes d'un devis d'application
mobile clair » (tableau de onze lignes, sans montant par ligne, aussi servi aux
robots par `lireLignesDevis`) ; dans l'article délai, une section « Délai de
développement d'une application web : environ 1 mois » avec un lien vers la page
d'offre web, `dateMaj` ; sur la page web, le titre de section « Le délai de
développement d'une application web ». **À mesurer le 18/01/2027.**

Le soir, deuxième passage (mêmes chiffres, Search Console arrêté au 18/12) :
**« développement saas sur mesure » (3 impressions, position 14) et « connexion
logiciel saas sur mesure » (2, position 9) sortent sur la page web sur mesure**,
6 impressions en position 11,5, aucun clic. Première requête « SaaS » du site.
Titre changé : « Application web (SaaS) sur mesure : autour de 10 000 €, 1 mois »
(le mot en parenthèses derrière « web », règle 6 bis du vocabulaire ; le chiffre).
Le corps n'a pas bougé. Le build laisse maintenant échouer un titre « undefined »
(un commentaire placé entre `path` et `title` l'avait produit sans alerte).
L'article prix : son titre de section a changé le 20/12, rien à lire avant le 28/12.
**À mesurer le 18/01/2027** : clics de la page web sur « SaaS sur mesure ».

Puis l'audit en six points (cours « SEO Engine » de Noé), et tout ce qu'il a trouvé est corrigé :
- **Indexation** : 5 pages lues par Google mais pas gardées (liste dans le tableau de bord).
  « Choisir son expert » datée du 20/12 et reliée depuis l'article prix ; les trois autres à
  fusionner le 18/01 si rien ne bouge. La routine du lundi lit maintenant ce rapport.
- **Vitesse** : les pages étaient blanches jusqu'à la fin du chargement du code (le texte pour
  Google était caché hors de l'écran). Chaque article et chaque page d'offre arrive maintenant
  déjà dessiné (`scripts/photographier-pages.mjs`, étape du déploiement), avec ses styles et son
  code demandés d'avance. En local : plus aucun saut à l'affichage sur l'article prix (CLS 0),
  et le texte apparaît dès le premier affichage.
- **Page d'offre `/refonte-application-web`** : 65 des 76 impressions « refonte » en 90 jours
  parlent de web ou de logiciel métier (« refonte applicative », « quand refondre une
  application métier », « reprise d'application web »). Reliée depuis la page refonte mobile, la
  page web sur mesure, l'article évolution, le maillage, le pied de page et la navigation des
  robots. **À mesurer le 18/01/2027.**
- **Données structurées** : un `Service` propre à chaque page d'offre ; la fiche Google
  (`maps.google.com/?cid=6454620900217807874`) ajoutée aux profils de la fiche Person et à la
  page « Qui je suis ».
- **Local** : pas de page par ville (décision maintenue). Le levier est la fiche Google, à zéro
  avis : c'est la partie de Noé.
- **Tableau de bord** : les 8 chiffres en tête de ce fichier.

## 16/12/2026 : viser le budget, la page « second avis sur ton devis »

Noé : la cible, ce sont les gens qui ont l'idée (dans leur métier ou non) **et
surtout le budget**. On ne trouve pas un budget avec des pages par métier ; on le
trouve par ce que la personne a déjà fait : reçu un devis, déjà payé une
application (page refonte), cherché « sur mesure ».

- **Page `/second-avis-devis-application-mobile`** : l'appel gratuit de 30
  minutes, avec son devis comme point de départ. Reliée depuis l'article prix
  (410 impressions), `choisir-expert`, la page mobile sur mesure, le maillage et
  la navigation des robots. Pas dans le pied de page (Noé l'a allégé le 02/12).
- **Pas unique** : agenceapplicationmobile.fr propose déjà un second avis gratuit
  (vérifié le 16/12). La différence : Noé dit qu'il construit aussi, et donne son
  prix en un seul chiffre. Ne jamais écrire qu'il est le seul.
- **Villes riches** (idée de Noé : Monaco, Luxembourg, Paris). Search Console, 3
  mois : France 3 633 impressions, Belgique 118, Suisse 86, Luxembourg 12, Monaco
  hors des 30 premiers pays. La première page Google « Monaco » et « Luxembourg »
  est déjà tenue par des pages « agence + ville ». Donc pas de page par ville : une
  phrase sur la page, la réponse « à distance » de la FAQ et `areaServed`
  (FR, MC, LU, BE, CH). Pour viser ces villes, l'outil est la publicité
  géolocalisée, pas le SEO.
- **Boutons corrigés** : sur les pages SEO, le blog et les tests, « Écrire à Noé sur
  WhatsApp » menait au calendrier depuis le 27/11. Ils disent maintenant
  « Réserver mon appel gratuit ».
- Article prix : deux phrases qui moquaient les fourchettes des agences remises au
  factuel (règle : ne jamais dénigrer).
- **À mesurer le 18/01/2027** : impressions de la page, et surtout les appels où la
  personne arrive avec un devis (le demander à l'appel).

## Mercredi 16/12/2026 (le lundi décalé) : le prix décolle, le guide cannibalisé

Relevé Search Console, 28 jours au 14/12 : **8 clics, 1 040 impressions, CTR
0,8 %, position 41,7** (7 clics, 966 impressions, 28,5 au 05/12). **Liens
externes : 34** (19 le 07/12) : bailora-app.fr 11, trustpilot.com 7,
smoothride.fr 6, itsallwidgets.com 4, clutchpilot.com 1.
- **L'article prix fait 410 impressions** (112 au 05/12, 33 au 28/11), position
  68 : « prix application mobile » 104 impressions (12 avant), « combien coûte
  une application mobile » 75, « prix d'une application mobile » 39 + 35,
  « combien coûte la création d'une application » 38. Le tableau du marché du
  07/12 a quadruplé la visibilité en une semaine ; la position moyenne du site
  baisse mécaniquement (une page en page 7 qui prend 40 % des impressions).
  Prochaine marche : des liens vers cette page, et le temps.
- **La page d'offre web a ses premières impressions, en position 7** (4
  impressions). La page refonte monte : 23 impressions, position 57.
- **Le guide « créer une application mobile » a disparu des 20 premières
  pages** (721 impressions au 14/11, 197 au 05/12). Technique vérifiée : 200,
  indexable, canonique propre, dans le sitemap. La cause : sur « création
  application mobile », Google montre maintenant l'accueil (titre « Création
  d'application mobile et web » depuis le 27/11), puis la page méthode, puis
  Toulouse, et le guide quatrième. Trois pages du site se disputent la requête
  et l'accueil, page de vente, ne peut pas la gagner. Et aucune page n'envoyait
  de lien de l'accueil vers le guide.
- Décembre : la demande professionnelle baisse jusqu'au début janvier ; ne pas
  lire les prochaines semaines comme une tendance.

Fait : le guide reçoit un lien depuis la navigation servie aux robots de toutes
les pages (accueil compris, avec son ancre exacte), depuis la page méthode et
depuis l'article Toulouse. Le titre de l'accueil n'est pas touché (décision de
Noé du 27/11). **À mesurer le 04/01** : le guide revient-il sur « création
application mobile » et « comment créer une application mobile ».

## Lundi 07/12/2026 : relevé mensuel, liens 1 → 19, prix à trancher

Relevé Search Console, 28 jours au 05/12 : **7 clics, 966 impressions, CTR 0,7 %,
position 28,5** (12 clics, 1 650 impressions, 23,2 au 28/11). Mouvements :
- **Les liens externes sont passés de 1 à 19**, depuis 5 sites (smoothride.fr 5,
  itsallwidgets.com 3, trustpilot.com 2, bailora-app.fr 1, flutterpro.dev 1).
  Les actions du 09/11 sont comptées. C'est le chiffre qui débloque le reste ;
  il faut maintenant des sites qui ne sont pas à Noé (JDN, presse, interviews).
- **Le guide « créer une application mobile » perd ses impressions** : 721 →
  197, position 33 inchangée, titre, meta et sections inchangés depuis le 02/11.
  Ce n'est pas une modification du site : Google le montre moins sur quelques
  requêtes larges. À revoir le 21/12 avant de toucher au texte.
- **La page d'offre refonte a ses premières impressions** (8, position 55), un
  mois avant ce qu'on attendait ; mobile et web sur mesure, toujours rien.
- **Le prix est devenu la deuxième page du site en impressions** : 112
  (contre 33), position 70, sur « combien coûte une application mobile » (23,
  position 75), « prix application mobile » (12, 68), « combien coûte la
  création d'une application » (11, 81), « prix création appli mobile » (9, 76).
  Les dix premiers résultats Google sur « prix application mobile » : neuf
  agences, toutes avec une fourchette dans le titre (« 4 000 à 88 000 € », « dès
  5 000 € HT », « de 5 000 € à 250 000 € ») et l'année ; l'aperçu IA de Google
  répond « entre 5 000 € et plus de 150 000 € ». Depuis le 27/11, l'article n'a
  plus de tableau de fourchettes (règle du Drive : un seul prix). **À trancher
  par Noé** : garder la règle sur son prix, mais remettre dans l'article un
  tableau du MARCHÉ par type de prestataire, chiffres sourcés (baromètre de La
  Fabrique du Net pour l'agence, les fourchettes publiées par les concurrents,
  l'aperçu IA), avec son propre prix en un seul chiffre à part. Sans ça, la page
  reste en page 7 sur la plus grosse demande du site. **Fait le 07/12** après
  le « go » de Noé : section « Pourquoi tu lis “de 5 000 à 150 000 €” partout
  ailleurs » avec le tableau du marché sourcé (aperçu IA Google, titres des
  agences, baromètre LFDN), son prix en un seul chiffre, titre Google « Prix d'une
  application mobile en 2026 : autour de 10 000 € », FAQ, `dateMaj`. À mesurer
  le 04/01.
- Visibilité dans les IA (relevé mensuel, `suivi-ia.md`) : Perplexity reconnaît
  l'entité « Noé Calmes » (mais le dit « basé à Paris », d'après LinkedIn) ;
  sur « qui peut créer mon application mobile à Toulouse », Google ne le cite
  pas, ni dans l'aperçu IA ni dans les dix résultats (Digital Unicorn,
  Pixelance, Dailyweb, Digeek, Luc Gireaud, La Fabrique du Net, Les Bons
  Freelances, Kwantic, Atecna).

Titres des pages d'offre alignés sur les mots tapés (07/12, après la question de
Noé sur le trafic qualifié) : « développement application mobile sur mesure »
(13 impressions), « application mobile sur mesure » (18), « devis application
mobile » (9), « délai développement application web » (16) sont servies par des
articles, les pages d'offre n'ayant pas ces mots dans leur titre. Nouveaux titres
Google : « Développement d'application mobile sur mesure : prix, devis » et
« Développement d'application web sur mesure : prix et devis ». À mesurer le 04/01.
À ne pas faire : des pages par métier (« application pour salon de coiffure ») :
celui qui les tape cherche un logiciel tout fait, pas une application à 10 000 €.

Fait ce jour : les quatre « avant de payer » restés dans les textes servis aux
robots (`generate-routes.js`) passés à « avant de t'engager », conformément à la
décision du 06/12 (la maquette a un prix). La règle de la commande `seo-lundi`
reste : pas de page nouvelle sans requête d'acheteur non couverte, et il n'y en a
pas eu cette semaine.

## Lundi 30/11/2026 : relevé, titre de l'article délai

Contexte : le 27/11, une autre session a passé tout le site à l'offre du Drive
(un seul prix « autour de 10 000 € », « 1 à 2 mois », maquette « vue avant de
payer », appel de 30 minutes, nouvel accueil avec Cal.com). Les trois pages
d'offre ont été réécrites dans ce sens, sans leurs paliers. La commande
`seo-lundi` porte désormais cette règle.

Relevé Search Console, 28 jours au 28/11 (105 requêtes, 30 pages) :
- **Les trois pages d'offre sont indexées** (vérifié par une recherche
  `site:noecalmes.fr`), mais n'ont pas encore d'impressions : « application
  mobile sur mesure » (18, position 42) et « devis application mobile » (9, 28)
  sont encore servies par des articles. Normal à deux semaines ; à revoir le 14/12.
- **La page Claude baisse** : 463 → 352 → 184 impressions en trois relevés,
  position 8,9, 3 clics. À surveiller : si elle continue, regarder qui est passé
  devant sur « créer une application avec Claude ».
- **Les requêtes « refonte » tiennent** (refonte application 12 impressions,
  position 74 ; quand refondre une application 12, 80 ; refonte applicative 10,
  83 ; refonte application web 1) : l'article évolution fait 60 impressions,
  la page d'offre refonte doit prendre le relais.
- **Le délai** : `combien-de-temps-creer-application-mobile` fait 177
  impressions en position 11,9 pour 1 clic ; « combien de temps pour créer une
  application » 34 impressions en position 12,4 ; « délai développement
  application web » 11 en position 16,5. Page en première page sans clic.

Deuxième action (Noé veut une page de contenu chaque lundi) : l'article
`application-mobile-pour-entreprise` (141 → 76 impressions en quinze jours,
position 42, la cible du Drive) enrichi avec `dateMaj` : le calcul en euros du
temps perdu (règle du dixième du prix), « ce que tu vois avant de payer » avec
les liens vers les trois pages d'offre (qui n'avaient aucun lien depuis un
article), la preuve au million, une FAQ « mon logiciel ne me convient plus ».
**À mesurer le 28/12** : impressions sur « application mobile entreprise ».

Action de la semaine : le titre Google de l'article délai porte le chiffre,
« Combien de temps pour créer une application mobile ? 2 mois » (sans la
signature, pour tenir en 65). La première phrase répondait déjà web et mobile
depuis le 27/11. **À mesurer le 28/12** : CTR de cette page. La page d'offre
« créer son application » (point 5 de la file) n'est plus nécessaire : le nouvel
accueil du 27/11 est cette page.

## Lundi 23/11/2026 : relevé et page d'offre « refonte ou reprise »

Relevé Search Console, 28 jours au 21/11 : 12 clics (9 la semaine d'avant),
1 650 impressions (1 870), position moyenne 23,2 (21,5). Trois mouvements :
- La page Claude baisse en impressions (352 contre 463) mais fait 5 des 12 clics,
  position 8. Le guide refondu tient à 721 impressions, position 34.
- **Les requêtes « refonte » sont arrivées** sur l'article évolution enrichi le
  16/11 : « refonte application » (7, position 85), « refonte applicative » (7,
  86), « refonte application mobile » (8, 22), « quand refondre une application
  métier » (9, 84), soit une trentaine d'impressions. Google a vu le sujet, en
  une semaine. Aucune page de vente n'y répondait.
- Les deux pages d'offre du 16/11 n'apparaissent pas encore (indexation à
  demander par Noé). « application mobile sur mesure » (18, position 42) et
  « devis application mobile » (9, 28) sont encore servies par des articles.
- Une requête web : « délai développement application web » (6, position 18).

Action de la semaine : page d'offre `/refonte-application-mobile`, cas 2 et 3
du positionnement (reprendre, faire évoluer ou refondre), une seule page parce
que c'est l'audit qui tranche. Les articles reprise et évolution y renvoient.
À mesurer le 21/12 : positions des requêtes « refonte », apparition de la page.
Il reste dans la file des pages d'offre : « créer son application » (cas 1).

## Semaine du 16/11/2026 : les pages existantes, pas de nouvel article

La file (`idees-articles.md`, chantiers 3 à 7) demandait des enrichissements, pas
un article de plus. Faits : titre « idée d'application mobile » et relais depuis
l'article MVP ; article évolution devenu « faire évoluer ou refondre », avec deux
sections sur la refonte (signaux, coût) et `dateMaj` ; tableau des trois profils
dans `choisir-expert` ; réponse mot pour mot à « temps de développement application
mobile » en première phrase de l'article délai ; phrase qui dévalorisait le web
corrigée sur la page Toulouse. Trois avis Trustpilot affichés sur l'accueil et
/projets (11/11), fiche reliée au site (`sameAs`, page À propos). Reste du chantier
2 (prix, position 69) : regarder les dix premiers résultats Google avant de
toucher la page. À mesurer le 07/12.

## Chantier du 09/11/2026 : contrôle technique et pages à renforcer

- HTTPS forcé dans GitHub Pages (http://noecalmes.fr répondait 200 sans redirection).
- `llms.txt` : intro réécrite sur le positionnement mobile et web, 1,3 million de téléchargements.
- `sameAs` de la fiche Person : Malt, Flutter Pro, GitHub ; adresse avec Toulouse.
- Article prix enrichi (exemples par projet, section application web, titre « en 2026 ») avec le nouveau champ optionnel `dateMaj` de `Blog.jsx` : affiché sous le titre, repris dans `dateModified` et le `lastmod`. Le mettre à chaque enrichissement de fond, jamais pour une virgule.
- `/projets` : études de cas en JSX, désormais dans le corps pré-rendu (632 mots lus sans JavaScript, contre 172).
- Lien « Prix » vers l'article prix dans le pied de page et la navigation pré-rendue.
- Liens entrants : crédit en pied de page de wakeupalarm.app, plouff-habitudes.com et bailora-app.fr (voir `liens-entrants.md`).
- Visibilité dans les IA : relevé de départ et méthode mensuelle dans `suivi-ia.md` (prochain relevé le 07/12/2026).
- Vitesse : blog, tests, pages SEO et pages légales chargés à la demande (`React.lazy`). Fichier principal 237 → 125 Ko compressés. PageSpeed à mesurer quand le quota de l'API sera revenu (le 10/11).
- Tribune gratuite au Journal du Net (La Fabrique du Net est payante, 900 € HT) : texte prêt dans `tribune-jdn.md`, à publier par Noé depuis son compte auteur.
- À mesurer le 07/12/2026 dans Search Console : position et impressions de l'article prix (69ᵉ, 599 impressions au 02/11) et de `/projets/`.

## État réel constaté dans Search Console — 8 août 2026

**Le diagnostic qui change tout : ce n'était pas un problème de contenu, mais
d'accès.** 7 pages indexées sur 45. Sur les 38 non indexées, 27 étaient en
« erreur liée à des redirections » — dont `/audit-app`, `/blog` et la quasi
totalité des articles. Googlebot échouait depuis le 21 mars ; dernière
tentative le 24 juin, PUIS les correctifs pré-rendus ont été déployés. Le test
en direct du 8 août répond « Google a accès à cette URL » : **le site est
réparé, Google ne le savait juste pas** (après des mois d'échecs, il espace
ses visites).

**LA CAUSE RACINE, trouvée le soir même : une boucle de canonique.** Les pages
sont des dossiers (`chemin/index.html`), donc GitHub Pages les sert à
`/chemin/` (avec barre) et répond à `/chemin` par une 301. Or canoniques et
sitemap disaient `/chemin` sans barre : Google suivait le sitemap → 301 →
lisait la page → la canonique le renvoyait sur l'URL qui redirige → boucle →
« erreur liée à des redirections ». C'est pour ça que des crawls du 3 août
échouaient encore alors que le site marchait pour les humains, et que le test
en direct passait (il ne vérifie pas la canonique). **Correctif dans
`scripts/generate-routes.js`** (`urlPublique()` : canonique, og:url,
breadcrumbs, mainEntityOfPage, liens du pré-rendu) **et `public/sitemap.xml`**
(21 URLs en forme `/chemin/`, lastmod 2026-08-08). Règle pour la suite : une
URL absolue écrite dans ces fichiers porte TOUJOURS la barre finale.

Fait le 8 août dans Search Console :
- [x] Test en direct de `/audit-app` : accessible, indexable.
- [x] « Demander une indexation » sur `/audit-app` (file prioritaire).
- [x] « Valider la correction » sur l'erreur de redirections → Google
      re-crawle les 17 pages (délai : quelques jours à 2 semaines).
- [x] Sitemap vérifié : un seul (`noecalmes.fr/sitemap.xml`), lu le 7 août,
      21 pages découvertes, 0 erreur. Le doublon www n'existe plus.
- Les 4 pages « noindex » sont volontaires (`/avis`, `/rendez-vous`…), rien à faire.

**Google Business : les fiches EXISTENT — mais en DOUBLE, et c'est un risque.**
Le gestionnaire montre deux établissements validés :
1. « Noé Calmes » — Toulouse (une modification en attente sur le crayon).
2. « Noé Calmes — Création d'application mobile (Flutter) » — France/Paris/Toulouse.

La fiche 2 viole la règle notée plus haut dans CE fichier (« sans mots-clés
ajoutés, sinon suspension ») et fait doublon : Google peut suspendre les deux.
Décision à prendre par Noé : garder « Noé Calmes » (Toulouse), supprimer ou
fusionner l'autre. Ne pas créer de troisième fiche.

## Chantier du 20 août 2026 — le correctif d'août n'était appliqué qu'à moitié

**Le point le plus important de ce fichier.** Le 8 août, la boucle de canonique
a été corrigée dans `scripts/generate-routes.js`. Elle ne l'avait PAS été dans
le JavaScript de l'application. Or Google exécute le JavaScript : le HTML servi
était correct, puis React réécrivait la balise canonique **sans** la barre
finale à l'hydratation. Vérifié en direct sur le site en ligne le 20/08 :

| | Canonique |
|---|---|
| HTML servi | `/blog/rentabiliser-application-mobile/` correct |
| DOM rendu, ce que Google indexe | `/blog/rentabiliser-application-mobile` cassé |

C'est très probablement pourquoi la validation Search Console lancée le 8 août
n'a pas tout débloqué : le site paraissait réparé, mais la version rendue
retombait dans la boucle.

Cinq autres problèmes trouvés au même moment, tous vérifiés sur le site en
ligne :

- **Le blog n'avait aucun lien crawlable vers ses articles.** Les cartes de
  `/blog/` étaient des `<button onClick>`, pas des liens. Sur la page en ligne :
  19 boutons, 2 liens. **11 des 17 articles ne recevaient aucun lien entrant** :
  Google les découvrait par le sitemap, ne leur transmettait aucune autorité et
  les recrawlait rarement.
- **5 URLs servaient la page d'accueil.** `/expertise/`, `/creation-application-mobile/`,
  `/faq/`, `/projets/`, `/etapes/` rendaient les mêmes 599 mots que la home,
  seuls le titre et la description changeaient. Du contenu dupliqué pur, sur des
  URLs déjà dans le sitemap.
- **Double `<h1>` sur toutes les pages** : celui du pré-rendu caché plus celui
  de React, plus un pavé de texte en `left:-10000px` que Google déprécie.
- **Titres et descriptions écrits en double** dans `Blog.jsx` et
  `generate-routes.js`, qui avaient divergé sur 6 articles sur 17. Des titres
  raccourcis exprès pour tenir dans les résultats Google étaient re-rallongés au
  rendu, donc tronqués quand même.
- **Le `FAQPage` de la home était recopié sur les 40+ pages générées**, y compris
  les articles de blog et les mentions légales. Google demande que le contenu
  balisé soit visible sur la page : un balisage orphelin est ignoré au mieux.

### Ce qui a été fait

- Module `src/seo.js` : `lienInterne()`, `urlPublique()`, `appliquerMeta()`,
  `retirerPrerender()`. Plus aucune URL n'est écrite à la main.
- Canonique, Open Graph et **hreflang** (`fr-fr` + `x-default`, auto-référents)
  alignés sur la même URL, côté HTML servi **et** côté DOM rendu.
- Cartes du blog passées en `<a href>`. Bloc « À lire aussi » sur chaque
  article, piloté par la table `ARTICLES_LIES` : chaque article a 3 liens
  sortants et au moins 2 entrants. Plus aucun orphelin.
- `/expertise`, `/creation-application-mobile` et `/faq` sont devenues de
  vraies pages, contenu unique (`src/PagesSeo.jsx`), avec `FAQPage` propre sur
  `/faq`. La navbar de la home fait défiler vers ses sections via une ancre
  (`/#etapes-et-tarif` depuis le 11/10/2026, `/#offre` avant), elle ne pousse plus ces URLs. **Le visuel de la landing est
  inchangé** ; seul le pied de page gagne des liens et devient le plan du site.
- Pages quizz (`src/Quiz.jsx`) : `/quiz/` plus 3 tests sur des requêtes
  d'acheteur, chacun avec 300+ mots de contenu indexable indépendants du quizz.
- Dette SEO des 6 vieux articles soldée : titres et descriptions dans les
  limites, voix en « tu ».
- Balisage `ProfessionalService` avec `areaServed` sur la page Toulouse.
- **Sitemap généré au build** (28 URLs). `public/sitemap.xml` supprimé.

### Cinq garde-fous qui font échouer le build

Le sujet ne peut plus revenir en silence. `npm run build` s'arrête si :

1. un article existe dans `BLOG_ARTICLES` mais n'a **pas de route** dans
   `blogRoutes` ;
2. un article publié a moins de 2 liens entrants ;
3. un `metaTitle` dépasse 65 caractères ou une description 155 ;
4. un article n'a pas de `finalCta` explicite (`'audit'` ou `'whatsapp'`) ;
5. **une seule page générée contient un lien interne sans barre finale.**

Le garde-fou n°4 vient d'un constat de cohérence du 20/08/2026 : l'audit
(`/audit-app`) demande « décris ton idée d'application », c'est un outil de
validation d'**idée**. Or trois articles s'adressent à quelqu'un qui a **déjà**
une application en ligne (reprise, évolution, « mon application ne rapporte
rien »). Les y envoyer revenait à leur demander de décrire une idée qu'ils ont
déjà construite. Ces trois-là pointent maintenant vers WhatsApp, sur les deux
appels à l'action.

Le garde-fou n°1 a été ajouté après un test réel du 20/08/2026 : en simulant
l'ajout d'un article, **le build passait au vert alors que l'index du blog
pointait vers une URL en 404.** L'article apparaissait dans la grille, son lien
était bien un `<a href>` crawlable, mais aucune page n'était générée. C'est le
scénario « j'ai ajouté l'article et oublié la route », le plus fréquent, et il
n'était pas couvert.

Sortie attendue d'un build sain :

```
✓ Maillage interne verifie : 17 articles, tous avec >= 2 liens entrants
✓ Meta verifiees : 17 articles dans les limites (65 / 155)
✓ FAQ articles : 17 articles avec balisage FAQPage
✓ Sitemap genere : 28 URLs
✓ Liens internes verifies : 58 pages, aucune redirection interne
```

### Ce que le test d'ajout d'article a validé

Le parcours complet a été joué de bout en bout, puis annulé :

| Étape | Résultat |
|---|---|
| Article ajouté à `BLOG_ARTICLES` seul | Build **refusé** : lien vers une 404 |
| Route ajoutée, maillage absent | Build **refusé** : 0 lien entrant |
| Maillage ajouté au détriment d'autres articles | Build **refusé** : deux articles existants passaient sous le seuil |
| Maillage correct | Build vert, sitemap passé à 29 URLs **tout seul** |

Le troisième cas est le plus utile : ajouter un article en recâblant des liens
existants peut orpheliner un article déjà publié. Le build le voit.

### À faire dans Search Console après le déploiement

1. **Demander l'indexation** des 5 nouvelles URLs : `/quiz/`, les 3 pages de
   test, et vérifier `/projets/` qui n'avait jamais été dans le sitemap.
2. **Renvoyer le sitemap** (il est passé de 22 à 28 URLs).
3. **Relancer « Valider la correction »** sur l'erreur de redirections. La
   validation d'août portait sur un site encore cassé au rendu ; celle-ci porte
   sur un site réellement réparé.
4. Sous 2 à 3 semaines, vérifier que `/expertise/`, `/creation-application-mobile/`
   et `/faq/` ne sont plus signalées comme dupliquées.

## Refonte du blog (20/08/2026)

Le SEO technique était réparé, mais les pages restaient des murs de texte. Un
lecteur qui arrive de Google ne connaît pas Noé : il scanne, il ne lit pas.
Chaque article porte maintenant six blocs, tous automatiques ou alimentés par
des champs de `src/Blog.jsx` :

- **Fil d'Ariane** `Accueil / Blog / titre` à la place du bouton « Retour ».
- **Ligne d'auteur** avec date, **Noé Calmes, expert en application mobile**, et
  temps de lecture. Le nom de l'auteur manquait totalement : c'est le signal
  E-E-A-T le plus direct pour Google.
- **En bref** sous le titre : le verdict en deux phrases, puis 4 repères
  (sujet, pour qui, à retenir, preuve).
- **Sommaire** construit depuis les `<h2>`, avec des ancres que Google peut
  proposer comme liens de saut dans ses résultats.
- **Appel à l'action au premier tiers**, pas seulement en bas de page : un
  CTA en fin d'article n'est vu que par les 10 à 20 % qui vont au bout. La
  position est calculée sur le nombre de sections : fixée à « après la 2e »,
  elle tombait à 66 % sur un article court, soit quasiment la fin.
- **Bloc auteur placé AVANT l'appel à l'action final** : on établit la
  légitimité, puis on demande. L'inverse faisait tomber la demande sur un
  lecteur qui ne savait pas encore à qui il avait affaire.
- **4 articles repassés sur l'audit** (`combien-coute`, `creer-guide`, `mvp`,
  `choisir-expert`). Ils n'avaient pas de `finalCta` et tombaient donc dans la
  branche WhatsApp, alors que ce sont les articles à plus forte intention
  d'achat. `reprendre` et `faire-evoluer` restent sur WhatsApp : leur lecteur a
  déjà une application, l'audit teste une idée.
- **Pour qui / pas pour qui** en vert et rouge. C'est le bloc de
  positionnement : il écarte explicitement le chasseur de prix bas.
- **FAQ par article** (3 questions), avec balisage FAQPage sur les 17 articles.
- **Bloc auteur** avec photo, preuves, LinkedIn et Instagram.
- **Résumer cet article avec ChatGPT, Claude, Grok ou Gemini** : de plus en
  plus de lecteurs passent par un assistant plutôt que par Google. Le bouton
  ouvre l'assistant avec une consigne pointant sur l'URL, ce qui fait citer
  l'article comme source. Présent sur toutes les pages de contenu, pas
  seulement les articles.

  > Le logo Grok n'existe ni dans `react-icons` ni dans Simple Icons. Le tracé
  > utilisé vient du favicon officiel de grok.com, dont seul le glyphe a été
  > conservé (`LogoGrok` dans `src/BlogUI.jsx`). Ne pas le redessiner à la main.
  >
  > Réserve connue : ChatGPT, Claude et Grok acceptent un texte pré-rempli dans
  > l'URL. **Gemini ne le documente pas** : le lien ouvrira Gemini, la consigne
  > ne sera peut-être pas reprise.
- **Barre de progression** et **retour en haut**.

Dans le corps du texte : titres à barre d'accent, encadrés (astuce, attention
en rouge, à retenir en vert), chiffres mis en avant, tableaux qui défilent sur
mobile. Huit encadrés ont été placés sur les six articles les plus stratégiques.

**L'index `/blog/`** a aussi été repris : article pilier mis en avant, filtre
par thème (6 thèmes), et cartes portant une **icône de thème** plus une
**accroche courte** (55 à 75 caractères) à la place de la méta description. La
description est écrite pour Google, pas pour une carte : 17 pavés de 150
caractères côte à côte donnaient une grille où rien ne ressortait et où rien
n'invitait au clic. Les 17 liens restent de vrais `<a href>` avec barre finale,
le correctif SEO central n'a pas bougé.

### Déployé le 20/08/2026 (commit 810fc04)

Vérifié en ligne juste après la mise en production :

| Contrôle | Avant | Après |
|---|---|---|
| Canonique dans le DOM rendu | sans barre finale | **avec barre** |
| Balises hreflang | 0 | **2 par page** |
| Liens crawlables sur `/blog/` | 0 | **17** |
| `<h1>` par page | 2 | **1** |
| URLs au sitemap | 23 | **28** |
| `/expertise/` | 599 mots dupliqués de la home | **808 mots uniques** |
| Pages `/quiz/` | 404 | **200** |

### Tutoiement du blog (20/08/2026)

Les 7 plus anciens articles avaient encore un corps au vouvoiement, alors que
tous les blocs ajoutés lors de la refonte étaient en « tu ». Les pages
mélangeaient donc les deux registres, ce qui se voyait à la lecture.

- **98 occurrences** de vous/votre/vos converties, plus 3 impératifs
  (`Demandez`, `Commencez`, `Divisez-les`) qu'un simple remplacer-tout aurait
  laissés passer.
- **53 tirets cadratins** supprimés du corps des articles, remplacés par des
  virgules ou des deux-points selon le sens, et les titres `Étape N — Titre`
  passés en `Étape N : Titre`.
- **7 champs de pré-rendu** de `generate-routes.js` également repris : le corps
  de l'article était corrigé mais la copie SEO servie dans le HTML restait au
  vouvoiement.
- **4 « vous » volontairement conservés**, dans `choisir-expert-application-mobile` :
  ce sont les questions que le lecteur pose à un prestataire, le vouvoiement y
  est correct.
- **Effet de bord utile** : plusieurs de ces articles promettaient encore « un
  appel gratuit de 30 minutes », vestige du Calendly retiré le 22/06/2026. Ces
  passages renvoient maintenant vers l'audit ou WhatsApp.

La contradiction de documentation qui avait produit ce mélange est tranchée :
`documentation/context/positionnement.md` classait le blog en vouvoiement,
`content-plan.md` imposait « tu » partout. Le blog tutoie.

## Index Google au 11/10/2026, et la refonte de l'accueil

Constaté par une recherche `site:noecalmes.fr` (Noé demandait quoi retirer et
quoi ajouter dans Search Console après le renommage des ancres) :

- **33 résultats, tous des pages canoniques propres** : aucune adresse
  morte, aucun doublon, **rien à faire retirer**.
- **Les ancres ne sont pas des pages.** Google indexe l'adresse sans ce qui
  suit le « # » : renommer `#confiance` en `#avis-clients` ne crée ni ne
  supprime rien dans l'index. Les anciens noms restent valables pour les liens
  déjà partagés (`ANCIENNES_ANCRES`, voir `documentation/architecture/landing-page.md`).
- **Trois articles du sitemap n'apparaissent pas** :
  `/blog/combien-coute-application-mobile/`,
  `/blog/combien-rapporte-application-mobile/`,
  `/blog/creation-application-mobile-toulouse/`. À confirmer avec
  « Inspection de l'URL » (la recherche `site:` est approximative).
- **L'extrait Google de `/blog/combien-de-temps-creer-application-mobile/`
  dit encore « 4 à 6 semaines »** : la page dit « 45 jours en moyenne »
  depuis la refonte, Google ne l'a pas encore relue.

**La refonte est en ligne depuis le 11/10/2026 au soir** (branche
`claude/refonte-accueil` versée dans `main`). **À faire dans Search Console**
(pas avant la mise en ligne : Google aurait relu l'ancienne version).
« Inspection de l'URL », puis « Demander l'indexation », dans cet ordre (le
quota est d'une dizaine par jour) : l'accueil,
`/blog/combien-de-temps-creer-application-mobile/`, `/faq/`,
`/creation-application-mobile/`, les trois articles absents ci-dessus,
`/blog/mvp-application-mobile/`, puis `/expertise/` (le chiffre d'une agence
y est passé à 20 000 €) et `/projets/` (les avis, noms masqués). Les autres
articles touchés par les 45 jours (salle de sport, coach formateur, guide)
seront relus d'eux-mêmes. Puis renvoyer le sitemap (36 URLs).

**Fait le 11/10/2026 vers 19 h 30** (avec l'accord de Noé, depuis son Chrome) :
les dix demandes d'indexation, dans l'ordre ci-dessus, toutes « Indexation
demandée », et le sitemap renvoyé (« Sitemap envoyé », 36 pages découvertes,
lu la dernière fois le 10/10). Constat de l'inspection : les trois articles
absents sont « Explorée, actuellement non indexée » (Google les a lus, le
13/08, le 27/09 et le 31/07, et a choisi de ne pas les garder) : ce n'est pas
une panne technique mais un jugement de qualité ou de priorité. Si dans trois
semaines ils ne sont toujours pas indexés, regarder s'ils doublonnent une
autre page (« combien coûte » face à `/faq/` et au quiz budget, par exemple)
et leur donner des liens entrants depuis les pages qui marchent.

## Ce qui reste à faire (par priorité)

1. ~~Déployer le chantier du 20/08~~ **fait le 20/08/2026** (commit 810fc04).
2. **[Search Console] Renvoyer le sitemap** (23 → 28 URLs), **relancer
   « Valider la correction »** sur « Erreur liée à des redirections », et
   demander l'indexation des nouvelles URLs. Voir la section Search Console
   plus haut. À faire maintenant que le correctif est en ligne : la validation
   du 08/08 avait échoué parce que le site était encore cassé au rendu.
2. **[Noé] Trancher le doublon Google Business** (garder la fiche sobre
   Toulouse, supprimer la fiche à mots-clés) et publier la modification en
   attente sur la fiche gardée.
3. **Surveiller la validation Search Console** (10-15 jours) après le
   déploiement. Si la validation échoue encore, c'est un signal différent : le
   rendu est réparé cette fois, il faudra chercher ailleurs.
4. **Backlinks** : profils, annuaires, fiche Google Business, post « app à 13 000 €/mois ».
   C'est devenu le principal levier restant : le technique est traité, le
   contenu tourne, l'autorité externe est ce qui manque.
5. **Contenu** : le cluster continue via la tâche hebdo (sujets 14 à 19).
6. **Technique (non urgent)** : optimiser le poids des images (webp).
7. **Page locale Toulouse** : c'est aujourd'hui un article de blog
   (`/blog/creation-application-mobile-toulouse/`) avec le balisage local. Si la
   requête décolle, envisager une vraie page service hors `/blog/`. Ne pas créer
   la seconde page tant que la première n'a pas de clics : deux pages sur la
   même requête se cannibalisent.

## Process pour publier un brouillon

Le process a changé le 20/08/2026 : **l'étape sitemap a disparu** (il est
généré), et deux nouvelles étapes sont désormais obligatoires.

1. Relire le fichier dans `drafts/`.
2. Coller l'objet dans `BLOG_ARTICLES` (`src/Blog.jsx`). C'est la **seule**
   source du `metaTitle` (≤ 65 caractères) et de la `description` (≤ 155).
3. **Ajouter le slug dans la table `ARTICLES_LIES`** (`src/Blog.jsx`) : ses 3
   liens sortants, ET le citer dans au moins 2 autres entrées pour qu'il
   reçoive des liens entrants. Sans ça, le build échoue.
4. Ajouter la route dans `scripts/generate-routes.js` (tableau `blogRoutes`) :
   seulement `path`, `heading` et `content`. **Ne pas y remettre `title` ni
   `description`**, ils sont lus depuis `Blog.jsx` et seraient ignorés.
5. `npm run build`. Vérifier les 4 lignes de contrôle (maillage, meta, sitemap,
   liens). Si l'une échoue, le message dit quoi corriger.
6. Commit, push, puis demander l'indexation de la nouvelle URL dans Search
   Console. L'URL porte **toujours** la barre finale.

> Le sitemap se met à jour tout seul : l'article y entre parce qu'il est généré,
> pas parce qu'on a pensé à éditer un fichier.
