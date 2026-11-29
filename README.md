# QOLLI : mini-projet DevOps (Docker Compose)

Application web en trois parties, lancée avec une seule commande :
- **frontend** : React + Vite, servi par nginx (http://localhost:5173)
- **backend** : API REST FastAPI avec CRUD (http://localhost:8000/docs)
- **mongo** : base MongoDB (image officielle), données dans un volume

## Structure du dépôt
    backend/        code FastAPI (app/, requirements.txt) + Dockerfile
    frontend/       code React (src/, package.json) + Dockerfile + nginx.conf
    docker-compose.yml
    docker-compose.monitoring.yml   (bonus : Prometheus + Grafana)
    monitoring/prometheus.yml
    .github/workflows/ci.yml        (bonus : CI/CD)
    .env.example

## Lancer (WSL2 Ubuntu)
    cp .env.example .env        # puis changer JWT_SECRET et ADMIN_PASSWORD
    docker compose up -d --build
Ouvrir http://localhost:5173 ; connexion admin avec ADMIN_EMAIL / ADMIN_PASSWORD du fichier .env.

## Vérifier
    docker compose ps                     # les 3 services doivent être "running" / "healthy"
    docker compose logs -f backend
    curl http://localhost:8000/health     # {"status":"ok"}
    docker network ls                     # réseau qolli_qolli-net
    docker volume ls                      # volume qolli_mongo_data
    docker compose exec mongo mongosh qolli --eval "db.users.countDocuments()"
Persistance : `docker compose down` puis `docker compose up -d` conserve les données ; `docker compose down -v` les supprime.

## Bonus : monitoring
    docker compose -f docker-compose.yml -f docker-compose.monitoring.yml up -d
Prometheus : http://localhost:9090 (Status > Targets) ; Grafana : http://localhost:3000 (admin / GRAFANA_PASSWORD).
Dans Grafana : Connections > Data sources > Prometheus, URL http://prometheus:9090.

## Bonus : CI/CD
Le fichier `.github/workflows/ci.yml` compile le backend et le frontend, construit les trois conteneurs, teste /health et la page d'accueil, puis (si la variable de dépôt PUBLISH_IMAGES = true et les secrets DOCKERHUB_USERNAME / DOCKERHUB_TOKEN existent) publie les images sur Docker Hub.

## Travail Git conseillé
    git switch -c feature/docker       # une branche par sujet
    git add . && git commit -m "Ajout des Dockerfiles et de docker-compose.yml"
    git push -u origin feature/docker  # puis Pull Request sur GitHub, fusion dans main
