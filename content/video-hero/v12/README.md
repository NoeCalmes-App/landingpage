> **03/12/2026, 11 h 15 : le montage 12 est en ligne** (fichiers `hero-v14-…`). **Le chiffre est 30 000 €, pas 40 000** (Noé : « je me suis trompé ») : écran « +30 000 € / chaque mois à son fondateur », et dans la voix la fin de la phrase (« et rapporte plus de trente mille euros chaque mois à son fondateur ») vient d'une nouvelle prise greffée par `src/voix/greffe30.py` (`son/voix-victor-v3-trente-mille.mp3`), même durée, aucun repère déplacé. Partout plus bas, lire 30 000 à la place de 40 000.

> **03/12/2026 : le montage 11 est en ligne** (fichiers `hero-v13-…`) : « chaque mois à son fondateur » écrit à l'écran, ombres des trois icônes de « +20 applications » réparées (`grid4` à plat), un souffle et un petit coup sur les 40 000 €, sons d'image à 13 LU sous la voix (`son/sons-m11.mp3`). Le texte ci-dessous décrit le montage 9.

# Nouveau film en motion design du haut de l'accueil (v12) : script, voix et montages, 2 décembre 2026

**En ligne depuis le 02/12/2026 (montage 9, sans fond musical, choix de Noé à 18 h 40).** Notes de fabrication, copiées du Projet Claude « landing-page » ; les chemins `m2/`, `voix/` renvoient à `src/` ici. À lire avant de reprendre ce film. État au 02/12/2026, 18 h 45 : le **montage 9** (59 s, sans musique) est jugé **« parfait »** par Noé (18 h 28). Il porte le **script version 5 dit « Ce qu'on te dit pas »** (Noé a enlevé le « ne » lui-même dans ElevenLabs à 18 h 05), la **voix ElevenLabs « Victor » avec le modèle Eleven v3** (la prise qu'il a générée et validée : « c'est bon »), accélérée de 12 %, ses corrections d'image de 17 h 53 et **des sons entièrement refaits** avec de vrais sons de bibliothèque, remontés à sa demande. À 18 h 29 il a demandé un avis sur **un fond sonore léger derrière le film** : deux essais lui sont envoyés, le **montage 10 A (fond calme)** et le **montage 10 B (fond avec un peu de rythme)**, même image et même voix que le montage 9. Rien n'est en ligne : mise en ligne seulement avec son « ok ».

