# Le tunnel : d'où viennent les prospects et ce qui se passe après

> **À jour au 25 décembre 2026.** Source de vérité du tunnel. La cible, les offres et les prix :
> `documentation/context/positionnement.md`. L'ancien tunnel (tout vers WhatsApp, l'audit au centre, ManyChat) :
> `documentation/archive/strategy/tunnel-whatsapp-audit-2026-11.md`.

## En bref

```
LES PUBS (Instagram, Facebook)                LES CONTENUS (Instagram, LinkedIn), Google
        |                                              |
        v                                              v
Formulaire Meta, dans l'application            noecalmes.fr -> formulaire du site
(budget, quand démarrer, idée)                 (créer, améliorer, maquette)
        |                                              |
        +----------------------+-----------------------+
                               v
                     Une fiche dans Nowork
                               |
                               v
              L'appel gratuit, 30 minutes (Noé appelle, ou il a réservé)
                               |
              +----------------+----------------+
              v                                 v
        Il a le budget                  Il n'a pas le budget
        L'application                   La maquette seule, payante
```

**Deux portes, une seule suite.** Les pubs ne mènent pas au site : elles ouvrent le formulaire Meta (Noé, 21 et
25/12/2026). Le site reçoit ceux qui viennent des contenus.

---

## Porte 1 : les pubs et le formulaire Meta

- **Le chemin** : pub, formulaire Meta, Google Sheet, fiche dans Nowork. Tout seul. Technique :
  `nowork/documentation/systems/lead-auto-import.md`.
- **Le ciblage** (conseil de Clément, 21/12/2026) : large d'abord, puis par métier quand il y a des données.
- **L'écran de fin** renvoie vers le site, en plus : la personne découvre Noé avant d'être appelée.
- **Le premier contact est fait à la main** par Noé, sous 24 h, hors dimanche. Le WhatsApp automatique est coupé depuis le
  02/11/2026.
- Le détail des formulaires passés : `prospection-meta-leads.md`. Les chiffres : `meta-ads-bilan-2026-10.md` et
  `passation-meta-ads-2026-11-02.md`.

> ⚠️ **À refaire avant de relancer les pubs avec la nouvelle offre.** D'après nos fiches (pas relu dans Meta depuis), le
> « Formulaire novembre » garde l'introduction d'octobre : « À partir de 5 000 €. Cahier des charges, maquette et devis
> offerts avant de payer. » Les deux sont faux aujourd'hui. Les nouvelles questions et l'écran de fin restent à écrire avec
> Noé, et une vidéo qui annonce 5 000 € ne se relance pas telle quelle.

---

## Porte 2 : les contenus et le site

- **Les contenus** : Instagram (@noecalmes.app) et LinkedIn. Ils ne vendent pas directement : ils donnent envie d'aller
  voir le site. Les posts LinkedIn : `linkedin-posts.md`.
- **Sur Instagram surtout, la marque et l'effet « wow »** (Noé, 27/12/2026) : des écrans qui arrêtent le regard et des
  planches de marque (logo, couleurs, écrans), comme celle de la section « Une vraie marque » de l'accueil. Ils attirent
  trois sortes de demandes, et le formulaire a justement ses trois besoins : créer une application, en améliorer une,
  une maquette seule. Le pourquoi : `documentation/context/positionnement.md`, « La marque : attirer, faire payer, faire
  revenir ».
- **Les liens à mettre dans les profils**, pour savoir d'où vient la personne :
  `https://noecalmes.fr/?utm_source=instagram` et `https://noecalmes.fr/?utm_source=linkedin`. Pour arriver directement
  sur le formulaire, la page entière restant au-dessus : `https://noecalmes.fr/rendez-vous?utm_source=instagram` (ou
  `linkedin`).
- **Tous les boutons du site ouvrent le même formulaire** depuis le 25/12/2026 : l'accueil, les pages d'offre, le blog, la
  FAQ, les quiz et la ressource LinkedIn. Un seul chemin. WhatsApp reste une petite icône en haut de l'accueil, pour celui
  qui préfère écrire.

### Le formulaire du site, écran par écran

1. **« Quel est ton projet ? »** : Créer une application, Améliorer mon application, Créer une maquette.
2. **Trois questions**, une par écran. La dernière est toujours le budget :

| Son choix | Question 1 | Question 2 | Budget |
|---|---|---|---|
| Créer une application | Son activité dans ce domaine | Quand lancer | 5 000 à 10 000 €, 10 000 à 15 000 €, 15 000 à 20 000 €, plus |
| Améliorer mon application | Ce qui ne va pas | Quand commencer | 1 000 à 3 000 €, 3 000 à 5 000 €, 5 000 à 10 000 €, plus |
| Créer une maquette | À quoi elle va servir | Quand démarrer | 1 000 à 2 000 €, 2 000 à 3 000 €, plus |

3. **Ses coordonnées** : nom, téléphone, e-mail, et son projet en une phrase (ou le nom de son application).
4. **« Parfait, c'est envoyé »** : sa fiche est déjà dans Nowork. Il peut réserver son appel s'il le veut, sans rien retaper.

Les textes exacts sont dans `src/demandeAppel.js`. Changer une réponse : Nowork d'abord, le site ensuite.

### Ce qui se passe après l'envoi

| Il fait quoi | Ce qui se passe |
|---|---|
| Il n'envoie pas le formulaire | Rien n'est enregistré. |
| Il envoie | Fiche dans Nowork et notification sur l'iPhone de Noé. |
| Il réserve tout de suite | Le rendez-vous se range sur la même fiche. |
| Il ne réserve pas | E-mail « merci » après 30 minutes, avec un bouton pour choisir son heure. Noé l'appelle sous 24 à 48 h. |
| Il revient plus tard | Le calendrier est toujours là, rien à retaper. Pas de deuxième fiche. |

Noé peut couper les réservations dans Nowork (Bibliothèque, Outils, Disponibilités) : le formulaire reste, il rappelle.
Détail technique : `documentation/architecture/landing-page.md`, « Le formulaire à trois besoins ».

---

## La suite, commune aux deux portes

1. **L'appel gratuit**, 30 minutes, téléphone ou visio. Pas d'appel prospect le dimanche.
2. **Noé choisit l'offre pendant l'appel** : l'application si le budget est là, sinon la maquette seule, payante.
3. **La proposition sous 48 h**, présentée en visio, jamais envoyée avant.
4. **La signature et 50 %**, puis le travail commence.
5. Sinon, les relances dans Nowork.

Les scripts d'appel : `script-appel.md`. ⚠️ Ils disent encore que la maquette est offerte : à corriger avec Noé, ligne par
ligne.

---

## Ce qui n'est plus dans le tunnel

- **`/audit-app`** : la page existe toujours, mais aucun bouton du site n'y mène depuis le 20/12/2026.
- **Le calendrier Cal.com sur le site** : remplacé par notre calendrier. Il reste dans le code, en secours.
- **WhatsApp comme seul contact, ManyChat, Calendly** : voir l'archive.
