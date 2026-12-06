# Prospection par signaux : trouver les entrepreneurs qui lancent une application

> Créé le 02/11/2026. Version gratuite de la méthode de Dimitri Cayrou (agence Prosper, ex-Leadmapp), que Noé ne prend pas.
> Outils : `scripts/prospection/signaux-bodacc.mjs`, `scripts/prospection/campagnes-ulule.mjs`, `scripts/prospection/signaux-etranger.mjs` et `scripts/prospection/revoir-vivier.mjs`. Les listes sortent dans `prospects-signaux/`, ignoré par git : **le dépôt est public, aucun nom de prospect ne doit y entrer.**

---

## 1. L'idée en deux phrases

On ne cherche pas des gens « qui pourraient vouloir une application ». On cherche des gens qui viennent **d'écrire eux-mêmes**, dans un registre public, qu'ils lancent une application. Ils ont un projet, ils démarrent maintenant, et personne ne les a encore contactés.

## 2. Comment Dimitri a fait (lu le 02/11/2026 dans son Sheet « prospects_noe_calmes »)

Rien de secret. Sur ses 5 prospects :
- 3 annonces publiques **Codeur** (le client poste son projet, 88 à 160 indépendants répondent) ;
- 1 annonce **cofondateur.fr** ;
- 1 application payante avec de mauvais avis **Trustpilot** ;
- les emails trouvés avec **lemlist** (un sur deux faux, il l'a vu).

Son vrai travail : une ligne « angle d'approche » par prospect, bien écrite. C'est ce qu'on reproduit, avec une source qu'il n'utilisait pas.

## 3. La cible (Noé, 02/11/2026)

> « Des entrepreneurs qui ont déjà un business à côté, qui n'ont pas de business d'application. Des restaurateurs, des gens dans le coaching sportif, qui ont déjà une audience. Ils veulent diversifier leurs sources, ils ont une idée. Ils ont l'argent, ils veulent faire appel à un pro. »

Trois conditions, toutes nécessaires :
1. **De l'argent** : une entreprise qui tourne, un capital, ou un financement. Noé, le 03/11 : « si elle a une entreprise à côté, donc elle a de l'argent, ça veut rien dire ». Il faut des preuves fortes, voir la règle de la partie 6.
2. **Démarrer bientôt** : il vient de créer ou de modifier sa société pour ce projet.
3. **Pas de technique** : s'il sait coder, il la fera lui-même.

Et trois repères donnés par Noé le 04/11/2026 :
- **l'âge** : ses clients ont souvent 40 à 60 ans ; avant 30 ans, on fait avec l'IA ou un ami. Le script lit le mois de naissance du dirigeant dans l'annuaire : moins de 30 ans, deux points de moins ; 38 à 62 ans, un point de plus ;
- **la taille** : il vend à des solopreneurs et à de petits patrons. La société visée doit avoir moins de 10 salariés et moins de 2 millions de chiffre d'affaires, sinon elle ira vers une agence. Les autres sociétés du fondateur peuvent être grosses, c'est même une preuve d'argent ; au-delà de 5 millions, c'est un budget d'agence ;
- **les micro-entreprises** : une micro de moins d'un an n'a pas de budget, elle est écartée. Une micro installée, avec des avis et des pubs, reste une piste.

Ordres de grandeur donnés par Noé le 02/11 : application web à partir de 5 000 à 7 000 €, application mobile autour de 8 000 à 10 000 € et plus, le plus gros projet à 17 000 €.

## 4. Les sources, de la meilleure à la moins bonne

| Source | Ce que ça dit | Coût | Comment |
|---|---|---|---|
| **BODACC, ajout d'activité** | Une entreprise en activité ajoute « exploitation d'une application… » à son objet | Gratuit | Automatique, script |
| **BODACC, création** | Une société est créée pour exploiter une application | Gratuit | Automatique, script |
| **BODACC, hausse de capital** | Une entreprise d'application vient de remettre de l'argent dans sa société. Pour toutes les pistes, une hausse depuis deux ans est une preuve d'argent | Gratuit | Automatique, script |
| **BODACC, ventes de fonds de commerce** (depuis le 10/11/2026) | Le prix est écrit dans l'annonce. « Vente de fonds » : une société vend un fonds et garde au moins deux établissements, elle vient d'encaisser et son affaire continue. « Achat d'un 2e établissement » : une société installée s'agrandit. Aucun des deux ne parle d'application : c'est l'argent prouvé, le projet reste à trouver par la recherche web. Liste à part, `ventes-de-fonds-….csv`, et seulement 22 % d'opposition à la prospection, contre 84 % pour les sociétés neuves | Gratuit | Automatique, script |
| **Ulule, campagnes réussies** | Un porteur a collecté de l'argent pour son application, et dit souvent ce que l'argent va payer | Gratuit | Automatique, script |
| **Bibliothèques de pubs Meta et Google** | La piste paie déjà de la publicité : elle dépense pour grandir | Gratuit | À la main, pour les pistes retenues |
| **AFNIC, domaines .fr créés** | La piste vient de réserver « monappli.fr » : elle prépare sa sortie, et c'est l'adresse de son site | Gratuit | Automatique, script |
| **Google Maps** | La note et le nombre d'avis d'un commerce : au moins 50 avis sur plus de trois ans, le business tourne | Gratuit | Navigateur intégré, pour les pistes retenues |
| **Argent public et recrutements** | Prêt d'honneur, Réseau Entreprendre, Bpifrance, incubateur, concours ; offres d'emploi commerciales | Gratuit | Recherche web, deuxième passe des agents |
| **Suisse, Feuille officielle du commerce** | API publique, recherche par mot dans le texte, but de la société, capital, dirigeants dans le texte. Environ 5 à 10 annonces par semaine en français, allemand et italien | Gratuit | Automatique, script |
| **Monaco, Journal de Monaco** | Le numéro du vendredi : constitutions et modifications d'objet, l'objet en clair, pas les dirigeants. 0 à 1 par semaine | Gratuit | Automatique, script |
| Annonces « je cherche » | Codeur, Comeup, cofondateur.fr, posts LinkedIn « je cherche un développeur », groupes Facebook et Reddit d'entrepreneurs | Gratuit | À la main, 15 min par semaine |
| Journal de Monaco | Rubrique des insertions légales : les sociétés monégasques qui se créent | Gratuit | À la main, pas encore automatisé |
| Lauréats de prêts d'honneur et d'incubateurs | Initiative France, Réseau Entreprendre et les incubateurs publient leurs promotions | Gratuit | À la main |
| Mauvais avis d'applications payantes | Trustpilot, stores : une application qui perd ses abonnés | Gratuit | À la main, pour « reprendre » ou « faire évoluer » |

**Écartés par Noé le 04/11/2026** : les domaines .fr comme source de pistes (« s'il sait créer un nom de domaine, il ne fera pas appel à moi » ; ils restent un signe de démarrage pour les pistes du BODACC) et les posts LinkedIn « je cherche un développeur » (« concurrence de fou »).

**Les pays voisins, vérifiés le 04/11/2026** (Noé : « des endroits où il y a de l'argent »). La Suisse et Monaco se lisent, voir le tableau. Le **Luxembourg** protège la recherche de son registre par un captcha : on ne contourne pas. La **Belgique** publie chaque constitution dans un PDF, sans recherche par mot : il faudrait télécharger un millier de PDF par semaine, plus tard si le reste manque de volume.

**Ce qui ne marche pas, vérifié le 03/11/2026.**
- **La base des marques de l'INPI** n'affiche aucun résultat dans le navigateur, même pour « doctolib ».
- **Chercher des phrases dans la bibliothèque Meta** (« notre application arrive », « bientôt sur l'App Store ») ne sort rien d'utile : une pub, en Tunisie.
- **Reddit** refuse la lecture sans compte.
- **Les groupes Facebook** demandent une connexion.
- **Malt** bloque.
- **Codeur** masque le client, et un projet y reçoit 80 à 100 devis dans la journée.
- **cofondateur.fr** : des porteurs qui offrent des parts, pas un budget.

On ne cherche pas non plus les pseudonymes des gens : c'est peu fiable et hors du cadre de la prospection entre professionnels.

**L'astuce Codeur.** Une annonce Codeur ne montre pas qui l'a postée. Mais le même projet est souvent déclaré au BODACC avec les mêmes mots (« marketplace BTP », « mise en relation particuliers et artisans »). Une recherche de ces mots dans le CSV retrouve parfois l'entreprise, et donc un contact direct.

**Pappers et societe.com** revendent les données publiques de l'annuaire officiel, y compris les autres mandats des dirigeants et les comptes publiés. Le script les lit à la source, gratuitement, sans abonnement.

## 5. Ce que fait le script

```bash
node scripts/prospection/signaux-bodacc.mjs
```

Par défaut, les 7 derniers jours. `--jours 30` ou `--depuis 2026-10-01` pour remonter plus loin.

1. Il lit au BODACC toutes les créations et tous les changements d'activité qui parlent d'application, d'app mobile ou web, de plateforme, de marketplace ou de logiciel en ligne. Essayé le 04/11/2026 et retiré : « mise en relation », « réservation en ligne », « service en ligne » seuls. Sur une semaine, 38 pistes de plus et aucune bonne : du conseil, des holdings. Les vrais projets disent « application » ou « plateforme ». « Marketplace » est gardé à la demande de Noé, pour celui qui en crée une ; ceux qui vendent sur une marketplace vont au bruit.
2. Il écarte le bruit : livreurs Uber Eats, revendeurs Vinted, streamers, « application de résine », sociétés en liquidation.
3. Il écarte les **concurrents** : développeurs, agences web, sociétés informatiques.
4. Il interroge l'annuaire officiel des entreprises : dirigeants, date de création, métier actuel, salariés, établissements, chiffre d'affaires quand il est publié. Il garde une mémoire locale, donc le lancement de la semaine suivante est rapide.
5. Il écarte les personnes qui ont **refusé la diffusion** de leurs données : on ne les prospecte pas.
6. **Le profil du fondateur.** Pour chaque dirigeant, il cherche toutes les autres entreprises actives qu'il dirige, avec le même nom, le même prénom et le même mois de naissance. Si une holding préside la piste, il ouvre la holding pour trouver la personne derrière et ses filiales. Il range ces entreprises en commerce, holding, immobilier ou informatique, et les décrit dans la colonne « Autres entreprises du fondateur ».
7. **La hausse de capital.** Il lit aussi les hausses de capital de la semaine, et relit tout l'historique BODACC de chaque piste, 100 entreprises par appel. L'annonce de hausse donne le nouveau capital, l'ancien est dans une annonce précédente.
   - Une hausse depuis deux ans d'au moins 5 000 € rapporte 2 points, ou 3 si le capital a au moins doublé.
   - Une entreprise dont l'activité est une application et qui vient d'augmenter son capital devient une piste « Hausse de capital ». On écarte les sociétés civiles, les grands groupes au-delà d'un million, les holdings et les sociétés de programmation.
   - La colonne « Preuves d'argent (registres) » liste ce que les registres prouvent : hausse de capital, capital d'au moins 10 000 €, chiffre d'affaires d'au moins 100 000 €, salariés, établissements. « Le fondateur dirige une autre entreprise » n'y figure pas.
8. **Le domaine .fr.** L'AFNIC publie chaque jour la liste des domaines .fr créés la veille et garde trois mois en ligne. Le script les lit, les garde en mémoire locale, et cherche le nom de chaque piste, collé ou avec des tirets. Résultat dans la colonne « Domaine .fr récent », avec la date. Premier passage le 03/11/2026 : 38 pistes sur 227, souvent un domaine réservé des semaines avant la société.
9. **L'App Store.** Pour les 60 meilleures pistes, il cherche si une application existe déjà sous le nom de l'entreprise ou du dirigeant. Le résultat va dans la colonne « App déjà en ligne ? ».
10. Il note chaque piste et explique la note en clair dans la colonne « Pourquoi ».
   - **Ce qui fait monter la note :**
     - une entreprise déjà en activité, avec un autre métier, qui ajoute une application : **la cible numéro un** ;
     - un projet précis, comme « mise en relation entre X et Y », plutôt qu'un objet social vague ;
     - un modèle de revenus déclaré : abonnement, commission, réservation ;
     - un secteur proche des clients de Noé ;
     - une société avec du capital ;
     - une hausse de capital depuis deux ans ;
     - un domaine .fr réservé ces trois derniers mois.
   - **L'argent du fondateur** fait aussi monter la note :
     - il dirige déjà d'autres entreprises, encore plus si l'une a plus de trois ans ;
     - il a une holding ou du patrimoine immobilier ;
     - une de ses entreprises a des salariés, plusieurs établissements, ou au moins 100 000 € de chiffre d'affaires publié.
   - **Ce qui fait baisser la note :**
     - un objet social fourre-tout ;
     - une micro-entreprise toute neuve ;
     - un fondateur qui dirige une société informatique, signalé dans la colonne « Fondateur technique ? » ;
     - une application déjà sur l'App Store.
11. Il écrit `prospects-signaux/signaux-du-AAAA-MM-JJ-au-AAAA-MM-JJ.csv`, trié par note, avec des colonnes vides pour le suivi : contact, canal, message envoyé, relance, réponse, statut.
12. **L'opposition à la prospection** (depuis le 10/11/2026). L'annuaire officiel publie pour chaque société le champ `opposition_diffusion_commerciale` : son représentant s'est opposé, au guichet unique, à l'usage de ses données pour la prospection (article R.123-320 du code de commerce). Le script écarte ces sociétés et le dit dans son compte rendu. Mesuré le 06/11/2026 : 84 % des pistes de la liste BODACC, presque 100 % des sociétés créées depuis 2025, 15 à 17 % des sociétés d'avant 2023. La colonne « Opposition à la prospection » vaut « non » ou « inconnue » (champ absent du registre). La portée exacte de l'opposition, pour un contact trouvé sur le site de l'entreprise, n'a pas été tranchée par un juriste : en attendant, c'est une exclusion. `revoir-vivier.mjs` signale aussi les « À creuser » passées en opposition. Premier passage avec ce filtre, le 10/11/2026 sur 7 jours : 424 pistes après tri du bruit, 210 en non-diffusion, 311 en opposition, 32 écrites. La liste est quatre à cinq fois plus courte qu'avant, mais on peut écrire à tout le monde dedans.
13. **Les ventes de fonds de commerce**, dans une liste à part, `prospects-signaux/ventes-de-fonds-du-…-au-….csv`. Le script lit les avis initiaux de la famille « vente » qui portent un prix, de 50 000 € à 3 M€ (en dessous, un petit commerce qui ferme ; au-delà, une opération de groupe). Il garde le vendeur si c'est une société (jamais une personne physique : pas de contact professionnel, adresse peut-être personnelle), active, de moins de dix salariés, hors holding, foncière et informatique, qui garde au moins deux établissements ouverts (le fonds vendu compte peut-être encore). Il garde l'acheteur quand l'annonce parle d'un établissement « secondaire ou complémentaire » : une société installée qui s'agrandit. Les mêmes vérifications que pour les autres pistes s'ajoutent : annuaire, profil du fondateur, hausse de capital, domaine .fr. La note part de 3, monte avec le prix (100 000 €, 150 000 €), l'ancienneté, un secteur proche des clients de Noé, et baisse de 2 pour un vendeur de plus de 62 ans, qui part souvent à la retraite. L'adresse de l'ancien propriétaire, écrite dans l'annonce, n'est jamais lue ni stockée. `--sans-ventes` saute cette partie. Premier passage, le 10/11/2026 sur 7 jours : 602 ventes publiées, 385 sociétés à vérifier, 153 vendeurs sans autre établissement et 47 sociétés hors cible écartés, 44 gardés (29 vendeurs, 15 acheteurs), tous sans opposition, par exemple un coiffeur de 45 ans qui vend un salon et en garde un autre, ou un restaurateur de 48 ans qui ouvre un troisième restaurant. La note part plus haut que celle des pistes d'application : les deux listes ne se comparent pas.

Durée : environ 8 minutes, car l'App Store limite le rythme des recherches et l'annuaire se lit à 7 fiches par seconde. `--sans-app-store`, `--sans-afnic` et `--sans-ventes` vont plus vite.

**Le vivier** : `node scripts/prospection/revoir-vivier.mjs` revoit chaque lundi toutes les « À creuser » des semaines passées. Beaucoup manquent d'un seul signe. Le script refait les vérifications gratuites (nouvelle annonce BODACC, domaine .fr réservé, salariés ou chiffre d'affaires apparus, application sortie) et écrit `vivier-AAAA-MM-JJ.csv` et `vivier.json` avec celles qui ont bougé. La commande du lundi les requalifie. Un tri unique devient un stock qui mûrit.

**La Suisse et Monaco** : `node scripts/prospection/signaux-etranger.mjs` lit les 7 derniers jours des deux registres, garde les annonces dont l'objet parle d'application ou de plateforme en français, en allemand ou en italien, écarte les liquidations, les mutations qui ne changent pas le but et les sociétés qui vendent du code à d'autres, et écrit `etranger-AAAA-MM-JJ.csv`. Identifiants « ch-CHE-… » et « mc-… ». Premier passage le 04/11/2026 sur 14 jours : une trentaine de pistes, surtout suisses. Les comptes ne sont pas publiés en Suisse : les preuves d'argent viennent du capital, des autres mandats du dirigeant sur zefix.ch, du site et des avis.

**Les campagnes Ulule** ont leur propre script :

```bash
node scripts/prospection/campagnes-ulule.mjs
```

Il lit l'API publique d'Ulule, sans clé, et garde les campagnes de France lancées depuis 12 mois (`--mois 6` pour moins) :
- le nom ou le sous-titre parle d'une application ;
- au moins 3 000 € collectés ;
- l'objectif atteint, ou à moitié pour une campagne en cours.

Il écrit `prospects-signaux/ulule-AAAA-MM-JJ.csv` avec ce que finance l'argent et qui porte le projet. La colonne « Nouvelle ? » marque les campagnes jamais vues. Environ 2 minutes. Premier passage le 03/11/2026 : 17 campagnes, dont 4 qualifiées le jour même. **Toutes avaient leur application déjà sortie**, codée par le fondateur ou une équipe : l'argent collecté avait déjà servi. Depuis, le script ne garde que les campagnes en cours ou finies depuis moins de 60 jours, pour arriver avant que l'application soit faite.

**Ouvrir dans Google Sheets** : Fichier, Importer, Importer, choisir le CSV, « Insérer de nouvelles feuilles ».

## 6. La routine du lundi

**Deux passages par semaine** : le lundi en entier, le jeudi en court (`--jours 4`), pour qu'une annonce du mardi n'attende pas six jours.

**Côté Claude, environ 20 minutes.** Dans Claude Code, ouvert sur landing-page, Noé demande « lance la prospection du lundi ». La commande `qualifier-signaux` (`.claude/skills/qualifier-signaux/`) :
1. lance les deux scripts, BODACC et Ulule ;
2. revoit le vivier des « À creuser » et requalifie celles qui ont bougé, puis choisit les pistes jamais qualifiées, avec `scripts/prospection/choisir-pistes.mjs` : les 24 meilleures notes du BODACC (7 ou plus), 4 campagnes Ulule et 3 pistes de Suisse ou de Monaco ;
3. fouille le web pour chacune, en deux passes. Un tri en 4 recherches : le business existe-t-il, l'application est-elle déjà faite, y a-t-il un développeur ? Puis 12 recherches sur celles qui restent : argent public (prêt d'honneur, Réseau Entreprendre, Bpifrance, incubateur), recrutements, presse locale, avis, registres, parcours du dirigeant, contacts professionnels publics ;
4. lit LinkedIn, Instagram et Facebook dans le Chrome de Noé, pour les pistes retenues. Lecture seule, 15 pages au plus, lentement, car LinkedIn interdit les robots et c'est le compte de Noé ;
5. regarde, dans le navigateur intégré, les pubs de ces pistes dans les bibliothèques publiques de Meta et de Google, et leur fiche Google Maps pour les commerces ;
6. donne un verdict, « À contacter », « À creuser » ou « À écarter », avec une accroche, et rédige les messages ;
7. fait entrer les « À contacter » dans Nowork, avec `nowork/scripts/importer-prospects-signaux.mjs`. Chaque piste devient une fiche « Nouveau », provenance « Prospection », en tête de « À faire maintenant ».
   - Une **bulle**, lue au survol comme celles d'un lead Meta : pourquoi lui, son projet, l'argent, le démarrage, comment je l'ai trouvé. Un clic copie tout le dossier et le message, pour les coller à une IA. La fiche est en violet clair partout : carte, ligne, liste ; le bleu reste à la carte sélectionnée, le rouge au retard. Le descriptif reste vide pour Noé.
   - Le **bloc-notes** donne le message prêt et tout le dossier.
   - Une piste jointe seulement par LinkedIn ou Instagram entre aussi, le lien dans la note.
   - Une piste déjà dans Nowork, par son SIREN, son téléphone ou son email, est sautée.
   - Rien n'est envoyé à personne ;
8. livre `prospects-signaux/a-envoyer-AAAA-MM-JJ.md`, écrit par `scripts/prospection/recap-a-envoyer.mjs` : les messages à envoyer, et sous chacun, qui est la personne. C'est le document de Noé. Il livre aussi `qualifies-AAAA-MM-JJ.csv`, qui garde les « À creuser » et les « À écarter ».

**La règle « À contacter », depuis le 03/11/2026.** Cinq conditions, toutes nécessaires :
1. Au moins **deux preuves d'argent fortes**. Les preuves fortes :
   - une hausse de capital ;
   - un capital d'au moins 10 000 € ;
   - au moins 100 000 € de chiffre d'affaires publié ;
   - des salariés ou plusieurs établissements ;
   - une levée de fonds, un prêt d'honneur ou un incubateur ;
   - une collecte réussie ;
   - un commerce de plus de trois ans avec au moins 50 avis Google ;
   - de la publicité payée ;
   - un fonds de commerce vendu ou acheté, prix écrit au BODACC (depuis le 10/11/2026).

   « Le fondateur dirige une autre entreprise », une holding, l'ancienneté ou des abonnés ne comptent jamais seuls.
2. Au moins **un signe de démarrage** de moins de six mois. L'annonce légale seule ne suffit pas.
3. **Personne de technique** dans l'équipe.
4. **Aucune application ni prestataire** qui ferait déjà le travail.
5. **Un contact professionnel public.**

Il manque une condition : « À creuser ».

**Côté Noé, environ 30 minutes.**
1. **Ouvrir Nowork.** Les « À contacter » sont en tête de « À faire maintenant », en violet clair. Dans chaque fiche, la bulle dit pourquoi lui et comment il a été trouvé, un clic la copie pour une IA, et le bloc-notes donne le message prêt et le canal. Vérifier en un clic le site et le message.
2. **Envoyer, un par un.** WhatsApp si un mobile professionnel est publié, ou SMS sans le lien si le numéro n'a pas WhatsApp, sinon email, sinon LinkedIn, sinon Instagram en message privé au compte professionnel. Jamais un envoi groupé. La fiche Nowork porte le téléphone ou l'email ; pour LinkedIn ou Instagram, le lien est dans la note et le message dans le bloc-notes, à coller soi-même.
3. **Survoler les « À creuser ».** Le plus souvent, on attend : le lieu n'est pas encore ouvert, ou le contact manque.
4. **Relancer une seule fois**, à J+3 sur une messagerie, à J+4 par email. Rien à J+10 : on arrête.
5. **Suivre dans Nowork**, comme un lead du formulaire : qualification, appel 1 puis visio 2. Le bouton « Premier message » ne s'affiche pas sur ces fiches, parce que son texte parle du formulaire : copier le message du bloc-notes.

**Ce que la qualification sait, et d'où.**

| Question | Comment on le sait | Fiabilité |
|---|---|---|
| A-t-il de l'argent ? | Automatique : hausse de capital, capital, salariés, chiffre d'affaires publié, collecte Ulule. Recherche web : avis Google, levée de fonds, incubateur. À la main : pubs Meta et Google. Les autres entreprises du fondateur ne sont qu'un indice | Bonne pour une société, faible pour une micro-entreprise neuve |
| Est-il technique ? | Une société informatique à son nom : automatique. Son LinkedIn et celui de ses associés, lus dans le Chrome de Noé | Très bonne |
| L'application existe-t-elle ? | L'App Store au nom de l'entreprise : automatique. Site, Google Play, outil sans code : recherche web | Bonne |
| Démarre-t-il bientôt ? | La date de l'annonce légale et le domaine .fr réservé : automatique. Une bêta, un salon, une page « bientôt », un recrutement : recherche web | Bonne quand le domaine est là, moyenne sinon |
| A-t-il une audience ? | Abonnés et derniers posts Instagram et Facebook, lus dans le Chrome de Noé | Bonne |
| Comment le joindre ? | Mentions légales, fiche Google, fiche App Store, email affiché sur Facebook ou Instagram | Environ une piste sur deux |

**Premier essai, le 02/11/2026.** Sur les 16 meilleures pistes de la semaine, la recherche a donné 1 piste à contacter, 7 à creuser et 8 à écarter. Elle a attrapé ce que le registre ne dit pas :
- un président développeur Android, dont l'application était déjà en ligne ;
- une équipe qui a déjà un CTO ;
- deux projets déjà montés sans code, sur Lovable et Base44.

Une première version sans code est un bon signal : l'idée est testée, et il faudra la vraie version.

Les réseaux, lus ensuite dans le Chrome de Noé, ont changé 6 verdicts sur 7. Ils ont révélé un cofondateur ancien développeur, une audience de 29 abonnés, un lancement annoncé et une halle gourmande en travaux avec son email. Bilan final : 4 pistes à contacter, 1 à creuser, 11 à écarter.

**Deuxième essai, le 03/11/2026, avec la nouvelle méthode** (deux passes, règle des deux preuves fortes, domaines .fr, pubs, Google Maps). Sur 20 pistes, 16 du BODACC et 4 d'Ulule : 2 à contacter, 6 à creuser, 12 à écarter. Ce que la méthode a attrapé :
- un directeur général qui se présente « Entrepreneur Tech & CTO » sur LinkedIn, derrière un restaurateur franchisé avec de vraies preuves d'argent : écarté ;
- un ancien commercial à la tête d'un réseau de dépôts, dont le groupe publie 1,5 M€ de chiffre d'affaires et paie des pubs Meta et Google, qui vient de créer une société d'application, l'affiche déjà sur son LinkedIn et publie son mobile : à contacter par WhatsApp ;
- un diagnostiqueur énergétique dont le bureau d'études fait 1,6 M€ avec 10 à 19 salariés, qui a réservé le domaine .fr de sa marque sept semaines avant de créer sa société de plateforme, joignable seulement sur LinkedIn : à contacter par LinkedIn ;
- deux banquiers qui créent une société de plateforme avec 15 000 € de capital et un cabinet à 90 avis Google, sans aucun signe de démarrage : à creuser, à revoir dans un mois.

La règle stricte donne moins de « À contacter », mais chacun a deux preuves d'argent, un signe daté et un contact vérifié. Les « À creuser » restent dans le tableau, avec ce qui leur manque, pour être revus quand un signe apparaît.

## 7. Le message

Le modèle, fixé le 05/11/2026 après de nombreuses versions refusées par Noé (« trop long », « pourquoi tu mets tout ça », « il ne me connaît pas », « trop direct », « ça fait IA »). `scripts/prospection/ecrire-messages.mjs` l'écrit à partir de la fiche : personne ne le réécrit à la main.

### Approcher quelqu'un qui ne te connaît pas

Il ne t'a rien demandé. Le premier message dit qui tu es, ce que tu crées, ce que tu as vu, et propose d'en parler. C'est tout.

- **Court** : il tient sur l'écran sans dérouler, 40 mots au plus.
- **Qui je suis** : « moi c'est Noé (noecalmes.fr) ». Le prénom seul, le lien pour voir ton travail.
- **Ce que je crée, selon son projet** : « des SaaS qui génèrent des revenus » s'il déclare du logiciel ou de l'abonnement, « des applications qui génèrent des revenus » si son application se vend, « des applications sur mesure » si son projet ne vend rien, comme une halle ou un outil interne.
- **La preuve** : « plus d'un million de téléchargements à ce jour ».
- **Pourquoi je lui écris** : un fait précis sur lui, « J'ai vu que… ». C'est là que le message devient personnel.
- **La fin** : « Ça vous dirait d'en parler ? ». Tu arrives d'égal à égal. Pas « vous avez déjà quelqu'un pour la partie technique ? » : ça fait prestataire.
- **Ce qu'on ne met pas** : l'offre de maquette, la demande de 15 minutes, un compliment, une idée sur son application, « votre numéro est sur… », le mot « prestataire ». Tout ça vient après une réponse, ou jamais.
- **Le profil compte autant que le texte** : vraie photo, « Noé Calmes · applications sur mesure », le site dans la description.
- **Le bon moment** : en semaine, entre 9 h 30 et 11 h 30 ou entre 14 h et 16 h.
- **Doucement** : quelques messages par jour, un par un. Trop d'inconnus d'un coup, et les signalements font bloquer le compte WhatsApp.
- **Le vocal, pour la relance** : 20 secondes de voix prouvent qu'un humain écrit.
- **Répondre comme on tape sur son téléphone** : phrases courtes, un point d'exclamation, et une question à la fin pour garder la conversation. « Comment m'avez-vous eu ? » est le moment où la vente se joue : pas de ton administratif, et on dit vrai.
- **Un non, c'est fini** : on remercie, on le note, on ne réécrit jamais.

### Les messages, sur WhatsApp, LinkedIn et Instagram

> **Message 1 :** Bonjour [Prénom], moi c'est Noé (noecalmes.fr), je crée [ce qui colle à son projet], plus d'un million de téléchargements à ce jour. J'ai vu que [un fait sur lui]. Ça vous dirait d'en parler ?
>
> **Si pas de WhatsApp, par SMS :** le même texte, sans le lien : venant d'un inconnu, un lien dans un SMS fait arnaque.
>
> **Relance à J+3 :** Bonjour [Prénom], je reviens vers vous pour [Nom du projet]. 15 minutes au téléphone, et je vous prépare la maquette de [son projet], gratuitement. Un oui ou un non me suffit.
>
> ⚠️ **À revoir avec Noé (6 décembre 2026)** : cette relance promet la maquette gratuite, alors que la maquette a désormais un prix et ne s'offre qu'au bon prospect, décidé à l'appel (`documentation/context/positionnement.md`, « Le parcours d'un prospect et la maquette »). Le texte ne change pas sans sa validation.
>
> **Si oui :** Super ! 15 minutes au téléphone, je vous donne mon avis sur le projet, gratuitement. Quand êtes-vous disponible ?
>
> **Si déjà quelqu'un :** Parfait, bonne continuation avec le projet ! Si un jour vous avez besoin d'un autre avis, n'hésitez pas.
>
> **Si « qui êtes-vous ? » :** Noé ! Je crée des applications pour des entrepreneurs qui n'ont pas de développeur, plus d'un million de téléchargements à ce jour. Pas une agence, c'est moi que vous avez en direct. Vous pouvez voir sur noecalmes.fr. Et vous, vous en êtes où ?
>
> **Si « comment m'avez-vous trouvé ? » :** Il est sur [où] ! J'ai vu passer [Nom du projet] dans les annonces légales, et je me suis dit que ça valait un message. Vous en êtes où ?
>
> **Si non merci :** Pas de souci, merci d'avoir répondu. Bonne continuation avec [Nom du projet].

Rien à J+10 : on arrête.

### Par email

> **Objet :** Une question sur [Nom du projet], ou mieux, ce qui parle de lui : court, sans vendre, comme un message entre deux personnes
>
> Bonjour [Prénom], moi c'est Noé, je crée [ce qui colle à son projet], plus d'un million de téléchargements à ce jour. J'ai vu que [un fait sur lui]. Ça vous dirait d'en parler ?
> Si ce n'est pas le moment, dites-le-moi.
> Noé Calmes, noecalmes.fr

La ligne de sortie est là parce que la CNIL demande une possibilité de refus. Sur WhatsApp, elle n'est pas dans le message 1, pour rester court : c'est « Un oui ou un non me suffit » de la relance qui la remplace. Relance par email à J+4, avec le même texte.

### Remarques utiles, selon le modèle déclaré

- **Mise en relation** : le plus dur est d'avoir de l'offre avant la demande. Commencer par un seul côté et une seule ville.
- **Abonnement** : tout se joue sur le moment où l'on demande de payer. Montrer la valeur avant l'écran de paiement.
- **Réservation** : un acompte ou un rappel la veille fait chuter les absences, et c'est ce que le professionnel paiera.
- **Fidélité pour commerçants** : c'est le commerçant qui paie. L'application doit lui prouver un retour chaque mois.
- **Entreprise avec une clientèle** (restaurant, coach, salle) : ses clients actuels sont ses premiers abonnés. L'application transforme une clientèle en revenu récurrent.

## 8. Règles à respecter

- **CNIL, prospection entre professionnels** : pas besoin d'accord préalable si le message concerne le métier de la personne. Chaque message dit qui écrit et permet de refuser la suite. Source : [CNIL, la prospection commerciale par courrier électronique](https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique).
- **WhatsApp et SMS** : même règle que l'email entre professionnels. Le message doit porter sur le métier de la personne, dire qui écrit et permettre de refuser la suite. Source : [CNIL, la prospection commerciale par SMS et MMS](https://www.cnil.fr/fr/la-prospection-commerciale-par-sms-mms).
- **Appel à froid** : la règle n'a pas été vérifiée ici. Premier contact par écrit, puis appel quand la personne répond.
- **Courrier papier** : seulement à l'adresse commerciale d'une société, jamais à un entrepreneur individuel.
- **Coordonnées professionnelles seulement.** Jamais l'adresse personnelle d'un entrepreneur individuel, même si le BODACC la publie. Jamais un email deviné.
- **Aucun contournement** : pas de faux navigateur ni de passage forcé d'une page bloquée pendant la recherche.
- **Personnes en non-diffusion** : écartées par le script, ne pas les chercher à la main.
- **Opposition à la prospection dans le registre** (champ `opposition_diffusion_commerciale` de l'annuaire) : écartée par le script depuis le 10/11/2026, et une piste déjà entrée dans Nowork qui se révèle en opposition ne reçoit plus de message ni de relance. Avant de lire ce champ, 4 des 6 personnes contactées les 2 et 3 novembre étaient en opposition. À faire trancher par un juriste : si l'opposition couvre aussi un contact publié par l'entreprise sur son propre site.
- **Ventes de fonds** : jamais de vendeur personne physique, jamais l'adresse de l'ancien propriétaire, et le prix ne se cite pas dans le message.
- **Aucune liste dans git.** Le dossier `prospects-signaux/` est ignoré ; ne jamais le forcer.
- **Quelqu'un qui dit non** : on le note dans le Sheet et on ne lui écrit plus jamais.

## 9. Mesurer

Chaque lundi, une ligne : pistes vues, messages envoyés, réponses, appels, devis, signatures.
Bilan après 4 semaines. La question : est-ce que ça amène au moins un appel avec quelqu'un de prêt à démarrer, par semaine, pour une heure de travail ?

## 10. Plus tard

- **Google Places**, pour avoir en automatique le téléphone, le site et le nombre d'avis Google de chaque commerce. Il faut une clé créée par Noé dans Google Cloud, que Claude ne manipule pas. La gratuité mensuelle et la gamme de prix du champ téléphone restent à vérifier sur la grille de Google.
- Lancer le script tout seul chaque lundi et envoyer le CSV.
- Automatiser le Journal de Monaco.
