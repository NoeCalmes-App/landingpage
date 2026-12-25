# Stratégie commerciale — Noé Calmes

> ⚠️ **En partie dépassé (25/12/2026).** Les deux offres (« Première version », « Application Complète »), « à partir de
> 5 000 € », « 45 jours » et le script de la section 4 ne valent plus. Offres et prix : `documentation/context/positionnement.md`.
> Restent utiles : le glossaire, les réponses aux objections (sans les anciens prix) et les règles de l'appel.

Document de référence interne. Sert de guide pour structurer la landing, le chatbot, le devis et les premiers appels.

**Principe directeur** : un plombier ou un kiné qui veut une app doit comprendre tout ce qu'on dit en moins de 30 secondes. **Pas de jargon**, pas de mots techniques. Si on doit l'expliquer, c'est que le mot est mal choisi.

---

## 1. Tes deux offres — vulgarisées

### Offre A — « Première version » (ex-MVP)

**Nom commercial** : *« Application Lancement »* ou *« Première Version »*
**Slogan court** : *« Une première version pensée pour générer des revenus, en ligne rapidement. »*

> **Les deux offres sont deux niveaux de PÉRIMÈTRE, pas deux supports.** Chacune se décline en application mobile, en application web, ou en séquence des deux. Le support se tranche au début de l'appel, avant le chiffrage, et il ne change pas le prix. Détail : `documentation/context/vocabulaire-mobile-web.md`.

Le « 45 jours » se dit uniquement quand on parle d'un MVP au périmètre clair. Ce n'est pas l'argument de vente principal : l'argument, c'est l'app pensée pour rapporter, à un prix loin des agences.

> **Mise à jour du 11/10/2026 (décision de Noé)** : le site dit désormais « 45 jours en moyenne pour une application », du cadrage à la mise en ligne, jamais « première version » (accueil, FAQ, méthode, blog). Le script d'appel est aligné depuis sa v4 du 13/10/2026 (`script-appel.md`) : « c'est en ligne en quarante-cinq jours, en moyenne », et « première version » n'y sert plus à parler du délai.

#### Pour qui

- Un fondateur seul ou une petite équipe
- Une idée qu'il faut **valider auprès de vrais utilisateurs**
- Un budget serré au départ
- Quelqu'un qui veut **avancer vite** plutôt que tout avoir parfait

#### Promesse

> En 45 jours, vous avez **votre application mobile publiée sur l'App Store et Google Play**, avec les fonctionnalités les plus importantes — pas toutes, juste celles qui comptent pour vos premiers utilisateurs.

#### Ce qui est inclus

- L'application fonctionne sur **iPhone et Android** (une seule app, deux systèmes — c'est la magie de Flutter, mais ne le dis pas comme ça)
- Un **design propre et professionnel**, mais pas de maquette Figma préalable — je dessine pendant le développement pour gagner du temps
- **3 à 6 fonctionnalités principales** (à valider ensemble au début)
- **Publication sur les stores** Apple et Google
- **Suivi 30 jours après la mise en ligne** pour corriger les bugs

#### Délai

**45 jours** à partir du démarrage (acompte reçu + brief validé).

#### Prix

**À partir de 5 000 € HT.**

Note de cadrage prix : ne pas laisser entendre que toute application coûte 5 000 €. C'est un point d'entrée pour une première version simple. La plupart des projets sérieux se situent plutôt autour de **6 000 € à 12 000 €**, selon le périmètre, le design, les intégrations et le niveau de finition.

---

### Offre B — « Application Complète » (ex-Application prête à scaler)

**Nom commercial** : *« Application Complète »* ou *« Application sur-mesure »*
**Slogan court** : *« Votre application aboutie, pensée pour durer. »*

#### Pour qui

- Une entreprise déjà installée ou un projet **validé** (utilisateurs déjà là, idée éprouvée)
- Un projet où **l'expérience utilisateur** est centrale (paiement, abonnement, communauté, contenu)
- Un budget plus large
- Quelqu'un qui veut **du sur-mesure**, pas du minimum

