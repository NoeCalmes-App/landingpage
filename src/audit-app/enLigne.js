// L'AUDIT (/audit-app) EST HORS LIGNE depuis le 20/12/2026 (Noé : « retire-le du site, mais garde le code, je peux
// le remettre rapidement »). Tout le code de la page reste dans ce dossier.
//
// Hors ligne : /audit-app n'est plus généré ni déclaré à Google (scripts/generate-routes.js), et un visiteur qui
// tape l'adresse arrive sur l'accueil (src/App.jsx).
//
// POUR LE REMETTRE : passer à `true`, puis `npm run build`, `npm test`, et pousser. Rien d'autre à toucher.
// Il ne reste alors aucun lien vers la page (retirés le 20/12/2026) : à remettre à la main si on veut qu'on la trouve.
export const AUDIT_APP_EN_LIGNE = false
