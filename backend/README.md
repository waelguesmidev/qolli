# QOLLI API (FastAPI + MongoDB local)

Prérequis : Python 3.11+ et MongoDB Community qui tourne sur `localhost:27017`.

## Lancer (PowerShell)
    python -m venv .venv
    .venv\Scripts\Activate.ps1
    pip install -r requirements.txt
    copy .env.example .env      # puis modifiez JWT_SECRET et ADMIN_PASSWORD
    uvicorn app.main:app --reload

API : http://localhost:8000 · Documentation interactive : http://localhost:8000/docs

Au premier démarrage, un compte administrateur est créé avec ADMIN_EMAIL / ADMIN_PASSWORD (du fichier .env).

## Routes principales
- POST /auth/register, POST /auth/login, GET /auth/me
- Admin : GET/POST /users, PATCH/DELETE /users/{id}, GET /users/pending-professionals, POST /users/{id}/approve|reject
- Client : POST /requests, POST /orders, POST /rentals ; tous : GET /requests, GET /orders
- Pro/Admin : PATCH /requests/{id}/status (accepted | rejected) ; client : cancelled
- GET /rentals/availability/{listing_id} ; POST /pro-applications ; GET /pro-applications (admin)

## Sécurité
Mots de passe hachés (scrypt), jeton JWT de 8 h, rôles vérifiés côté serveur, le total des commandes est recalculé côté serveur, un professionnel reste inactif tant que l'admin ne l'a pas approuvé.

## Pas encore fait
Le front-end n'est pas encore branché sur cette API (il utilise toujours localStorage et n'a pas de champ mot de passe). Pas de tests automatiques ni de limitation de débit. Non testé avec MongoDB dans l'environnement de génération.