#### Promesse

> Une application complète, conçue dans le moindre détail pour vos utilisateurs. Avec **maquettes visuelles** validées avant de coder, **toutes les fonctionnalités** prévues, et une architecture pensée pour **accueillir beaucoup d'utilisateurs** sans planter.

#### Ce qui est inclus

- Une **maquette visuelle** (Figma) de toutes les pages, validée avec vous avant le développement
- **Design sur-mesure** complet, charte graphique cohérente
- **Toutes les fonctionnalités** prévues (sans limite de scope au départ)
- Architecture solide pour gérer la croissance
- Application mobile (iPhone + Android) **et/ou** application web selon le projet
- **Publication sur les stores** (et mise en ligne web si applicable)
- **Suivi 30 jours après la mise en ligne**

#### Délai

**2 à 4 mois** selon la complexité.

#### Prix

**À partir de 8 000 € HT** (à valider selon le scope).

---

### Offre C — « Cadrage financement » (interne / à proposer au bon moment)

**Nom commercial possible** : *« Dossier de cadrage »* ou *« Cadrage financement »*

#### Pour qui

- Prospect sérieux, mais pas encore finançable immédiatement
- Projet clair ou presque clair, financement en cours
- Personne qui doit convaincre un associé, une banque, un investisseur ou une équipe

#### Promesse

> Transformer une idée d'application en dossier clair : périmètre, maquette visuelle, budget estimatif et étapes de lancement.

#### Ce qui est inclus

- Reformulation claire du projet
- Périmètre de première version
- Maquette visuelle des écrans clés
- Estimation budgétaire et délai indicatif
- Document présentable à des associés, financeurs ou décideurs

#### Prix

**490 € à 1 500 € HT**, déductible du développement si le projet démarre ensuite.

#### Quand la proposer

Uniquement quand le prospect répond ou dit en appel : financement en cours, besoin de convaincre quelqu'un, projet sérieux mais acompte pas disponible immédiatement.

Ne pas la pousser aux leads prêts à démarrer : dans ce cas, aller directement vers le devis développement.

---

## 2. Comment choisir entre les deux offres

Pose **deux questions** au prospect :

1. **« Êtes-vous sûr que votre idée plaira aux utilisateurs ? »**
   - *Oui, j'ai déjà des clients/utilisateurs qui me l'ont demandé* → **Offre B (Complète)**
   - *Je pense, mais je ne suis pas sûr à 100 %* → **Offre A (Lancement)**

2. **« Vous voulez aller vite ou vous voulez du parfait ? »**
   - *Aller vite, je veux tester* → **Offre A**
   - *Du parfait, le rendu compte beaucoup* → **Offre B**

Si tu hésites, **propose toujours l'Offre A en premier**. C'est moins engageant pour le client, et tu pourras lui proposer une V2 (« Application Complète ») plus tard quand le marché aura validé son idée. C'est aussi plus aligné avec ton positionnement (app pensée pour rapporter, à partir de 5 000 €).

---

## 3. Glossaire — comment expliquer chaque concept à un non-technique

### MVP
**Ne pas dire** : « Je vous propose un MVP »
**Dire** : *« On commence par une première version simple, juste avec les fonctionnalités les plus importantes, pour tester si ça plaît avant d'aller plus loin. »*

### Maquette Figma
**Ne pas dire** : « Je vous fais une maquette Figma »
**Dire** : *« Avant de construire l'application, on dessine toutes les pages comme un plan d'architecte. Vous voyez exactement ce que ça va donner avant qu'on commence à coder. »*

### Scaler / scalabilité
**Ne pas dire** : « L'app est conçue pour scaler »
**Dire** : *« L'application est conçue pour fonctionner aussi bien avec 100 utilisateurs qu'avec 100 000. Pas de plantage quand ça décolle. »*