**Ce qui reste ouvert :** (1) son choix entre le montage 9 (sans fond), le 10 A et le 10 B, et le niveau du fond (c'est un curseur : `m2/fond.py`, voir « Le fond musical ») ; (2) « plus d'entrain, léger » dans la voix : l'accélération en donne un peu, un fond avec du rythme peut en donner aussi ; pour en avoir dans l'intonation il faudrait une nouvelle prise (curseur Stabilité d'un cran vers « Créatif », ou une balise au début du texte), soit 1 254 crédits sur les 3 748 qui restent ; (3) avant le site : l'abonnement ElevenLabs (ci-dessous), puis la miniature et les fichiers.

## Pourquoi ce film

- La vidéo face caméra (script du 30/11, `claude/video-presentation-accueil-script-2026-11-30.md`) n'est pas prête : voir la dernière section. En attendant, Noé refait le film en motion design du haut de noecalmes.fr, « de A à Z, pour ma cible ».
- Ses choix du 02/12/2026 : **voix IA, comme le film actuel** (troisième personne), **environ 1 minute**, **pas de musique** (choix du matin ; il a rouvert la question lui-même à 18 h 29, voir « Le fond musical »).
- Le film actuel (v11, 26 s, `claude/video-hero-v6.md`) n'est plus à jour, mais **son rythme et l'intonation de sa voix sont la référence de Noé**.

## Le texte dit par la voix (version 5, validée à 17 h 30)

> Si tu es là, c'est que tu as une idée d'application. Et pour toi, la suite, c'est de trouver un bon développeur.
>
> Ce qu'on ne te dit pas, c'est qu'une application sur deux, un an après sa sortie, génère moins de soixante-dix euros par mois. Pourtant, quasiment toutes sont bien développées. Aucun bug, tout marche. Le problème, ce n'est pas le code. Et souvent, ce n'est même pas l'idée. C'est que les gens les ouvrent une fois… et plus jamais. Et un utilisateur qui ne revient pas ne paiera jamais.
>
> Un développeur, tu lui demandes une application, il te la code. C'est son métier. Mais des utilisateurs qui reviennent chaque jour et qui paient chaque mois pendant des années… c'est un autre métier. C'est celui de Noé.
>
> Il a créé plus de vingt applications. L'une d'elles dépasse aujourd'hui un million de téléchargements et rapporte plus de quarante mille euros chaque mois à son fondateur.
>
> Et si ton idée vient de ton métier, c'est encore mieux. Tu as sûrement déjà un réseau. Il ne te manque plus que l'application.
>
> Tu veux son avis ? Il t'offre trente minutes. Tu lui expliques ton idée d'application avec tes mots et tu repars avec ses conseils et une fourchette de prix. Il ne prend qu'un projet par mois. Réserve ton appel gratuit, juste en dessous.

**À l'oral, « Ce qu'on te dit pas »** (18 h 05) : avec « ne », la voix disait « qu'onnn te dit pas » ; Noé a enlevé le « ne » dans le texte donné à ElevenLabs et l'écran écrit pareil. Le texte donné à la voix écrit aussi « tu a une idée » et « quarante mil euros » : ces deux écritures empêchent les liaisons « zune » et « zeuros » (vérifié sur quatre prises du modèle v3).

**De la version 4 à la version 5** (17 h 21 à 17 h 30) : Noé a proposé « Ce que tu ne sais pas, c'est qu'une application sur deux… » à la place de « Pourtant, une application sur deux… ». Avis donné : mieux que « Pourtant » (ça ouvre une question), mais plutôt « Ce qu'on ne te dit pas » (ce n'est pas elle qui ignore, ce sont les autres qui se taisent) ; « Pourtant » revient alors devant « quasiment toutes sont bien développées » (à la place de « Alors que »). À sa question « ça ne va pas décourager ? » : non, la sortie arrive dans les 15 secondes (pas le code, pas l'idée, un métier, la preuve). Sa réponse : « du coup enlève pourtant et mets ce qu'on te dit pas ». Le retour de « Pourtant » devant « quasiment toutes » lui a été annoncé, il ne l'a pas commenté.

Ce qui avait changé de la version 3 (montage 5) à la version 4 (montage 6) :

- **Le début** : l'ancien (« Et tu cherches quelqu'un pour la créer. Un développeur ou une agence. Avant de choisir, il y a une chose à savoir. ») prenait 8 secondes avant le chiffre ; Noé l'a trouvé « très long ». Le nouveau pose sa croyance en deux phrases, puis « Pourtant » amène le chiffre (à 6 secondes).
- **« Alors que quasiment toutes… »** à la place de « Pourtant, quasiment toutes… » (« Pourtant » est maintenant devant le chiffre).
- **« Et souvent, ce n'est même pas l'idée. »** : ajouté pour que la personne ne se dise pas « c'est parce que leur idée était nulle ».

Règles tenues : troisième personne ; aucun prix ; l'application au million jamais nommée, aucune icône réelle ; « téléchargements » ; pas de « SaaS », « MVP », « plateforme » ; « 1 sur 2 sous 70 € » est une médiane (RevenueCat, State of Subscription Apps 2026 ; Noé dit parfois « 110 euros » en dictant, le chiffre est 70) ; « plus de 40 000 € chaque mois » est vrai aujourd'hui selon Noé. « À son fondateur » et « et tu (repars) » se disent mais ne s'écrivent pas à l'écran.

**Formules refusées par Noé pour l'accroche** (ne pas les reproposer) : « Salut ! » ; « regarde ce chiffre » ; « il y a une chose à savoir » (« bizarre ») ; « Sauf que » ; « Ce n'est pas lui qui te fera gagner de l'argent » (elle a quand même besoin d'un développeur) ; « tu te dis qu'avec un bon développeur ça va marcher » (ce n'est pas ce qu'elle pense) ; toute accroche qui commence par « Pour ton application » (elle a une idée, pas encore une application) ; le chiffre qui arrive sans transition.

## Les retours de Noé (2 décembre), dans l'ordre

