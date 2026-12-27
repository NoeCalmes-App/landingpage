---
name: seo-lundi
description: Le SEO du lundi pour Noé. Relève Search Console (28 jours) dans son Chrome, compare aux pages du site, choisit UNE action de la semaine (page d'offre, enrichissement ou article sur une requête d'acheteur), la publie de bout en bout, met la file et le tableau de bord à jour et termine par la ligne d'indexation. À utiliser quand Noé demande « seo de la semaine », « le seo du lundi », « on fait la page de la semaine », « analyse search console » ou « qu'est-ce qu'on publie cette semaine ».
---

# Le SEO du lundi

Livrable : une page ou un article en ligne et vérifié, le relevé Search Console
dans `documentation/strategy/seo/README.md`, la file `idees-articles.md` à jour,
et la ligne d'indexation à donner à Noé. Compte deux heures, pas plus : la
stratégie arrêtée le 16/11/2026 (section « Stratégie arrêtée » du README) dit
que les clients rapides viennent d'ailleurs, le SEO construit l'actif.

## Avant tout

Lire dans cet ordre, sans en sauter :

1. `documentation/strategy/seo/README.md`, section « Stratégie arrêtée le 16/11/2026 » : ce qu'on vise (requêtes d'acheteur, pages d'offre, liens entrants), ce qu'on ne fait pas (gros mots-clés d'agences, pages par ville).
2. `documentation/strategy/seo/idees-articles.md` : la file, les chantiers ouverts, les briefs abandonnés et pourquoi.
3. `documentation/strategy/seo/publier-un-article.md` : le runbook, phases 0 à 8. Il s'applique aussi à une page d'offre (phase 0 anti-doublon, garde-fous du build, vérification en ligne, ligne d'indexation).
4. `documentation/context/vocabulaire-mobile-web.md` : avant d'écrire une ligne.
5. `documentation/context/positionnement.md` : la cible, les deux offres, les prix et la règle de la maquette (refait le 25/12/2026).

## Étape 1 : le relevé Search Console (15 minutes)

Dans le Chrome de Noé (outils `claude-in-chrome`), ouvrir :

```
https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Anoecalmes.fr&num_of_days=28&breakdown=query&metrics=CLICKS%2CIMPRESSIONS%2CPOSITION
```

Mettre 250 lignes par page, puis lire le tableau par JavaScript (les lignes
`table tr`, colonnes requête, clics, impressions, position). Refaire la même
chose avec `breakdown=page`. Noter dans le README, sous la stratégie, une ligne
datée : clics, impressions, position moyenne, et les trois mouvements notables.

Puis, chaque lundi, deux contrôles ajoutés le 20/12/2026 (ils auraient montré dès septembre
quatre articles hors de Google) :

- **Indexation** : Search Console, « Pages ». Noter « Dans l'index » et lire la ligne « Explorée,
  actuellement non indexée » (clic sur la ligne, liste des adresses). Une page d'offre ou un article
  d'acheteur qui y figure passe avant tout le reste : la dater si elle a vraiment changé, la relier
  depuis une page qui a des impressions, et donner sa ligne d'indexation à Noé.
- **Vitesse** : `npx -y lighthouse@12 https://noecalmes.fr/blog/combien-coute-application-mobile/
  --quiet --chrome-flags="--headless=new" --only-categories=performance --form-factor=mobile
  --output=json --output-path=/tmp/lh.json`, puis lire `largest-contentful-paint` et
  `cumulative-layout-shift`. Le chiffre varie d'une mesure à l'autre : en faire deux.

- **Google Analytics** (Noé, 27/12/2026 : « tu vérifies sur Analytics à chaque fois ? ») : ouvrir le rapport
  « Acquisition de trafic » sur 28 jours et noter les sessions « Organic Search », à comparer aux clics de Search
  Console (ils doivent se suivre). La bonne propriété est sous le compte « Avisimo » (267734799, propriété
  374886820, `G-K5SWRR85PN`) ; celle qui s'appelle « noecalmes.fr » sous « Compte Google Ads » est vide. Repère du
  27/12/2026 : 355 sessions, 306 directes, 33 réseaux sociaux, 12 recherche Google.

Reporter les 8 chiffres dans le tableau en tête du README (une colonne par lundi).

Ce qu'on cherche, dans l'ordre :

- **Une requête d'acheteur sans page** : « sur mesure », « devis », « prix »,
  « expert », « faire développer », « application web », « logiciel pour mon
  entreprise », « refonte », « reprendre ». Même dix impressions. C'est l'action
  de la semaine si elle existe.
- **Une page en première page sans clic** (position 5 à 12, CTR nul) : titre
  avec un chiffre, réponse exacte en première phrase.
- **Une page qui monte** après une refonte : la pousser (liens depuis la page
  Claude, l'accueil, les pages d'offre).
- **Une requête web** : le site est presque entièrement « mobile », la moitié
  de l'offre est web ; toute requête web est prioritaire.

On ignore : les gros mots-clés génériques en position 30 et plus (« création
application mobile »), les requêtes de pairs (paywall, churn, MRR), les villes.

## Étape 2 : traiter tout ce que le relevé justifie (Noé, 30/11/2026)

Le lundi, on fait **toutes** les actions que les chiffres montrent, dans cet
ordre de valeur, et aucune par principe : un lundi peut en demander une, un
autre quatre.

1. Les pages en première page sans clic (position 5 à 12, CTR nul) : titre
   avec le chiffre, réponse exacte en première phrase.
2. Les articles qui perdent des impressions sur une requête d'acheteur :
   enrichir (`dateMaj`), et y relier les pages d'offre.
3. Une page nouvelle, seulement si une requête d'acheteur n'a aucune page pour
   y répondre (phase 0 du runbook obligatoire).
4. Les liens internes vers les pages d'offre depuis les articles qui ont des
   impressions.

Jamais une page pour faire du volume : elle divise la requête et les liens au
lieu de les gagner. Et toujours terminer par la liste des liens entrants à
obtenir côté Noé (`liens-entrants.md`), sa partie du lundi.

| Constat | Action |
|---|---|
| Requête d'acheteur sans page | Page d'offre dans `src/PagesSeo.jsx` (modèle : `PageSurMesure`) : prix, délai, méthode, bouton |
| Angle informationnel non couvert, tapé par un acheteur | Article, runbook complet |
| Un H2 couvre l'angle, mal | Enrichir l'article (`dateMaj`), pas un second article |
| Page en première page sans clic | Titre et première phrase |

## Étape 3 : publier de bout en bout

Avant d'écrire : les six points à cocher en tête de `publier-un-article.md` (requête
d'acheteur, lisible par Google, elle vend, Google comprend, local, mesure). Ils valent
pour une page d'offre comme pour un article.

Pour une page d'offre, les endroits à câbler (modèle le plus récent : `/refonte-application-web`,
commit du 20/12/2026) :

1. `src/PagesSeo.jsx` : le composant, `appliquerMeta` (title 65, description 155 ; **aucun commentaire entre `path` et `title`**, le générateur les lit par expression régulière), `LIENS_MAILLAGE`.
2. `src/App.jsx` : import `lazy`, résolution du chemin, `allerVers`, rendu, liste `pagesDeVente`.
3. `src/Footer.jsx` : le lien.
4. `scripts/generate-routes.js` : `corpsSeoPages`, `sectionRoutes`, `siteNav`, `navHome` + `libelles`, llms.txt, **et `SERVICES_PAR_PAGE`** (le service que vend la page, balisé pour Google).
5. Des liens depuis au moins trois pages qui ont déjà des impressions sur le sujet (articles, pages d'offre voisines).
6. `npm run build`, `node scripts/photographier-pages.mjs`, puis `npm test` : garde-fous au vert et « N sur N » photographiées (le build qui échoue ne bloque pas `git push`, donc lire la sortie). Montrer la page à Noé sur l'aperçu `landing-page-dist` et attendre son « ok ».
7. Push de mes seuls fichiers, attendre `gh run watch`, vérifier en ligne : `<title>`, un seul `<h1>`, `data-photo` présent, bloc `#service`.

Pour un article : phases 0 à 8 du runbook, sans exception.

## Étape 3 bis : ce que je prépare pour Noé chaque lundi (Noé, 20/12/2026 : « fais tout à chaque fois »)

Noé veut que tout soit prêt, il ne lui reste qu'à cliquer ou à coller.

- **Journal du Net** : ouvrir le profil public (`journaldunet.com/account/noe-calmes-243620`, sans connexion) pour
  voir ce qui est publié. Une chronique par mois : je l'écris (`tribune-jdn-N.md`), et si Noé est connecté au JDN
  dans son Chrome je remplis le formulaire ; **c'est lui qui relit et clique « Soumettre »**. Je ne saisis jamais
  son mot de passe.
- **LinkedIn** : un post par semaine tiré de la page ou de l'article travaillé, dans un bloc de code, selon
  `documentation/strategy/linkedin-posts.md` (pas de lien dans le corps, un seul appel par mot-clé). Noé publie.
- **Avis** : rappeler le message et le lien Google (`avis-trustpilot.md`, section 5) tant que la fiche Google a
  moins de cinq avis. Noé envoie lui-même, je n'écris jamais à ses clients.
- **Nouvel article** : sa ligne dans `COUVERTURES` (`src/BlogVisuel.jsx`).
- **Vitesse et accessibilité** (Noé, 21/12/2026) : une mesure par lundi, après la publication, sur l'accueil et
  sur la page travaillée dans la semaine : `npx lighthouse@12 URL --only-categories=performance,accessibility
  --form-factor=mobile`. Repère du 21/12/2026 sur PageSpeed (accueil, téléphone et ordinateur) : vitesse 99,
  accessibilité 100, bonnes pratiques 100, SEO 100. La vitesse varie de quelques points d'un test à l'autre : on ne
  corrige que sous 90, ou si un point d'accessibilité passe en échec. Les réglages à ne pas défaire sont dans
  `documentation/architecture/landing-page.md`, « La vitesse de l'accueil ». Les scripts de mesure Meta et Google ne
  se retardent pas davantage.

## Étape 4 : consigner et terminer

- `idees-articles.md` : le chantier passe en ✅ avec la date, ce qui a été appris, et « à mesurer le » (un mois).
- `README.md` : une ligne dans la section de la semaine.
- Mémoire (`.claude/projects/.../memory/`) seulement si Noé a donné une règle ou un chiffre nouveau.
- Terminer par la ligne d'indexation, toujours :

```
Il te reste à indexer la page : https://noecalmes.fr/CHEMIN/

Search Console → « Inspecter une URL » → coller l'URL → « Demander une indexation ».
Barre finale comprise, sans renvoyer le sitemap, jamais une URL déjà indexée.
```

## Règles absolues

- Tout en français, tutoiement, pas de tiret cadratin.
- Jamais « site » pour une application web, jamais « SaaS » seul, jamais « le web coûte moins cher » (le périmètre fait le prix).
- **Le prix, depuis le 27/11/2026 (offre du Drive)** : un seul chiffre, « autour de 10 000 € », agence « 30 000 à 60 000 € » (Noé, 20/12/2026). Jamais « à partir de », jamais une fourchette, jamais un palier, jamais un prix par support. Délai « 1 à 2 mois », plus jamais « 45 jours ». La maquette ne s'offre plus (Noé, 25/12/2026) : ne jamais promettre de la voir avant de signer ou de payer, jamais « gratuite » ni « offerte ». L'appel dure 30 minutes. Détail : `documentation/architecture/landing-page.md`, « L'offre du Drive sur tout le site ».
- **Le développeur qui exécute** (Noé, 20/12/2026) : il code ce qu'on lui demande, pas ce qui fait payer et revenir. Une phrase au plus par article, avec un lien vers `/#pourquoi-avec-moi` ; l'explication complète vit dans « Choisir son expert » et sur l'accueil.
- Aucun chiffre qui n'est pas déjà sur le site ou dans `positionnement.md`.
- Jamais le nom de l'application confidentielle (voir la mémoire du 09/11).
- Ne pas renommer un slug indexé. Ne pas créer de page par ville.
- **L'offre de référence** : « Ma cible » et « Mes offres » dans `documentation/context/positionnement.md` : le professionnel installé qui a déjà des clients, quatre métiers d'exemple (coach sportif, restaurant, salon et institut, formateur), l'application qui « rapporte deux fois ». Les prix par support de ce document ne s'affichent pas sur le site.
- **La cible se trie par le budget, pas par le métier** (Noé, 16/12/2026) : priorité aux requêtes de celui qui a un devis, une application à refaire, ou qui cherche « sur mesure ».
- Le bouton d'appel mène au formulaire du site : il dit « Réserver mon appel gratuit », jamais « WhatsApp ».
- Pas de page par métier (coach, restaurant, salon, formateur) : aucune demande mesurée le 20/12/2026. Le verbe d'achat à viser est « faire développer ».
- Pas d'article « pour le volume » : chaque page vise quelqu'un qui peut acheter une application.