### Stores (App Store + Google Play)
**Ne pas dire** : « Soumission sur les stores »
**Dire** : *« On publie l'application sur les magasins Apple et Google, là où les gens téléchargent les applications. »*

### TestFlight (mode bêta iOS)
**Ne pas dire** : « Vous testerez la bêta via TestFlight »
**Dire** : *« Avant de publier, je vous envoie un lien pour installer l'application sur votre téléphone et la tester. »*

### Charte graphique
**Ne pas dire** : « Avez-vous une charte graphique ? »
**Dire** : *« Avez-vous déjà des couleurs, un logo, une identité visuelle pour votre projet ? »*

### Backend
**Ne pas dire** : « Le backend est en Firebase »
**Dire** : *« Je m'occupe aussi de la partie invisible : où sont stockés les données, les comptes utilisateurs, les notifications. »*

### Flutter / React
**Ne pas dire** : « Je code en Flutter »
**Dire** : *« J'utilise une technologie qui me permet de créer une seule application pour iPhone et Android, donc deux fois plus rapide qu'avec les méthodes classiques. »*

### Acompte
**Ne pas dire** : « Acompte de 30 % au démarrage »
**Dire** : *« On commence par un premier versement de 30 % pour que je puisse réserver mon temps et lancer le projet. »*

### Refonte
**Ne pas dire** : « Je peux faire une refonte de votre application existante »
**Dire** : *« Vous avez déjà une application qui existe mais qui ne vous convient pas ? Je peux la refaire pour qu'elle marche mieux. »*

---

## 4. Script de premier appel — Version 2.0 (15 min)

### Phase 1 — Accueil (1 min)

> *Bonjour, merci d'avoir pris ce rendez-vous. L'objectif de notre échange est simple : comprendre votre projet, voir si je peux vous aider, et si oui vous proposer une solution claire. On va se laisser 15 minutes — c'est largement suffisant pour la première fois.*
>
> *Je vous propose qu'on procède en trois temps : d'abord vous me racontez votre projet, ensuite je vous explique comment je travaille, puis on voit ensemble la suite. Ça vous va ?*

### Phase 2 — Comprendre le projet (5-7 min)

Pose 4-5 questions et **écoute beaucoup plus que tu ne parles**. Tes objectifs : qualifier (a) la maturité du projet, (b) le budget réel, (c) si la personne est sérieuse.

**Questions clés :**

1. **L'idée** : *Racontez-moi votre projet en quelques phrases. À quoi sert votre application ? Qui va l'utiliser ?*

2. **Le problème résolu** : *Quel problème concret votre application va résoudre dans la vie des gens ?*

3. **Le public** : *Vos premiers utilisateurs, vous les imaginez comment ? Des particuliers, des entreprises, votre clientèle actuelle ?*

4. **Les fonctionnalités principales** : *Si on devait garder seulement 3 fonctionnalités sur lesquelles l'application repose, ce serait lesquelles ?*

5. **L'avancement** : *Avez-vous déjà des dessins, un logo, des couleurs ? Ou on part de zéro ensemble ?*

6. **Le timing** : *À quel moment vous aimeriez que l'application soit prête ?*

7. **Le budget** (toujours en dernier) : *Et côté budget, avez-vous une idée de ce que vous êtes prêt à investir pour ce projet ?*

> **Note importante** : à la question budget, écoute la réponse sans réagir.
>
> - **« Je ne sais pas du tout »** → potentiel, à éduquer
> - **« 300 € »** → pas sérieux, gentiment redirige vers une formation ou un no-code
> - **« Moins de 5 000 € »** → budget insuffisant pour le développement, cycle long ou financement à structurer
> - **« 5 000 – 7 500 € »** → bon client pour une Première Version ciblée
> - **« 7 500 – 10 000 € »** → très bon client pour l'Offre A, peut-être Offre B
> - **« 10 000 € et plus »** → excellent client pour l'Offre B

### Phase 3 — Ton pitch (2 min max)

Une fois que tu as compris le projet, présente-toi **simplement** :