1. Images fixes : charte et code du film existant ; pas des écrans de texte ; « animation, transition, visuel », textes courts.
2. **Montage 1** : pas de voix ; animations « pour rien » ; sons un peu forts ; un peu vite ; **fin « vraiment pas mal »** ; « ça fait CSS » face au film d'Ikovaline (`https://ikovaline.com/videos/ikovaline-application-mobile.mp4`).
3. **Montage 2** : trop lent, surtout le début ; trop de bruit ; téléphone lent et pas beau. Puis : des sons « au bon endroit, ou moins forts ».
4. **Montage 3** (14 h 10) : corrections scène par scène, toutes appliquées.
5. **Montage 4** (15 h 22) : « génère −70 € par mois », « 1 an après sa sortie » sans virgule, « On les ouvre une fois » sans points de suspension ; « pendant des années » sous les deux cartes ; l'écran du million à refaire au centre ; « avec tes mots » plus calme, sans anneau à moitié ; textes trop gros ; sons trop forts ; voix à refaire ; l'ensemble « plus premium, haut de gamme ».
6. **Sur la voix MiniMax** (14 h 13 à 15 h 52) : « j'aimerais l'intonation de la voix de ma vidéo motion » ; « pas de salut, c'est exagéré » ; « faut qu'elle soit impliquée, sans en faire trop » ; « c'est abusé, "il te la cooode" » ; « trop lent, enlève les virgules » ; puis sur la voix du montage 5 : « "par mois." bizarre ; "il te la code" trop rapide ; "utilisateurs quiiii" ; "plusss de vingt" ; "fondateurrr" ; un peu mou par moments ; "Tu veux son avis" et "Il ne prend qu'un projet par mois" surjoués ».
7. 15 h 56 : « je veux tester avec ElevenLabs ».
8. **Montage 5** (16 h 06) : le début « très long », environ 8 secondes avant le chiffre. Suit une demi-heure de travail sur l'accroche (16 h 11 à 16 h 43), qui aboutit à la version 4.
9. 16 h 24 : « ok maintenant refaire motion déjà et son » ; voix à faire sur ElevenLabs avec « Victor », **sans dépenser tous les crédits** (« je pense retouche »).
10. 16 h 26, sur la première prise ElevenLabs : « c'est un peu lent là non » (elle durait 1 min 27).
11. **Montage 6** (17 h 17) : « plutôt cool », la taille des textes est bonne. À corriger : « d'application » en violet comme « bon développeur » ; « Pour toi, la suite » s'affiche après avoir été dit ; **l'écran « 1 application sur 2 » : « l'animation est dégueulasse, trop de trucs dans la même page »** (moins d'icônes, 6 dont 3 éteintes, moins d'éléments) ; « Dernière ouverture » un tout petit peu plus bas ; « C'est encore mieux » pas en italique, à peine plus haut, peut-être plus petit ; la fin « Réserve ton appel gratuit » comme la fin du film du site (« Audit offert / personnalisé… »), avec son animation, moins gros. Le reste lui va (« tu as déjà un réseau », « tu veux son avis », « 30 minutes offertes »).
12. Voix, 17 h 17 : « voix 2 mieux car plus rapide », « des fois ça fait IA », **garder Victor (« c'est la meilleure »)** et essayer d'autres réglages.
13. Voix, 17 h 33 à 17 h 37, en écoutant les nouvelles prises dans l'onglet : « c'est très rapide là », « léger moins rapide » ; **« il dit "zune idée", c'est bizarre »** (la liaison de « tu as une idée ») ; **« "quarante mille zeuros" il dit aussi, pas fluide »** (une liaison fautive).
14. **Montage 7** (17 h 53) : « génère −70 € par mois » **seul au milieu**, une fois les icônes sorties ; la fin est bien ; **« j'ai vraiment un problème avec le son de la vidéo »** ; l'**ombre de la barre de recherche cassée à gauche** puis qui se remet ; **la voix est robotique** (« j'aime bien le style de voix mais ça se voit, c'est IA »).
15. Voix, 17 h 55 à 18 h 06, en écoutant le modèle Eleven v3 dans l'onglet : « assez lent, léger plus vite » ; « "ce qu'onnn te dit pas", problème » ; **« sinon c'est bien, j'aime beaucoup »** ; puis, après avoir enlevé le « ne » et relancé lui-même : **« c'est bon »**, « maintenant léger plus rapide », « plus d'entrain, léger ».
16. **Montage 8** (18 h 26), sur les nouveaux sons : « on entend rien, je sais même pas s'il y en a… je dis pas de surcharger, mais entendre un peu plus ».
17. **Montage 9** (18 h 28) : **« parfait »**. Sa question « "on les ouvre", pas de s ? » : non, c'est « on » qui commande le verbe (« on les ouvre », comme « il les ouvre ») ; la voix dit « les gens les ouvrent », au pluriel, correct aussi. Rappel fait dans la même réponse : l'abonnement ElevenLabs avant le site.
18. 18 h 29 : « mettre un son derrière, j'en sais rien, léger, tu en penses quoi ? […] sinon télécharge. Prends ton temps. » → montage 10 A et B.

## La voix : ce qu'on a appris (à relire avant toute nouvelle prise)

- **Claude ne peut pas écouter.** Les mesures attrapent certaines choses, pas toutes. C'est l'oreille de Noé qui choisit.
- **Ce que les mesures savent voir** : la hauteur de la voix et ses sauts (`voix/pics.py`). L'ancienne vidéo reste haute (phrases à 165-210 Hz). **Ne jamais choisir une prise parce qu'elle « bouge » le plus.** Critère : médiane d'au moins 140-150 Hz, aucun mot tenu à plus de +10 demi-tons au-dessus.
- **Ce qu'elles ne voient pas** : un mot étiré (« quiii »), un « s » de trop (« plusss »), une fin traînante (« fondateurrr »), le « mou », le « surjoué » d'une question.

### ElevenLabs, modèle Eleven v3 : celui que Noé aime (montage 8)

- **Le « robotique » venait du modèle Multilingual v2** (et de mon ralenti par `rubberband` sur le montage 7, à ne plus faire). Avec **Eleven v3**, même voix Victor, Noé dit « j'aime beaucoup ». Eleven v4 est plus lent encore et prend des libertés avec le texte (un « ne » sauté, « tu ailes une idée ») : écarté.
- **v3 n'a pas de réglage de vitesse**, seulement « Stabilité » (Créatif ↔ Robuste, laissé au milieu). Le texte entier sort en 64 à 65 s. On accélère après coup : **`atempo=1.12`** (ffmpeg, la hauteur ne bouge pas) → 57 s. Accélérer un peu s'entend beaucoup moins que ralentir.
- Les silences de v3 sont pleins de souffle : `voix/resserre3.py` n'en retire presque rien (0,5 s), c'est voulu, ils font partie du naturel.
- **Voix du montage 8** : `voix/el/v3-noe.mp3` (la prise générée par Noé à 18 h 04, 64,1 s) → `voix-v17-brut.wav` → `voix-v17-serre.wav` → **`voix-v17.wav`** (57,4 s) ; mots dans `voix-v17.json`, repères dans `cues-v17.json`. `voix/el/v3-avec-ne.mp3` : ma prise d'une minute plus tôt, avec le « ne », non utilisée.
- La reconnaissance se trompe plus souvent sur une voix accélérée (« il le prend » pour « il ne prend », « tes mots et » fondu en un seul mot) : relire la transcription et corriger le fichier des mots avant `reperes.py`.
- Le champ de texte de v3 n'est plus un `textarea` mais un bloc éditable : cliquer dedans, tout sélectionner, effacer, puis coller ; vérifier le compteur de caractères avant de générer.
- **Noé travaille lui aussi dans l'onglet** (il modifie le texte, relance, écoute). Regarder l'état de la page avant chaque clic, et le prévenir avant de générer pour ne pas payer deux fois.
- Essais courts des modèles : `voix/el/modeles/` (`v3-1`, `v3-2`, `v4-1`, `v4-2`) ; fichier envoyé `envoi/voix-1-ou-2.mp3`.
- **Crédits : 3 748 affichés à 18 h 06** (une prise entière en v3 = 1 254).

### ElevenLabs, modèle Multilingual v2 (montages 6 et 7, abandonné)

- Page : `https://elevenlabs.io/app/speech-synthesis/text-to-speech`, dans le Chrome de Noé.
- **Le modèle « Eleven v4 » n'a pas de réglage de vitesse** : le texte entier y dure 1 min 27 (trop lent). **« Eleven Multilingual v2 » a un curseur « Vitesse »** : poussé au maximum, le texte entier dure **51 à 54 s**. C'est le réglage du montage 6 (stabilité, similarité et style laissés par défaut ; limite de 5 000 caractères par texte avec ce modèle).
- Un clic sur « Générer un discours » donne **deux prises** (« Génération 1 », « Génération 2 »). Le bouton de téléchargement de chaque prise pose un fichier dans les Téléchargements de Noé.
- **Les liaisons que Noé refuse** : « tu as‿une idée » dit « zune » et « quarante mille‿euros » dit « zeuros ». La voix les ajoute une fois sur deux pour la première, plus rarement pour la seconde, au hasard des prises. **`voix/liaison.py prise.wav`** les détecte sur le son (part d'aigus tenue 30 ms à la jonction des deux mots : plus de 0,4 = il y a un « z », moins de 0,01 = il n'y en a pas ; « dix euros » sert de témoin). À lancer sur toute nouvelle prise avant de la lui faire écouter. Pistes si une prise entière doit être refaite : écrire « tu a une idée » et « quarante mil euros » dans le texte donné à la voix (non essayé).
- **La vitesse varie d'une prise à l'autre** avec le même réglage : au maximum (1,19 ou 1,20), le texte entier est sorti en 51,6 s, 53,6 s, puis 49,0 s et 49,4 s (« très rapide ») ; à 1,12, en 57 s. Le rythme que Noé aime est celui de sa « voix 2 » : 24 caractères par seconde, soit 52 à 53 s pour le texte de la version 5.
- **Voix du montage 7** : `victor-g4.mp3` (prise entière du script 5 à vitesse 1,20, sans aucun des deux « z »), **ralentie de 6 % sans changer la hauteur** (`ffmpeg … -af rubberband=tempo=0.94`) → `voix/voix-v16.wav`, 52,5 s. Aucun crédit dépensé pour ce ralenti. `victor-g3.mp3` (même clic) a le « zune ».
- Prises gardées : `voix/el/victor-g1.mp3` (53,6 s, médiane 155 Hz, 2 mots repérés comme hauts : « idée » au tout début, « problème ») et `victor-g2.mp3` (51,6 s, médiane 145 Hz, 5 mots hauts dont « avis »). Ce sont les deux prises du script 4 (montage 6 = prise 1 ; Noé préfère la 2, « plus rapide », qui a pourtant le « zune »). Toujours une prise entière, sans recollage.
- **Essais de réglages** (17 h 20, même début de 216 caractères, vitesse au maximum) dans `voix/el/essais/` : `B-stab30` (stabilité 30 %), `C1-style31` et `C2-style31` (style 31 %), `D-stab30-style16`. Durées 9,1 à 10,1 s, hauteur et mots hauts proches : les mesures ne tranchent pas, l'oreille de Noé oui.
- « Générer un discours » donne deux prises ; « Régénérer le discours » (même texte) en donne une. Après un changement de curseur, la carte « Transformez ce discours en vidéo » décale les boutons : refaire une capture avant de cliquer.
- Les téléchargements arrivent sur le **Bureau** de Noé, nommés `ElevenLabs_<date>_Victor…_sp119_s30_sb75_se16_b_m2.mp3` (vitesse, stabilité, similarité, style, modèle) : le nom dit le réglage. Il peut supprimer ces fichiers.
- La reconnaissance entend « équipés » pour « et qui paient » dans les deux prises (mêmes sons) : corrigé à la main dans `voix/voix-v14.json`.
- Crédits : 8 802 après la première prise (Eleven v4), 8 211 affichés à 17 h 05, 7 995 à 17 h 25 après les essais de réglages, **6 735 affichés à 17 h 37, donc environ 5 475 réels** après deux clics de plus sur le texte entier (un crédit par caractère, 1 260 par clic ; le compteur a un clic de retard). Noé a demandé de ne pas tout dépenser.
- Zone de texte : un `textarea` ; pour remplacer le texte par script, passer par le setter natif de `value` puis un événement `input`.

### MiniMax (voix d'octobre, en pause)

- minimax.io/audio/text-to-speech : « Casual Man - Warm, Textured » (français), speech-2.8-hd, vitesse 1,12, émotion `{happy}…{/happy}`, pause `<#0.6#>`.
- La même phrase sort à chaque fois différemment ; les passages « Un développeur… c'est celui de Noé » et « Et si ton idée… » sortent toujours graves. Recoller des blocs de registres différents s'entend.
- Voix du montage 5 : `voix/voix-v13.wav`. Sept phrases à choisir à l'oreille (`voix/choix/phrase-1…7.mp3`, `ordre.json`) : Noé n'a pas répondu, il est passé à ElevenLabs.
- **1 642 crédits restants**. Ne plus générer à l'aveugle.

## Le montage 8 (ce qu'on voit)

Fond « soie » aux trois couleurs du site, objets en relief, cartes de verre, caméra qui dérive. Tous les textes sont réduits de 12 %.

| Voix | Ce qu'on voit |
|---|---|
| Si tu es là, c'est que tu as une idée d'application. | « Si tu es là, » (petit), puis « tu as une idée / d'application. » (« d'application. » en violet), chaque mot au moment où il est dit |
| Et pour toi, la suite, c'est de trouver un bon développeur. | « Pour toi, la suite : » (toute la ligne arrive au début de la phrase) et une barre de recherche où se tape « trouver un bon développeur » au rythme de la voix (« bon développeur » en violet), le contour s'allume à la fin |
| Ce qu'on te dit pas, c'est qu' | La barre s'efface ; « Ce qu'on te dit pas » seul à l'écran (« te dit pas » en violet) ; la vague violette l'emporte |
| une application sur deux, | « 1 application sur 2 » et six icônes en ligne ; une sur deux s'éteint sur « sur deux » |
| un an après sa sortie, | Le titre sort, les icônes montent un peu ; dessous, « 1 an après sa sortie » |
| génère moins de soixante-dix euros par mois. | Les icônes et la petite ligne sortent ; **« génère −70 € par mois. » seul, en grand, au milieu de l'écran** |
| Pourtant, quasiment toutes sont bien développées. Aucun bug, tout marche. | « Pourtant, quasiment toutes sont / bien développées. », le téléphone, deux coches |
| Le problème, ce n'est pas le code. | « Le problème ? Pas le code. », pastille « Code ✓ » |
| Et souvent, ce n'est même pas l'idée. | « Et souvent, / même pas l'idée. », une pastille « Idée » arrive sous « Code », sa coche se trace sur le mot |
| …une fois… et plus jamais. | « On les ouvre une fois », puis « et plus jamais. » avec « Dernière ouverture : il y a N jours » |
| Et un utilisateur… ne paiera jamais. | Carte « Revenus » à plat, « 0 € » |
| Un développeur… il te la code. C'est son métier. | Fenêtre de code, les lignes construisent l'application ; « C'est son métier. » |
| …chaque jour… chaque mois pendant des années… | Deux cartes, « pendant des années » dessous |
| …un autre métier. C'est celui de Noé. | Projecteur ; sa photo ; le blanc s'ouvre |
| Il a créé plus de vingt applications. | « +20 applications créées », trois tuiles |
| …un million de téléchargements… | Tuile violette à gauche de « 1 million », « de téléchargements » dessous |
| …quarante mille euros chaque mois à son fondateur. | « +40 000 € chaque mois » et la courbe |
| Et si ton idée vient de ton métier… | Deux tuiles qui se collent, « C'est encore mieux. » (plus d'italique, plus petit) ; le réseau ; la case vide devient l'application |
| Tu veux son avis ?… | « 30 minutes offertes » ; « avec tes mots » ; deux coches ; « 1 seul projet par mois » |
| Réserve ton appel gratuit, juste en dessous. | Comme la fin du film du site : « Réserve ton appel *gratuit* » sur une ligne (« gratuit » en italique dans la ligne), « juste en dessous. » en petit, un reflet de lumière qui traverse, une petite flèche ronde |

