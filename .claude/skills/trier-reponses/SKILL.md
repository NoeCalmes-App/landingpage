---
name: trier-reponses
description: Trie les réponses à la dernière campagne e-mail de Noé. Lit dans Nowork tous ceux qui ont répondu, avec leur dossier complet (fiche, WhatsApp, e-mails, appels, devis), écrit pour chacun le message à envoyer, propose les changements de fiche (pas de budget, pas intéressé, exclure des campagnes) et ne les écrit qu'après un seul « oui » de Noé pour toute la liste. N'envoie jamais rien. À utiliser quand Noé dit « trie les réponses », « j'ai eu des réponses à la campagne », « quoi répondre à ceux qui ont répondu », « réponses de l'emailing ».
---

# Trier les réponses de la campagne

Livrable : un tableau (qui a répondu quoi, où on en était, le message à lui
envoyer), puis la liste des changements de fiche proposés, appliqués seulement
après le « oui » de Noé. Compte dix minutes pour dix réponses.

Deux règles au-dessus de tout le reste :

- **Je n'envoie jamais rien.** Ni e-mail, ni WhatsApp. J'écris le message, Noé l'envoie.
- **Je ne modifie aucune fiche sans son accord, demandé une seule fois pour toute la liste** (Noé, 28/12/2026 : pas contact par contact).

Les dossiers contiennent des données personnelles et le dépôt `landing-page`
est public : rien de ce que je lis ne s'écrit dans ce dépôt. Les sorties vont
dans `nowork/sauvegardes/` (ignoré par git).

## Avant tout

Lire, dans `/Users/noecalmes/Dev/WEB/nowork/src/lib/reglesCommerciales.ts`,
les deux blocs `OFFRES_ET_PARCOURS` et `REPONSES_AUX_CAMPAGNES`. Ce sont les
consignes que suit l'IA de Nowork : les offres, les prix, la règle de la
maquette, les deux seuls liens permis, et ce que veut dire chaque réponse à
l'e-mail du tri. Elles font foi ; ne rien répéter ici qui puisse vieillir.

## Étape 1 : lire les réponses

```bash
cd /Users/noecalmes/Dev/WEB/nowork && npm run -s reponses-campagne
```

Sans option, la lecture part du jour du dernier envoi. Pour remonter plus loin :
`npm run -s reponses-campagne -- --depuis 2026-12-28`.

Le script ne fait que lire. Il affiche une ligne par personne et écrit les
dossiers complets dans `sauvegardes/tri-reponses/<horodatage>/dossiers.json`.
Il nomme aussi, sans les trier, les e-mails reçus de gens qui n'ont reçu aucune
campagne (démarchage le plus souvent) : les signaler à Noé en une ligne, ne pas
y répondre.

## Étape 2 : lire chaque dossier en entier

Pour chaque personne, lire dans `dossiers.json` : `campagne` (la question
posée), `reponse`, `dejaRepondu`, `fiche`, `devis`, `whatsapp`,
`emailsPersonnels`, `historique`. Pas de résumé de mémoire : c'est l'historique
qui fait la différence entre un bon message et un message hors sujet.

Ce qu'on cherche avant d'écrire :

- **Ce qu'il a déjà reçu.** Un devis, un cahier des charges, une maquette de
  l'époque où elle s'offrait : on ne lui propose pas ce qu'il a déjà, on repart
  de là.
- **Où l'échange s'était arrêté, et sur quels mots.** « J'attends mon frère »,
  « j'attends les subventions », « j'ai tout fait toute seule » : la réponse
  reprend ce fil.
- **Le canal qu'il préfère.** S'il a demandé WhatsApp, ou si tout l'échange
  s'y tient, le message part là-bas, et l'e-mail reste court.
- **`dejaRepondu`.** Si Noé a déjà répondu, ne pas réécrire le même message :
  dire ce qui manque (un lien oublié, un point de son histoire) et proposer au
  besoin une seule suite courte.
- **Les incohérences de la fiche** (prénom et nom inversés, devis encore
  « envoyé » pour un projet abandonné) : les signaler à Noé, c'est lui qui corrige.

## Étape 3 : écrire le message de chacun

Suivre `REPONSES_AUX_CAMPAGNES`, puis l'adapter à l'histoire lue. Texte brut,
tutoiement si l'échange tutoie, court (l'e-mail du tri a promis « deux
lignes »), une seule action. Jamais de prix de la maquette sans qu'il le
demande, jamais « offerte » ni « gratuite » à côté de « maquette », jamais de
remise inventée, aucun autre lien que les deux permis. À celui qui a répondu
qu'il abandonne : une ligne de remerciement, sans offre ni question.

## Étape 4 : montrer le tri à Noé

Un tableau : la personne, sa réponse, où on en était (une phrase tirée du
dossier), ce que je propose pour sa fiche. Puis les messages, chacun dans son
bloc de code, avec le canal. Puis la liste des changements de fiche, en mots
simples, et **une seule question** pour toute la liste.

Ce que le script sait changer, et rien d'autre :

| Ce qu'il a répondu | Changement proposé |
|---|---|
| Il a abandonné ou l'a fait ailleurs | « Pas intéressé » + exclu des campagnes (l'e-mail a promis « je ne t'écris plus ») |
| Le projet est là, pas le budget | « Pas de budget » (un contact chaud redescend à tiède) ; il reste dans les campagnes |
| Il demande à ne plus être contacté | « Ne pas recontacter » + exclu des campagnes |
| Il veut avancer | Rien : c'est Noé qui pose le rendez-vous dans le CRM |

Chaque changement porte une note d'une ligne, datée, ajoutée aux notes de la
fiche (« a répondu « 3 » à l'e-mail du tri »).

## Étape 5 : appliquer, après son « oui »

Écrire la liste dans le dossier du tri, à côté de `dossiers.json` :

```json
[{ "clientId": "…", "nom": "Prénom Nom", "statut": "not_qualified", "exclure": true, "note": "a répondu « 3 » à l'e-mail du tri." }]
```

Statuts permis : `not_qualified` (Pas intéressé), `no_budget`,
`not_responding`, `do_not_contact`, `out_of_target`. `nom` est le nom tel que
la fiche l'écrit : le script refuse tout si le nom ne correspond pas.

```bash
npm run -s appliquer-tri -- sauvegardes/tri-reponses/<horodatage>/changements.json
```

Lire la simulation (avant et après de chaque fiche), puis seulement :

```bash
npm run -s appliquer-tri -- sauvegardes/tri-reponses/<horodatage>/changements.json --apply
```

Le script sauvegarde les fiches entières avant d'écrire, refuse tout si une
seule ligne est refusée, ne touche jamais à un client (projet en cours, terminé
ou devis signé), et peut se rejouer sans rien changer de plus. Défaire :
remettre le statut dans le CRM, « Réintégrer » dans la page Emailing ; la
sauvegarde est dans `sauvegardes/tri-reponses-avant-<horodatage>.json`.

Terminer par ce qui reste à Noé : les messages à envoyer, les corrections de
fiche que le script ne fait pas.