> *De mon côté, j'accompagne des gens comme vous qui veulent créer une application mobile, sans passer par une agence à 20 000 €. Je m'occupe de tout : du dessin de l'application au développement sur iPhone et Android, jusqu'à la publication sur l'App Store et Google Play.*
>
> *Ma différence : je ne livre pas juste du code, je conçois l'application pour qu'elle puisse générer des revenus — abonnement, parcours d'achat, modèle économique pensés dès le départ. Et je suis seul, joignable directement par WhatsApp 6 jours sur 7, à prix fixe — vous savez exactement ce que vous payez avant de commencer.*
>
> *Selon les projets, je propose deux formules. La première c'est la « Première Version », à partir de 5 000 €, idéale pour tester votre idée rapidement avec une application simple mais professionnelle. La deuxième c'est l'« Application Complète » (2 à 4 mois), avec maquettes validées avant et toutes les fonctionnalités, pour les projets plus aboutis.*

### Phase 4 — Reformuler et orienter (2 min)

À ce stade, tu sais à peu près quelle offre proposer. Reformule ce que tu as compris :

> *Si je vous comprends bien, [reformule en 2 phrases]. Ce que je vous proposerais, c'est de partir sur [Offre A / Offre B] parce que [raison].*

Donne tout de suite **une fourchette de prix réaliste** :

> *À première vue, votre projet ressemble à un budget de l'ordre de [X € à Y €]. Je vous prépare un devis détaillé après ce call avec le découpage exact.*

> **Astuce** : ne donne JAMAIS de prix exact à l'oral. Toujours une fourchette + un devis écrit. Tu évites les malentendus et tu gardes la main.

### Phase 5 — Expliquer la suite (2 min)