**Sons (refaits au montage 8)** : les sons fabriqués par calcul sont abandonnés. `m2/sons-m8.py` pose 27 vrais sons de la bibliothèque Mixkit (licence gratuite, usage commercial permis, sans mention obligatoire), chacun calé sur son pic d'énergie : un souffle sur chacun des quatre changements de décor, un petit coup quand « 1 application sur 2 » se pose, trois interrupteurs quand les icônes s'éteignent, un clic sur chacune des quatre coches, un court souffle quand l'application s'ouvre (rien quand elle se referme), un petit coup quand l'application et la tuile du million se posent, un déclic quand l'idée et le métier se collent, un scintillement sur le reflet final, et dix frappes très basses pendant que la demande se tape. Niveau : au montage 8, 17 LU sous la voix et 8 dB de moins pendant qu'elle parle, **inaudible pour Noé** ; au montage 9, **11 LU sous la voix et 4 dB de moins pendant qu'elle parle**, petits sons (clics, interrupteurs, frappes) remontés face aux souffles : les crêtes des sons sont 7 à 10 dB sous celles de la voix. Le tout à -16 LUFS. `envoi/sons-seuls.mp3` : les sons sans la voix. Les fichiers viennent du dossier `assets/audio/sfx/` de l'extension video-shotcraft ; seuls ceux dont l'adresse Mixkit est notée dans son `ATTRIBUTION.md` sont utilisés. À copier avec les sources du film le jour de la mise en ligne.

