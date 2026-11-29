# QOLLI — Phase 1 (socle)
Vite + React + TypeScript. Prérequis : Node 18+.

    npm install
    npm run dev      # développement
    npm run build    # build de production

Inclus : routage, i18next FR/AR (RTL, langue mémorisée), thème clair/sombre/système (mémorisé), accueil avec les 6 catégories et leurs statuts.
Photos : déposez beauty.jpg, health.jpg, food.jpg, home.jpg, mobility.jpg, rental.jpg dans public/images/ (un dégradé s'affiche sinon).
Non fait (phases 2-3) : parcours par catégorie, espaces client/pro/admin, assistant, Ma Maison, panier.
Non vérifié : le build n'a pas pu être exécuté (pas de réseau dans l'environnement de génération).

## Phase 2 — Connexion et tableaux de bord (démo)
Comptes démo (sans mot de passe) : admin@qolli.demo, karim@qolli.demo (professionnel), yasmine@qolli.demo (client).
Admin : CRUD utilisateurs (ajout, modification, suppression, activation, recherche, filtre). Pro : accepter/refuser. Client : annuler.
Données dans localStorage (aucun mot de passe stocké). Tableaux de bord en français uniquement pour l'instant (pas encore traduits en arabe).