> *Pour la suite, voici comment ça se passe :*
>
> 1. *Je vous prépare un devis écrit dans les 24 à 48h*
> 2. *Vous le validez (ou on l'ajuste ensemble)*
> 3. *Vous versez un premier acompte de 30 %*
> 4. *Je commence le projet immédiatement*
>
> *Pour les paiements, c'est toujours en 3 fois : 30 % au démarrage, 40 % quand la version est prête à tester sur votre téléphone, 30 % juste avant la publication sur les stores. Vous savez exactement quand vous payez quoi.*

### Phase 6 — Clôture (1 min)

> *Avez-vous des questions à ce stade ?*

Réponds aux questions, puis :

> *Parfait. Je vous envoie le devis dans 24-48h. Si vous avez des questions entre-temps, vous m'écrivez directement sur WhatsApp ou par mail. À très vite !*

---

## 5. Comment répondre aux objections / situations courantes

### « Combien ça coûte ? » (avant que tu aies compris le projet)

> *Ça dépend complètement des fonctionnalités et de la complexité. Pour vous donner un ordre d'idée : une première version commence à 5 000 €, et une application complète tourne plutôt autour de 8 000 à 12 000 €. Mais le mieux, c'est qu'on regarde ensemble votre projet pour que je vous donne un prix précis.*

### « C'est trop cher » (à 5 000 €)

> *Je comprends que ça représente un budget. Pour comparaison, une agence classique facture entre 20 000 et 30 000 € pour le même travail. Mon tarif fixe couvre la conception, le développement complet iPhone et Android, et la publication. Et le tout en 45 jours, pas 6 mois. Si le budget est vraiment serré, on peut peut-être réduire le périmètre de fonctionnalités pour adapter — mais en dessous d'un certain seuil, je ne peux plus garantir la qualité.*

### « Combien de temps ? »

> *Pour une première version, comptez 45 jours fermes à partir du moment où on démarre. Pour une application complète avec maquettes, plutôt 2 à 4 mois selon le périmètre.*

### « Je veux comparer avec d'autres devis »

> *Tout à fait normal, c'est même recommandé. Faites le tour. Quand vous comparez, regardez bien trois choses : (1) qui sera votre interlocuteur (un freelance que vous joignez directement ou un commercial qui disparaît après signature ?), (2) est-ce un tarif fixe ou un compteur qui tourne, (3) que se passe-t-il si l'agence fait faillite ou ne livre pas. Sur ces trois points, je suis transparent, et c'est ce qui me différencie.*

### « Vous travaillez seul ? Ce n'est pas risqué ? »

> *C'est une vraie question. Oui, je travaille seul, et c'est volontaire — vous avez un interlocuteur unique, qui connaît votre projet du début à la fin. Pour le risque, mes conditions générales prévoient un mécanisme de continuité : si je ne peux pas finir le projet (maladie, accident), je suis tenu de vous transmettre tout le travail réalisé pour que vous puissiez le confier à quelqu'un d'autre, et de rembourser au prorata ce qui n'a pas été livré. Vous n'êtes jamais coincé.*

### « Et après la mise en ligne ? »

> *Je reste disponible 30 jours après la publication pour corriger les bugs gratuitement. Ensuite, toute évolution ou nouvelle fonctionnalité fait l'objet d'un nouveau devis — pas d'abonnement de maintenance. Et vous êtes propriétaire du code à 100 % : vous pouvez aussi le confier à quelqu'un d'autre.*

### « Vous faites du web aussi ? »

> *Oui, et c'est même souvent ce que je recommande. Je conçois des applications mobiles et des applications web, et je tranche le support avec vous avant le devis. Une plateforme que vos équipes ou vos clients professionnels utilisent pour travailler, c'est du web : personne ne cherche son outil de travail sur l'App Store. Une application grand public, c'est du mobile. Et quand les deux sont utiles, on commence par celui qui rapporte le plus vite.*

**Deux pièges à ne jamais commettre sur cette réponse :**

1. **Ne dites jamais « site internet » ni « site web ».** Ces mots valent 1 500 € dans la tête du client. Une application web, c'est un outil avec des comptes, des profils et un espace d'administration, et ça se vend 5 000 à 12 000 € comme une application mobile. Les sites vitrines, vous n'en faites pas, et c'est ce « non » qui protège vos prix.
2. **Ne dites jamais « le même budget global » pour deux supports.** Deux supports, c'est plus de périmètre, donc plus cher : 9 000 à 12 000 €. Ce qui fait le prix, c'est le périmètre, jamais le support.

### « Une application web, c'est moins cher, non ? »

> *Non, et c'est une confusion fréquente. Ce qui fait le prix, c'est le périmètre : le nombre d'écrans, les profils qui se connectent, les paiements, l'espace d'administration. Une plateforme professionnelle dense coûte la même chose qu'une application mobile dense. Ce que le web vous fait gagner, c'est ailleurs : deux à trois semaines de moins parce qu'il n'y a ni compte développeur à ouvrir ni validation d'Apple à attendre, et aucune commission de store, donc il vous reste environ 78 % de ce que vous encaissez au lieu d'environ 70 %.*

### « Je n'ai pas de logo ni de design »

> *Pas de souci, c'est très courant. Pour une « Première Version », je peux travailler avec un design simple et professionnel que je crée pendant le développement. Pour une « Application Complète », on prévoit ensemble la création des maquettes et de la charte graphique en début de projet — c'est inclus.*

### « C'est quoi un MVP ? »

> *MVP, c'est juste un mot anglais pour dire « première version simple ». L'idée c'est de ne pas tout construire d'un coup. On garde juste l'essentiel pour que les premiers utilisateurs puissent l'utiliser, vous voyez si ça marche, et si oui on ajoute le reste après.*

### « Pourquoi pas une agence ? »

> *Trois raisons concrètes : (1) Une agence facture 20 000 à 30 000 €, je facture à partir de 5 000 €. (2) Avec une agence, vous parlez à un commercial qui transmet ensuite à un développeur ; avec moi, vous parlez directement au développeur, donc zéro perte d'information. (3) Une agence vous livre le code et disparaît ; moi je reste disponible 30 jours pour les bugs et je m'engage à vous accompagner si vous voulez continuer ensemble.*

---

## 6. Où matérialiser quoi — le cadre à 3 niveaux

**Principe fondateur** : tes deux offres existent, mais le client ne les voit **jamais simultanément**. Un client qui doit choisir entre deux offres décide rarement. Un client à qui on propose UNE offre claire signe.

### Niveau 1 — La landing page : focus exclusif sur l'Offre A

Ta landing publique (`noecalmes.fr`) reste **strictement orientée sur la « Première Version »** :

- **Hero** : « votre application qui génère des revenus » → c'est l'angle de marque. Le « 45 jours » n'apparaît que dans la FAQ (délai d'une première version)
- **Sections existantes** (Différence, Process, Avis, Audit, FAQ) : inchangées
- **Pas de section « Mes deux formules » en évidence** — ça diluerait ton message et créerait de la paralysie de décision chez le visiteur non-technique
- **Seule mention de l'Offre B autorisée** : une question discrète dans la FAQ :

