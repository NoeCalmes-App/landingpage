// L'AUDIT (/audit-app) EST HORS LIGNE depuis le 20/12/2026 (Noé : « retire-le du site, mais garde le code, je peux
// le remettre rapidement »). Tout le code de la page reste dans ce dossier.
//
// Hors ligne : /audit-app n'est plus généré ni déclaré à Google (scripts/generate-routes.js), et un visiteur qui
// tape l'adresse arrive sur l'accueil (src/App.jsx).
//
// POUR LE REMETTRE : passer à `true`, puis `npm run build`, `npm test`, et pousser. Lire d'abord l'avertissement plus bas.
// Il ne reste alors aucun lien vers la page (retirés le 20/12/2026) : à remettre à la main si on veut qu'on la trouve.
//
// ⚠️ AVANT DE RALLUMER (constat du 27/12/2026) : les textes du test contredisent le positionnement du 25/12/2026
// (documentation/context/positionnement.md : la maquette ne s'offre plus, l'appel gratuit se réserve par le formulaire).
//   1. Retirer la promesse de maquette (« je te fais un devis avec une maquette de ton app ») :
//      backend/orchestrator.ts (texte de secours), backend/branch.ts (copie inutilisée), backend/prompts.ts (consigne
//      « MAQUETTE VISUELLE » et exemple du cta_message).
//   2. Remplacer les renvois vers WhatsApp par l'appel gratuit de 30 minutes, bouton « Réserver mon appel gratuit »
//      vers le formulaire de l'accueil : les mêmes fichiers serveur, AuditAppVerdict.jsx (bouton « Écrire à Noé sur
//      WhatsApp » et lien « Avoir le vrai prix de mon application »), AuditAppHero.jsx (« Je préfère discuter avec Noé »).
//   3. Revoir les fourchettes de prix du serveur (« 6 000 à 10 000 € ») : le site dit « autour de 10 000 € ».
//   4. Le serveur ne part pas avec le site : il se déploie à la main sur Firebase (backend/README.md). Il tourne en
//      Node 20, décommissionné le 30/10/2026 : passer à Node 22 (backend/package.json) avant de redéployer verdictWeb.
// Les textes visibles par les prospects se font valider par Noé avant d'être modifiés.
export const AUDIT_APP_EN_LIGNE = false