## Le fond musical (essai du montage 10, 18 h 45)

**Avis donné à Noé** : oui à un fond, à condition qu'il reste loin derrière la voix et qu'il n'ait pas de mélodie qui lui dispute la place. Il remplit les silences entre les phrases, lie les sons d'image entre eux et donne le côté « fini » qu'a le film d'Ikovaline (musique et bruitages). Risque : trop fort sur un téléphone, il gêne la voix. Claude ne peut pas écouter : le choix entre sans fond, A et B est fait par l'oreille de Noé.

- **A, fond calme** : « Infinity », Arulo (Mixkit, 1 min 43 ; nappes et piano, peu d'attaques, niveau très régulier). `fond/fond-3-infinity.mp3`, `https://assets.mixkit.co/music/440/440.mp3`.
- **B, fond avec un peu de rythme** : « Close Up », Michael Ramir C. (Mixkit, 1 min 35 ; classé « Rhythmic Underscore », c'est-à-dire fait pour passer sous une voix ; basse et batterie légère, niveau très régulier). `fond/fond-1-close-up.mp3`, `https://assets.mixkit.co/music/1167/1167.mp3`.
- Écartés après mesure (dans `fond/`) : « Curiosity » et « It's Love » (montent ou démarrent sur un silence), « Forest Mist Whispers » (démarre sur un silence), « Stylz » (136 battements par minute, trop pressé), « Digital Clouds » et « Uplifting Bass » (proches de B, gardés en réserve).
- **Licence** : musique gratuite de Mixkit (« Stock Music Free License »), sans inscription ni mention obligatoire ; d'après la recherche du 02/12 elle couvre les vidéos en ligne, les sites, les réseaux sociaux et les publicités en ligne, pas les CD, DVD, jeux vidéo, télé et radio. À relire sur mixkit.co/license le jour de la mise en ligne.
- **Niveau** : réglé sur ce qu'un haut-parleur de téléphone laisse passer (300 Hz à 6 kHz), puisque les visiteurs viennent surtout au téléphone. Le fond est **16 dB sous la voix** dans cette bande (A : 19 dB au casque ; B : 15 dB au casque, ses graves retenus de 3,5 dB). Il remonte d'environ 1 dB entre les phrases, **s'efface de 4 dB à chaque son d'image** pour que les sons restent devant, et s'éteint en fondu sur 1,6 s à la fin. Le tout à -16 LUFS, crêtes à -1,9 dBFS.
- **Vérifié par mesure** (`m2/verif-fond.py`) : le fond tient sans trou ni saut pendant 59 s ; les 27 sons d'image restent devant lui (A : tous à 6 dB ou plus ; B : tous sauf les deux premières frappes de clavier, à 3 dB). Un premier essai à 15 LU sous la voix, sans ce réglage, laissait B presque inaudible au téléphone (son énergie est surtout dans les graves) et la moitié des petits sons à moins de 6 dB du fond.
- Fichiers : `film-v12-montage10-A-fond-calme-720.mp4`, `film-v12-montage10-B-fond-rythme-720.mp4` (1080p à côté), mixages `m2/son/mix-m10-A-fond-calme.wav` et `…-B-fond-rythme.wav`.
- Le premier morceau a été téléchargé par le Chrome de Noé (un fichier `fond-1-close-up.mp3` est resté sur son Bureau, il peut le supprimer) ; les autres directement depuis l'atelier, qui atteint `assets.mixkit.co`.

## Fabrication

- Atelier de la session (pas encore dans le dépôt `landingpage`) : `/home/claude/film12/`.
  - `film-v12b.html`, assemblé par `python3 m2/build.py voix/cues-v17.json` (`sans` pour le rythme estimé) : `m2/base.html`, `m2/engine.js`, `m2/a1.js` à `m2/a6.js`, `m2/run.js`. États gardés : `m2-avant-voix/`, `m2-montage4/`, `m2-montage5/`, `m2-montage6/`, `m2-montage7/`.
  - **Les 27 temps du film avec le script 5** (`voix/reperes.py`, liste `DEBUTS`) : 1 « Si tu es là… », 2 « Et pour toi, la suite, », 3 « c'est de trouver un bon développeur. », 4 « Ce qu'on te dit pas, c'est qu' », 5 le chiffre (« une application sur deux… »), 6 « Pourtant, quasiment toutes… », 7 « Aucun bug… », 8 « Le problème… pas le code. Et souvent… pas l'idée. » (deux phrases dans un seul temps), 9 à 27 comme avant. L'ancienne liste est dans `voix/reperes-v13.py`.
  - **Calage sur la voix** : `voix/reperes.py voix.wav voix.json cues.json`. Dans les scènes, tout instant s'écrit `vx(n, x)` (actes 1 à 3) ou `vx2(n, x)` (actes 4 à 6). La table `ANCRES` de `engine.js` accroche des décalages à un mot ; les ancres par mot suivent n'importe quelle voix qui dit ce texte. Pour une nouvelle prise : `voix/mots-lot.py`, corriger « équipés » si besoin, `reperes.py`, `build.py`, puis contrôles, son et rendu.
  - Voix du montage 8 : `voix/voix-v17.wav` (voir « modèle Eleven v3 » plus haut). Montage 7 : `voix-v16.*` (prise g4 du modèle v2, ralentie). Montage 6 : `voix-v14.*`.
  - Contrôles : `node lignes.cjs film-v12b.html` ; `node shot.cjs film-v12b.html prefixe t1 t2…` puis `mosaic.py`.
  - Son : `node sfx.cjs film-v12b.html m2/son/sfx.json`, `python3 m2/sons-m8.py m2/son/sfx.json m2/son/sons-m9.wav`, `python3 …/v10/son/mix.py voix/voix-v17.wav m2/son/sons-m9.wav m2/son/mix-m9.wav 11 -16 4`. Un changement de son seul ne demande pas de refaire l'image : `ffmpeg -i film-v12-montage8-1080.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy …`. (`m2/bruitages-m2.py` : les anciens sons fabriqués, montages 1 à 7.)
  - Fond musical : `python3 m2/fond.py m2/son/mix-m9.wav voix/voix-v17.wav fond/<morceau>.mp3 m2/son/mix-m10-<nom>.wav 16 3 59.2667 m2/son/sons-m9.wav` (16 = écart sous la voix au téléphone, en dB : plus petit = fond plus fort ; 3 = remontée entre les phrases ; le dernier fichier fait s'effacer le fond à chaque son d'image), puis `python3 m2/verif-fond.py m2/son/mix-m9.wav <mixage avec fond> voix/voix-v17.wav m2/son/sons-m9.wav <journal de sons-m8.py>` et le même `ffmpeg … -c:v copy`.
  - Rendu : `node render.cjs film-v12b.html sub8 30 3 0.5 0 2` et `… 1 2` en parallèle (6 min) ; `python3 v12/blend2.py sub8 bl8 2` ; ffmpeg avec `noise=alls=3:allf=t`, `-crf 20`, 720p `-crf 23`.
  - Fichiers envoyés : `film-v12-montage10-A-fond-calme-720.mp4` et `…-B-fond-rythme-720.mp4` (18 h 45), `film-v12-montage9-720.mp4` (1080p à côté ; le montage 8 a la même image), `envoi/voix-victor-4.mp3` (la voix du montage 8 seule), `envoi/voix-1-ou-2.mp3`, et avant : `voix-victor-1` à `-3`, `essais-reglages-victor.mp3`. Montages 1 à 6 gardés pour mémoire.
- Pièges : (1) une mise en page écrite dans l'attribut `style` se perd quand le film masque puis remontre l'élément ; (2) la tranche d'un objet en relief est une ombre nette décalée ; (3) un compteur qui change entre deux sous-images donne des chiffres fantômes : `TQ(t)` le fige ; (4) la reconnaissance de la parole colle souvent un mot à la fin du précédent quand une pause les sépare : `reperes.py` le recale ; (5) Noé écoute en direct chaque prise générée dans les onglets MiniMax et ElevenLabs ; (6) si Noé prend la main sur un onglet, il sort du groupe de Claude : en rouvrir un ; (7) des objets en relief voisins, inclinés différemment, se découpent leurs ombres entre eux et cachent un texte posé juste dessous : la rangée d'icônes de l'acte 2 et la barre de recherche de l'acte 1 ont chacune leur propre perspective, à plat dans la scène (`arc2`, `sbw`) ; pour vérifier une ombre, agrandir l'image en poussant le contraste ; (8) la reconnaissance entend « équipés » ou « équipèrent » pour « et qui paient » : à corriger dans le fichier des mots avant `reperes.py` ; (9) Noé écoute en direct dans l'onglet et coupe l'action en cours dès qu'un mot le gêne : faire des actions courtes, ne pas mettre le son en pause ; (10) une ancre par mot peut passer devant la suivante avec une voix plus rapide : `lignes.cjs` affiche « ancres non croissantes », à corriger avant de rendre.
- Sur le site : changer le numéro dans les noms de fichiers (`hero-v12-…`). Mise en ligne seulement avec le « ok » de Noé ; copier alors les sources dans `content/video-hero/v12/`, voix, sons et morceau de fond compris.

## Ce que fait le film d'Ikovaline (28,5 s)

Fonds fluides comme de la soie ; objets en relief avec lumière et flou de profondeur ; caméra toujours en mouvement ; transitions portées par une forme ; très peu de texte. Pas de voix : musique et bruitages.