> **Q. Vous proposez plusieurs formules ?**
>
> R. *Oui. La formule mise en avant est ma « Première Version » : 45 jours, à partir de 5 000 €, pour lancer votre application rapidement. Pour les projets plus aboutis ou qui demandent plus de fonctionnalités, je propose aussi une « Application Complète » sur mesure. On regarde ensemble laquelle correspond à votre projet lors de notre premier appel.*

Cette mention discrète a deux vertus :
- Tu n'es pas accusé de cacher ton offre haut de gamme (transparence préservée)
- Tu rediriges vers l'appel pour décider ensemble (pas de comparaison amont)

### Niveau 2 — L'appel : c'est LÀ que tu présentes et orientes

C'est ton terrain unique. Tu écoutes, tu jauges, tu décides quelle offre proposer en fin d'appel. **Le client n'a pas à choisir** entre deux offres : tu fais le choix pour lui en fonction de ce que tu as compris de son besoin, de son budget, de la maturité de son projet.

Voir la section 7 (l'ancien script d'appel détaillé est dans `documentation/archive/sales/script-appel-client.md`, jamais utilisé en pratique).

### Niveau 3 — Le devis : UNE seule offre, jamais deux

Le devis envoyé au client après l'appel contient **uniquement l'offre que tu as choisie pour lui**. Pas de comparaison, pas de choix à faire. Le client a juste deux options : signer ou refuser.

**Si tu envoies un devis avec 2 offres** :
- Le client se sent face à un choix dur (« laquelle ? »)
- Il procrastine, retourne réfléchir, perd le momentum
- Conversion divisée par 2 à 3

**Si tu envoies UN seul devis** :
- Le client n'a qu'une décision binaire à prendre (oui/non)
- Le travail de qualification est déjà fait pendant l'appel
- Le devis est l'aboutissement naturel de l'échange

**Exception unique** : si vraiment en fin d'appel le client hésite, dis-lui : *« Je vais vous préparer un devis pour la Première Version. Si après l'avoir vu vous sentez qu'il vous faut plus, on bascule sur l'Application Complète, mais commençons simple. »* — et tu envoies UN devis (Offre A).

### Récapitulatif visuel

| Étape | Client voit | Décision client |
|---|---|---|
| **Landing page** | Une seule offre (MVP) + mention FAQ discrète de l'Offre B | Prendre RDV ou non |
| **Premier appel (15 min)** | Les 2 offres présentées brièvement, puis 1 seule recommandée par toi | Donner son accord pour recevoir le devis |
| **Devis envoyé** | 1 seule offre, celle que tu as recommandée | Signer ou non |
| **Suite éventuelle** | Si MVP signé et marché validé, tu peux proposer une « V2 Complète » 3-6 mois plus tard | Nouvelle signature |

### Adaptations techniques minimales

**Sur la landing page** :
- Ajouter une seule entrée dans la FAQ (la question « Vous proposez plusieurs formules ? » avec la réponse ci-dessus)
- Aucune autre modification

