# Documentation — Landing Page

Cette documentation est organisee pour limiter les tokens : lire d'abord le fichier court qui correspond au sujet, puis ouvrir les docs longues seulement si necessaire.

## Sources de verite

- `architecture/landing-page.md` — routes publiques, maquettes, SEO, contact WhatsApp, chatbot.
- `architecture/audit-app.md` — funnel audit, questions, recap IA, backend Firebase, lecture admin par Nowork.
- `architecture/assets.md` — rangement des images, icones, fonts et PDF.
- `architecture/client-space-public.md` — architecture actuelle pour `/espace-client/...` sans `/nowork` visible.
- `context/positionnement.md` — cible, les deux offres, prix, maquette, preuves, vocabulaire, ton. Refait le 25/12/2026, il fait foi.

## Strategie active

- `strategy/strategie-commerciale.md` — vente, objections, qualification. Du 12 juin 2026 : ses deux offres et ses prix sont remplaces par `context/positionnement.md`.
- `strategy/tunnel.md` — le tunnel, refait le 25/12/2026 : pubs vers le formulaire Meta, contenus vers le site et son formulaire, puis Nowork et l'appel.

Les anciennes strategies Instagram detaillees (flows ManyChat elabores) sont dans `archive/strategy/`.

## Archives / memoire

Les fichiers dans `archive/` sont des analyses et strategies historiques. Ils peuvent expliquer pourquoi certains choix ont ete faits, mais ne doivent pas remplacer les docs actives ni le code actuel. Notamment : `archive/funnels/` (anciennes hypotheses prix/CTA/capture email), `archive/strategy/` (strategies Instagram basees sur ManyChat, abandonne), `archive/sales/relance-no-show.md` (sequence de relance des no-show pubs Facebook, terminee), `archive/sales/script-appel-client.md` (script d'appel jamais utilise en pratique), `archive/content/stories-mes-apps-brief.md` (range tarifaire et tonalite obsoletes), `archive/architecture/client-space-public-bridge-2026-06.md` (plan termine du bridge espace client).

## Workflows reutilisables

- `workflows/app-store-preflight/SKILL.md` — kit portable d'audit avant soumission Apple et Google Play, adapte aux nouveaux comptes organisation des clients : app, SDK, site, parcours, dossiers stores et estimations de temps. A copier dans le depot de l'app concernee.

## Supports creatifs hors documentation

Les briefs de posts/stories sont dans `../content/`. Ce sont des supports de creation, pas des sources de verite produit.

## Funnel global

Pubs -> formulaire Meta ; contenus et Google -> site -> formulaire. Puis fiche Nowork -> appel gratuit -> proposition en visio -> signature. Voir `strategy/tunnel.md`.
