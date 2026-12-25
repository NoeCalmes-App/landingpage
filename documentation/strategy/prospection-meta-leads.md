# Prospection leads Meta (formulaires Insta/Facebook) — séquence WhatsApp

> ### Mobile ou web : l'outbound qualifie, il ne tranche jamais
>
> Noé conçoit des applications mobiles **et** des applications web, et il arbitre
> le support selon le projet. Mais **ce n'est jamais le premier message qui
> tranche** : on écrit « une application », sans qualificatif. L'audit et l'appel
> décident ensuite.
>
> Deux interdits absolus : ne jamais écrire « site », « site web » ou « site
> vitrine » pour parler d'une application web, et ne jamais présenter le web
> comme l'option moins chère. Règle complète :
> `documentation/context/vocabulaire-mobile-web.md`.


> Source de vérité pour la relance des leads issus des formulaires Meta.
> Contexte : le lead a rempli un formulaire pré-rempli (nom, prénom, email, téléphone) et coché son stade (prêt / bientôt / réflexion / juste une idée) et son budget. **Depuis le formulaire du 11 octobre 2026, il a pu écrire son idée** (question facultative) : regarder la pastille 💡 de sa fiche Nowork avant d'écrire. Rouge = case laissée vide, il ne l'a pas donnée.
> Positionnement : `documentation/context/positionnement.md`. Tunnel : `documentation/strategy/tunnel.md`.
>
> **Version à copier-coller : Nowork, page `/scripts/setting`** (pastille « Script WhatsApp » sur la fiche d'un lead). Les textes y vivent et s'y modifient ; ce document garde le pourquoi des règles. Changer une règle ici, c'est changer les textes là-bas dans le même geste.
>
> **Depuis le 7 octobre 2026, ce document tient aussi le setting des leads qui écrivent en premier** (publicité « clic vers WhatsApp », bouton du site, fin d'audit) : section « Leads qui écrivent en premier ». Le process tient en une ligne : un message automatique qui pose la question de l'idée, une relance de Noé s'il se tait, une question sur le stade, l'appel. **Le prix et l'accord de confidentialité se traitent à l'appel, jamais dans le fil.**

## ⚠️ 25/12/2026 : l'offre a changé

La maquette n'est plus offerte, le prix public est « autour de 10 000 € », et le formulaire Meta reste à refaire avec Noé.
Tout ce qui dit « à partir de 5 000 € » ou « maquette offerte » plus bas est l'ancien discours, le « visuel offert » de
relance compris. Offres : `documentation/context/positionnement.md`. Tunnel : `documentation/strategy/tunnel.md`.

## 🔴 2026-09-08 : la touche 1 automatique NE PART PLUS

Tout ce qui suit décrit la séquence telle qu'elle est conçue. **Elle est à
l'arrêt en émission**, et deux murs différents la bloquent :

1. `appsecret_proof` depuis le 2026-09-02 : aucun appel à l'API Meta ne passe,
   donc aucun template n'est même tenté.
2. La configuration de paiement du compte WhatsApp, jamais reprouvée depuis le
   2026-08-07 : ce jour-là, quatre messages ont été acceptés par Meta puis
   refusés à la livraison. Lever le premier mur ne lève pas celui-ci.

Les deux dépendent de Dualhook, pas du code. **Ne pas relancer de campagne à
formulaire Meta tant que ce n'est pas levé** : chaque lead payé créerait une
fiche que personne ne contacterait.

Le chemin « landing page → bouton WhatsApp », lui, fonctionne : le prospect
écrit en premier, la réception n'utilise pas l'API bloquée.

Verdict à jour, interrogé chez Meta en vrai : `npm run verifier-pubs` dans
`nowork`. État complet : `nowork/documentation/context/en-cours.md`.

## Le formulaire Meta (référence exacte)

**« Formulaire novembre »** (publié le 01/11/2026, ID `2284600909062518`, **Niveau d'intention élevé**, onglet `Novembre` de la Sheet `Prospect`, relié à Nowork le soir même ; Noé bascule les pubs lui-même) reprend celui du 21 octobre, avec trois changements décidés le 01/11 après trois leads « troll » (première réponse partout, une lettre dans l'idée) :

- **Intention élevée** : un écran de vérification des coordonnées avant l'envoi. **Pas de code SMS** (Noé : trop de vrais leads perdus, il qualifie lui-même).
- **Question idée** : « Ton idée en une phrase ? (ex : une app de réservation pour mon salon) » (au lieu de « en quelques mots », qui autorisait une lettre). Obligatoire, nom de champ `idee` inchangé.
- **Diffusion flexible en Manuel, intro et écran de fin verrouillés** : Meta ne peut plus sauter l'intro (le prix) ni supprimer l'écran de fin.

Détail technique : `nowork/documentation/systems/lead-auto-import.md`, « Le formulaire de novembre 2026 ».

**« Formulaire officiel 21 octobre »** (créé le 21/10/2026, Volume élevé, onglet `Octobre21` de la Sheet `Prospect`, relié à Nowork le soir même ; les pubs se basculent une par une) reprend celui du 11 octobre, avec deux changements décidés le 21/10 :

- **Budget en quatre tranches** : `5 000 € – 10 000` / `10 000 € – 15 000` / `15 000 € – 20 000` / `Plus de 20 000 €`. Plus de « Moins de 5 000 € » : l'intro dit déjà « À partir de 5 000 € » et la tranche du bas n'est plus qu'une porte de sortie pour des gens qui n'iraient pas plus loin. Les tranches du milieu séparent le client à 10-15 k€ de celui à 15-20 k€, qui n'appellent pas le même devis. Nowork garde les anciens libellés pour les leads des formulaires précédents.
- **Coordonnées : « Prénom » et « Nom de famille »** au lieu du « nom complet », toujours pré-remplis par Meta (aucune saisie de plus pour la personne). Avant, Nowork prenait le premier mot du nom complet comme prénom, faux quand le profil écrit le nom d'abord (« Diallo Mamadou » donnait « Bonjour Diallo » dans le message WhatsApp). Le nom de famille sert au devis et à retrouver la personne.
- Une personne qui abandonne le formulaire en route n'est **pas un lead** : Meta ne compte et ne facture que le formulaire envoyé. Un budget placé en deuxième question filtre donc sans rien coûter.
- Mécanique côté Nowork : `nowork/documentation/systems/lead-auto-import.md`, section « Le formulaire du 21 octobre 2026 ».

Ce qui suit décrit le formulaire du 11 octobre, dont le reste (intro, Q1, Q3 idée, écran de fin) est inchangé.

**« Formulaire officiel 11 octobre »** (préparé le 11/10/2026, Volume élevé, onglet `Octobre` de la Sheet `Prospect`) :

- Intro : « Ton projet d'application » / « Je conçois ton application pour qu'elle génère des revenus. À partir de 5 000 €. Cahier des charges, maquette et devis offerts avant de payer. Ton idée reste entre nous. »
- Q1 « Où en es-tu avec ton projet d'application ? » : J'ai juste une idée / J'y réfléchis sérieusement / Je veux démarrer bientôt / Je suis prêt (budget / financement en place)
- Q2 « Quel budget as-tu prévu pour ton application ? » : Moins de 5 000 € / 5 000 € – 10 000 € / 10 000 € – 20 000 € / Plus de 20 000 €
- Q3, **facultative**, réponse courte : « Ton idée en quelques mots ? (ex : une app de réservation pour mon salon) ». Nom de champ `idee` (Paramètres > Noms des champs). Facultative parce qu'une case de texte obligatoire est l'endroit où l'on abandonne un formulaire ; ceux qui la remplissent sont les plus motivés. L'exemple montre qu'une demi-phrase suffit, avec le quoi et le pour qui.
- Coordonnées pré-remplies par Meta en un clic : nom complet (depuis le 21 octobre : prénom et nom de famille séparés), e-mail, téléphone.
- Écran de fin : « Je te contacte personnellement sous 24 h. » / « En attendant, regarde en 26 secondes comment je transforme une idée en application qui rapporte. » / bouton « Voir la vidéo » vers `noecalmes.fr/?utm_source=meta&utm_medium=formulaire` (le film du hero). La personne vient de laisser son numéro : la vidéo installe la confiance avant le premier message, et le bouton WhatsApp du site reste là pour les plus pressés.
- Diffusion flexible en « Manuel » : Meta ne peut ni sauter l'intro, ni masquer la question facultative, ni supprimer l'écran de fin.

Remplace « Formulaire Projet application aout » (onglet `Aout`), qui posait « Qui utilisera ton application ? » à la place de l'idée. Avant lui, en juillet : deux questions, écran de fin vers WhatsApp.

Les leads tombent en temps réel dans la Google Sheet Meta (connexion native).

## Mise à jour 2026-07-19 — touche 1 automatisée

La touche 1 ne dépend plus de l'import manuel (délai 24-48h) : elle part **automatiquement à T+10 min** après le formulaire, via Nowork (Sheet → Apps Script → Cloud Function → template WhatsApp Cloud API). Dédoublonnage automatique : lead déjà client ou qui a déjà écrit sur WhatsApp = pas d'envoi. Fenêtre d'envoi : lundi-samedi 9h-21h, dimanche 10h-20h (fermé jusqu'au 12/10/2026), sinon report au prochain créneau. Les touches 2-4 restent manuelles, pilotées par le CRM. Spec complète : `nowork/documentation/systems/lead-auto-import.md`.

## Principes

1. **Vitesse** : le message 1 part automatiquement à T+10 min après le lead, **à chaque lead**, y compris celui qui a écrit son idée (12/10/2026). Le taux de réponse chute massivement après 24h (étude Lead Response Management : contacté < 5 min = ~21x plus de chances de qualifier qu'à 30 min). Dix minutes et pas cinq : à cinq, le lead voit un robot (Noé, 12/10/2026) ; à dix, il pense encore à son projet. S'il écrit avant, l'envoi automatique est annulé et le template n'est pas facturé. Le dimanche est ouvert (10h-20h) : le formulaire promet « sous 24 h ».
2. **4 touches max sur 12 jours.** Au-delà, on brûle le lead.
3. **Un seul levier par message** (question OU preuve OU voix OU clôture). Jamais d'empilement.
4. **Une seule question par message**, la plus facile possible.
5. **Jamais « c'est toujours d'actualité ? »** ni aucune formulation qui invite le « non ».
6. **Pas de prix dans le fil.** Fourchette uniquement si le prospect la demande, le chiffre à l'appel. Expliqué de vive voix, le prix passe (« ok, je comprends ») ; écrit à froid dans WhatsApp, il fait fuir des gens qui auraient dit oui. On n'ancre donc pas le budget par écrit, même pour un lead dont on ne sait rien : la question « tu en es où ? » écarte les curieux, et un appel de 30 minutes pour rien coûte moins cher qu'un projet perdu.
7. **Le visuel offert n'est jamais promis dans les relances.** Il se débloque en conversation, quand on a assez d'infos, comme récompense (« ton projet tient la route »).
8. **Le visuel complet ne s'envoie jamais sur WhatsApp.** Teaser (1 capture) dans le chat, le reste se montre à l'appel. C'est l'aimant à rendez-vous.
9. Chaque message tient sur un écran de téléphone sans scroller. Pas d'emoji en message 1.
10. Heures d'envoi des touches 2-4 : 12h-13h30 ou 18h-20h en semaine. Pas le dimanche matin. (La touche 1 auto suit sa propre fenêtre : lun-sam 9h-21h, dimanche 10h-20h, la vitesse prime.)
11. **Pas de NDA proposé par écrit.** Cette cible n'aime pas les mots « contrat » et « confidentialité » avant d'avoir parlé à quelqu'un. L'accord se propose à la fin de l'appel, avec le devis et la maquette, comme le prévoit le script d'appel ; plus tôt **seulement si le prospect hésite lui-même** à dévoiler son idée. La question « c'est quoi, et pour qui ? » ne demande rien de secret : personne ne se fait voler une idée en disant « une app de coaching sportif pour particuliers ».
12. **Pas de présentation quand c'est lui qui écrit** : son téléphone affiche déjà « Noé Calmes ». Quand c'est nous qui écrivons en premier (formulaire), une présentation en trois mots, « ici Noé Calmes », jamais « c'est Noé », ni « Noé de noecalmes.fr », qui fait employé d'une boîte : le nom complet rassure, il peut le chercher (12/10/2026).
13. **Tu par écrit, puis son registre à lui** (12/10/2026). L'écran de fin du formulaire lui dit « Je te contacte personnellement sous 24 h » : le message qui suit tutoie, sinon la voix change entre la promesse et le message. Le sérieux vient du contenu (le nom, le site, une offre claire, une seule question), pas du pronom. Jamais « je me permets de te tutoyer » : le formulaire l'a déjà fait, la phrase attire l'attention dessus. S'il répond au vous, on passe au vous dès le message suivant et on propose « on peut se tutoyer ? » au début de l'appel ; s'il répond au tu, on le tutoie aussi à l'appel. Règle de fond : `documentation/context/positionnement.md`, « Tonalité ».

## La séquence

| Touche | Quand | Canal | Levier |
|---|---|---|---|
| 1 | J0, 10 minutes après le formulaire (automatique) | WhatsApp | Question (l'idée), ou l'appel s'il a écrit son idée |
| 2 | J+2 | WhatsApp | Preuve (lien projets) + même question, autre forme |
| 3 | J+5 | Appel, puis WhatsApp si pas de réponse | La voix |
| 4 | J+12 | WhatsApp | Clôture digne |

### Touche 1 — J0 (automatique, 10 minutes après le formulaire)

**Depuis le 12 octobre 2026, la touche 1 part toute seule à chaque lead, dix minutes après le formulaire, avec un des deux modèles Meta** (textes, règles et replis : `nowork/documentation/systems/lead-auto-import.md`, « Le message auto »). Si le lead écrit en premier, le message ne part pas : c'est une conversation classique, voir « Leads qui écrivent en premier ». Mise en service suivie dans `nowork/documentation/context/en-cours.md` (validation des deux modèles par Meta, déploiement des fonctions) ; d'ici là, le lead qui a écrit son idée reçoit le texte à la main plus bas (bouton « Premier message »).

**Pas d'idée, un ou deux mots, ou une non-réponse** (« jsp », « test ») : la question, qui est aussi le modèle Nowork **« Premier contact »** (page Templates), repris mot pour mot par la fenêtre « Premier message » de la carte CRM quand l'envoi automatique n'a pas eu lieu :

```
Bonjour {prénom}, ici Noé Calmes (noecalmes.fr).
Tu as rempli mon formulaire pour ton projet d'application.
C'est quoi ton idée, en deux phrases : c'est quoi, et pour qui ?
```

**Il a écrit son idée, en au moins trois mots** (formulaire du 11 octobre 2026, pastille 💡) : on ne la lui redemande jamais, on lui propose l'appel tout de suite. Message automatique :

```
Bonjour {prénom}, ici Noé Calmes (noecalmes.fr).
J'ai bien reçu ton idée d'application.
Je te propose un audit gratuit de ton idée, 30 minutes par téléphone : je te donne mes conseils, et à la fin, je te dis combien ça te coûterait.
Quand es-tu disponible pour cet appel ?
```

> **27/11/2026 : l'appel passe à 30 minutes partout.** Ce message est le modèle Meta `premier_contact_idee_30`, soumis et validé le 27/11/2026. Tant que la fonction d'envoi de Nowork n'est pas redéployée, c'est l'ancien `premier_contact_idee` qui part, le même texte avec « une quinzaine de minutes par téléphone ». Détail : `nowork/documentation/systems/lead-auto-import.md`, « Le message auto ».

« Bien reçu », jamais « j'ai lu » : un message automatique n'a rien lu. Un mot seul (« coaching ») reçoit la question, pas ce texte : « j'ai bien reçu ton idée » y sonnerait faux, et « en deux phrases » lui demande de préciser (Noé, 12/10/2026). L'appel se propose comme une personne le ferait, avec une offre claire : un audit gratuit de son idée, 30 minutes par téléphone, ses conseils (ce sont eux, l'audit), le coût à la fin. Pas « ce que j'en pense » : un inconnu n'achète pas un avis, il achète un audit. Pas de mots de pub (« décoller », « potentiel ») ni de liste de promesses : ça faisait « message IA » (Noé, 12/10/2026). « Combien ça te coûterait » annonce que le prix se donne à l'appel, ce qui coupe le « c'est combien ? » par écrit. « Quand es-tu disponible pour cet appel ? » : la question simple d'un professionnel ; « le matin ou l'après-midi ? » faisait script pour un lead en costard (Noé, 12/10/2026). Ce message ne part qu'à des leads motivés, qui ont écrit leur idée. S'il reste vague, Noé donne deux heures précises (« Parfait. Demain 10h ou jeudi 14h ? »). À la main, Noé garde toujours ses deux heures précises : là, il connaît son agenda.

Variante stade « prêt / financement en place » :

```
Bonjour {prénom}, ici Noé Calmes (noecalmes.fr).
Tu as indiqué être prêt à démarrer ton projet d'application.
C'est quoi ton idée, en deux phrases : c'est quoi, et pour qui ?
```

Variante lead sans formulaire (vieux lead, contact hors campagne) :

```
Bonjour {prénom}, ici Noé Calmes (noecalmes.fr).
Tu t'étais renseigné il y a quelque temps pour créer une application.
C'est quoi ton idée, en deux phrases : c'est quoi, et pour qui ?
```

**Il a écrit son idée, mais le message automatique n'est pas parti** (lead de plus de 48 h, modèle « idée reçue » pas encore validé par Meta…) : la carte CRM affiche « Premier message » avec ce texte (modèle Nowork « Premier contact — idée reçue »), son idée affichée au-dessus pour l'avoir sous les yeux. Ajuster les deux créneaux avant d'envoyer.

```
Bonjour {prénom}, ici Noé Calmes (noecalmes.fr).
J'ai lu ton idée, ça se tient.
Je te propose un audit gratuit de ton idée, 30 minutes par téléphone : je te donne mes conseils, et à la fin, je te dis combien ça te coûterait.
Plutôt demain 12h30 ou jeudi 18h ?
```

« J'ai lu ton idée » n'est vrai que si on l'a lue : c'est pour ça que ce texte-là part à la main, jamais en automatique (l'automatique dit « bien reçu »). Une idée qui ne tient pas (site vitrine, hors cible) se traite avec les cas de « Réponses aux situations courantes », pas avec ce texte.

Règle d'ancrage : toujours ouvrir sur le fait le plus précis et vrai qu'on a (idée écrite, formulaire rempli, stade coché, simple renseignement). Jamais « j'ai vu que tu étais intéressé » : effet surveillance.

Notes : le domaine entre parenthèses = vérification d'identité passive (il peut voir qui je suis sans répondre), pas un CTA. « En deux phrases : c'est quoi, et pour qui » borne la question : il sait exactement quoi répondre, et il ne livre rien de secret. Pas de « quand es-tu disponible ? » ici : c'est une question ouverte sur un engagement, posée à quelqu'un qui n'a pas encore de raison de donner son temps ; l'appel se propose après l'idée et le stade, avec deux créneaux.

### Touche 2 — J+2

```
{prénom}, je n'ai pas eu de retour de ta part.
Dis-moi en une phrase ce que tu veux créer, je te dis comment je le lancerais.
Mes projets : noecalmes.fr/projets
```

Pas de proposition d'appel tant que la personne n'a jamais répondu : la séquence monte seule en pression (message → message → voix à J+5). L'appel se propose par écrit uniquement à un lead qui a déjà répondu. **Exception : le lead qui a écrit son idée dans le formulaire** a déjà répondu à sa façon ; son premier message proposait l'appel, sa relance J+2 aussi :

```
{prénom}, je reviens vers toi pour l'audit gratuit de ton idée d'application : 30 minutes par téléphone suffisent.
Plutôt demain 12h30 ou jeudi 18h ?
```

Elle reprend l'offre du premier message (l'audit gratuit, 12/10/2026), mais avec deux heures précises : le message automatique lui demandait quand il était disponible, la relance lui rend la réponse plus facile.

Une relance assume d'être une relance : on référence le silence (factuel, sans reproche), on ne se représente pas (il sait qui écrit, c'est le même fil), pas de « Bonjour » répété, et jamais « c'est toujours d'actualité ? ». « Je te dis ce que j'en pense » = raison de répondre (avis d'expert contre une phrase).

### Touche 3 — J+5 : appel

Créneaux : 11h30-12h30 ou 17h-19h. S'il ne décroche pas, **message vocal sur sa
messagerie**, puis message WhatsApp dans la foulée.

**Le message vocal** (version du 07/10/2026, vit aussi dans Nowork, page Script
d'appel, bouton rouge « Messagerie ») :

```
Bonjour, Noé Calmes à l'appareil.

Vous avez laissé vos coordonnées sous une de mes publicités, pour un projet
d'application.

Je conçois des applications pensées pour générer des revenus. Rappelez-moi,
ou répondez-moi sur WhatsApp : je vous dis si votre idée peut fonctionner,
et vous rapporter.

Bonne journée.
```

Une quarantaine de mots, moins de 20 secondes, un seul souffle. Au
**vouvoiement** : la personne ne nous attend pas et ne nous connaît pas, c'est
l'appel à l'improviste. **Sans prénom** : la fiche d'un lead n'a pas toujours le
sien, et quand le champ porte un nom de famille, le vocal le disait à voix
haute. La version précédente (70 mots, 27 secondes, au tutoiement) a été
retirée le 07/10 ; Nowork remplace de lui-même toute copie enregistrée qui
porte encore « Tu as laissé tes coordonnées ».

Ce que la mesure dit de ce message (Gong, 300 millions d'appels) : les
prospects rappellent rarement après un vocal, mais le vocal **double la réponse
sur le WhatsApp qui suit** (2,7 % → 5,9 %). Donc on juge ce message aux
réponses WhatsApp dans les 48 h, pas aux rappels. Pas plus de trois vocaux par
lead au total, au-delà l'effet s'effondre.

Pourquoi « sous une de mes publicités » et pas « sur Instagram » : il a validé
un formulaire pré-rempli par Meta en trois secondes, il ne se souvient pas du
réseau. « Mes publicités » lui rend le souvenir et dit au passage que Noé est
une vraie activité, pas un démarcheur.

Le WhatsApp qui suit :

```
{prénom}, je viens d'essayer de t'appeler pour ton projet d'application.
Rappelle-moi quand tu as un moment, ou réponds ici, comme tu préfères.
```

### Touche 4 — J+12 : clôture

```
{prénom}, je clôture mon suivi sur ton projet d'application pour cette fois.
Si l'envie revient dans 1 mois ou dans 6, écris-moi ici.
Bonne continuation !
```

Règle transverse : « Bonjour » + « ici Noé Calmes » uniquement au message 1, et uniquement quand c'est nous qui écrivons en premier. Ensuite on est dans un fil de conversation, on parle normalement ({prénom} ou rien).

Puis stop. Classer le lead dans Nowork (cycle long), plus aucune relance.

## Leads qui écrivent en premier (publicité « clic vers WhatsApp », bouton du site, fin d'audit)

C'est l'entrée principale tant que l'API est coupée : le lead écrit, la réception ne dépend d'aucune API, et personne n'a de message à lui envoyer en premier. Il arrive avec un texte pré-rempli, le même partout (ne pas y mettre la source, la vidéo ou le support : le suivi Meta le sait, et le support se tranche à l'appel) :

```
Bonjour Noé, j'ai une idée d'application, on peut en parler ?
```

**Le message de bienvenue automatique** de l'application WhatsApp Business (Outils professionnels > Message de bienvenue > destinataires : tout le monde). Il part dans la seconde au premier message d'un nouveau contact, sans l'API : c'est lui qui pose la première question à notre place, et c'est ce qui tient la règle des 5 minutes même quand Noé développe.

```
Bonjour, bien reçu. Je te réponds dans la journée.
En attendant, dis-moi ton idée en deux phrases : c'est quoi, et pour qui ? Pas besoin d'entrer dans les détails.
```

**Le premier message de Noé**, seulement s'il n'a pas répondu au message automatique (sinon on passe directement à l'étape suivante). Pas de présentation, son téléphone affiche déjà le nom ; pas de lien, pas de prix :

```
Bonjour {prénom}. C'est quoi ton idée, en deux phrases : c'est quoi, et pour qui ?
```

Ensuite, le chemin est le même que pour un lead formulaire : la section suivante.

## Dès qu'il répond : le chemin vers l'appel

Objectif unique : l'appel de 30 minutes. Le funnel :

il donne son idée → une question sur le stade → l'appel, deux créneaux → appel 1 au téléphone, 30 minutes (l'audit gratuit, la fourchette) → appel 2 en visio, 30 minutes (maquette, cahier des charges et devis présentés, puis sa décision). Décision du 13/10/2026 : `nowork/documentation/guides/appels-prospects.md`.

Deux questions avant l'appel, pas plus : c'est ce que la page `/rendez-vous` promet (« on voit en 2 messages si ton projet tient la route »), et c'est ce qui filtre les curieux sans parler d'argent. Pour un lead formulaire ou audit, dont on connaît déjà le stade, une seule question suffit : l'idée, puis l'appel.

Le visuel offert n'est PAS une étape obligatoire : c'est le joker pour ceux qui hésitent à prendre l'appel. (Depuis le 13/10/2026, la première maquette se prépare après l'appel 1, pour tout projet qui tient, et se présente à l'appel 2.)

**1. Il donne son idée** → valider, puis le stade (trois choix, il répond en deux mots) :

```
Ok, ça se tient, je vois comment lancer un projet comme ça.
Tu en es où : juste l'idée, tu y réfléchis sérieusement, ou tu veux démarrer bientôt ?
```

**1 bis. Il a répondu** → l'appel, avec la même offre claire : un audit gratuit, 30 minutes, ses conseils, le coût à la fin. « Combien ça te coûterait » annonce que le prix se donne à l'appel, ce qui coupe le « c'est combien ? » par écrit. (Jusqu'au 12/10/2026 : « on parle budget et délai de vive voix », qui ne promettait rien ; Noé l'a écarté.)

```
Parfait. Je te propose un audit gratuit de ton idée, 30 minutes par téléphone : je te donne mes conseils, et à la fin, je te dis combien ça te coûterait.
Plutôt demain 12h30 ou jeudi 18h ?
```

« Juste l'idée » sans audience ni activité derrière → l'audit plutôt que l'appel (voir « Stade juste une idée qui patine »). « Juste l'idée » mais un coach, un commerçant, un formateur avec des clients → l'appel quand même : l'audience vaut plus que le stade.

**2. Caler le rendez-vous** (Calendly retiré du funnel, voir `tunnel.md` : tout se cale à la main dans le chat) :

- Toujours deux créneaux fermés, jamais « quand es-tu dispo ? »
- Créneaux sous 48h : un lead chaud se refroidit vite
- Confirmation immédiate : « Parfait, je t'appelle jeudi à 18h sur ce numéro. »
- Rappel le matin même pour tuer le no-show : « On se parle à 18h comme prévu, à tout à l'heure. »

**3. S'il hésite à prendre l'appel** → sortir le joker visuel :

```
Je te propose mieux : je te prépare un premier visuel de ton application, offert, et je te le montre pendant l'appel. Comme ça tu ne viens pas pour discuter, tu viens voir ton application. Demain 12h30 ou jeudi 18h ?
```

Réciprocité + curiosité (il vient voir SON application), et le visuel se montre à l'appel, il ne s'envoie jamais avant.

## Réponses aux situations courantes

**Il hésite à prendre l'appel :**

```
Aucun engagement derrière, c'est 30 minutes : tu vois ton application en visuel, tu sais combien elle coûterait et en combien de temps elle sort. Au pire tu repars avec des idées plus claires.
```

**Il demande le prix avant l'appel** (le seul cas où un chiffre s'écrit, et jamais seul : le prix et la question qui relance) :

```
Ordre d'idée : autour de 10 000 €, selon ce que l'application doit faire.
Le chiffre précis, je te le donne à l'appel, une fois ton idée cadrée. C'est quoi, et pour qui ?
```

**Il veut une visio ou se voir :**

```
On commence par 30 minutes au téléphone, c'est le plus efficace pour cadrer. Ensuite je te prépare un visuel de ton application et on le regarde ensemble en visio.
Plutôt demain 12h30 ou jeudi 18h ?
```

**Il ne décroche pas à l'heure de l'appel** (le jour même, un seul message, un seul report ; au deuxième, la séquence silence reprend à J+5) :

```
J'ai essayé de t'appeler à 18h comme prévu. On décale à demain 12h30 ou jeudi 18h ?
```

**« C'est trop cher » :**

```
Je comprends. Une agence facture plutôt autour de 30 000 € pour le même travail, et moi c'est un prix fixe, zéro surprise.
Et on peut ajuster la première version à ton budget. Tu avais prévu quelle enveloppe ?
```

**« Je ne veux pas trop dévoiler mon idée »** (le seul moment où l'accord de confidentialité s'écrit : en réponse à une peur exprimée, jamais avant) :

```
Normal, et c'est bon signe. Pas besoin des détails : juste le domaine et pour qui.
Et si on avance ensemble, je te signe un accord de confidentialité avant que tu me montres quoi que ce soit.
```

**Financement pas encore prêt** (cycle long, ne pas jeter, voir Offre C dans `strategie-commerciale.md`) :

```
Ça tombe bien, ça se prépare. Je peux te monter un dossier clair (visuel, périmètre, budget, étapes) pour convaincre ta banque ou ton associé. On cale 30 minutes pour en parler ?
```

**« Je vais réfléchir »** → donner une date, relancer à J+14 :

```
Bien sûr, prends ton temps. Je te refais signe dans 2 semaines, et si une question te vient d'ici là, écris-moi ici, je réponds 6j/7.
```

**Silence après le teaser (J+3 après envoi) :**

```
Tu as vu l'aperçu ? Réponds-moi juste en un mot : c'est ce que tu avais en tête, ou pas du tout ?
```

**Stade « juste une idée » qui patine** → l'audit automatisé plutôt que du temps offert :

```
J'ai un outil qui va t'aider : un audit gratuit de 2 minutes qui te donne le potentiel de ton idée, le budget à prévoir et le délai. Je t'envoie le lien ?
```

**Budget fantaisiste (300 €, « un dev pas cher »)** → sortie polie :

```
Je préfère être direct : à ce budget, personne ne peut te faire du travail sérieux. Teste ton idée en no-code, et le jour où tu passes à l'étape supérieure, écris-moi.
```

## Répartition de la preuve (jamais tout d'un coup)

- Message 1 : noecalmes.fr (identité)
- Touche 2 : noecalmes.fr/projets (réalisations)
- Conversation : « +20 applications publiées » si besoin de crédibilité
- « Joignable 6j/7 » : une fois, dans « je vais réfléchir »
- Angle revenus complet : à l'appel, pas avant

## Suivi

Chaque lead entre dans Nowork avec son stade et sa dernière touche. Après la clôture J+12 : cycle long, relance éventuelle par campagne (voir `positionnement.md`, anciens prospects).