**Sur Nowork** :
- Aucune modification structurelle — tu continues à créer un seul devis par client
- Dans le `subject` du devis, tu peux préciser informellement : « Première Version — [Nom du projet] » ou « Application Complète — [Nom du projet] » pour t'y retrouver dans ton historique
- Dans la slide « Mission » du PDF, adapter le ton selon le type :
  - Offre A : « Lancer rapidement une première version pour tester votre idée »
  - Offre B : « Construire une application complète et durable »

**Dans le chatbot (`functions/chatbot/lib/systemPrompt.js`)** :
- Mentionner par défaut l'Offre A (5 000 € / 45 jours) — c'est cohérent avec la landing
- Évoquer l'Offre B seulement si le visiteur parle de projets larges (paiement, abonnement, communauté, beaucoup de fonctionnalités)
- Toujours rediriger vers la conversation pour décider : *« Le mieux est qu'on en parle avec Noé directement, vous pouvez lui écrire sur WhatsApp »* (Calendly retiré : le contact passe par WhatsApp, voir `tunnel.md`)

---

## 7. Les 5 questions qui te disent si le client va payer

À garder en tête à chaque appel. Si **moins de 3 réponses positives → projet à risque**.

| # | Question | Bonne réponse |
|---|---|---|
| 1 | A-t-il déjà parlé de son idée à des utilisateurs potentiels ? | Oui, plusieurs personnes lui ont dit que ce serait utile |
| 2 | A-t-il un budget chiffré (même approximatif) ? | Oui, autour de X € |
| 3 | A-t-il un délai concret en tête (lancement, événement, etc.) ? | Oui, avant tel mois |
| 4 | Peut-il prendre la décision seul, ou doit-il consulter un associé/conjoint ? | Décision seule |
| 5 | A-t-il déjà investi quelque chose dans son projet (logo, étude, no-code) ? | Oui, il a déjà engagé X € |

Si la personne a 4-5 réponses positives → **fonce, c'est un client sérieux**.
Si elle en a 0-2 → **prends ton temps**, envoie un devis mais ne mise pas dessus immédiatement.

---

## 8. Ce qu'il NE faut JAMAIS faire à un premier appel

1. **Donner un prix exact à l'oral** — toujours une fourchette + devis écrit
2. **Parler de Flutter, Firebase, TestFlight, architecture** — laisse ça pour la phase technique
3. **Promettre une date sans avoir vu le scope** — toujours « 45 jours à partir du démarrage »
4. **Critiquer un autre prestataire** — reste pro
5. **Dire oui à tout** — si le projet n'est pas pour toi, le dire (« Sur ce type de projet, je ne suis pas le bon expert, mais je peux vous mettre en relation avec quelqu'un »)
6. **Faire trop long** — 15 minutes max, sinon le client se sent agressé
7. **Vendre tout de suite** — l'objectif du call c'est qualifier + envoyer un devis, pas signer

---

## 9. Ton objectif réel à chaque appel

> **Qualifier le projet et envoyer un devis écrit dans les 24-48h.**

C'est tout. Pas vendre, pas convaincre. Le devis écrit fera le travail. Tu vends par l'écrit (devis + slide « Solution proposée » + slide « Maquettes » + CGV), pas par l'oral.

---

## 10. Petit conseil final

**Ton premier client signera après une conversation simple, pas après un script parfait.** Sois naturel, écoute beaucoup plus que tu ne parles, garde toujours cette phrase en tête :

> *« Je vais analyser votre besoin et vous envoyer un devis détaillé dans 24-48h. »*

C'est ta phrase magique. Elle ferme le call proprement, te donne le temps de réfléchir, et donne au client un livrable concret à attendre.

---

*Document créé le 18 mai 2026. Révisé le 12 juin 2026 : aligné positionnement v2 (angle revenus en pitch, 45 jours réservé au MVP, Application Complète 2 à 4 mois, plus de contrat de maintenance, métaphores retirées). À mettre à jour après chaque retour client significatif.*
