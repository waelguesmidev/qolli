# QOLLI

Application web de services : frontend React (Vite, TypeScript), API FastAPI, base MongoDB. Le tout est conteneurisé avec Docker Compose.

## Architecture

| Service  | Technologie            | Port |
|----------|------------------------|------|
| frontend | React + Vite, nginx    | 8080 |
| backend  | FastAPI (Python 3.12)  | 8000 |
| mongo    | MongoDB 7              | interne |

Les trois services communiquent sur le réseau Docker `qolli-net`. Les données sont conservées dans le volume `mongo_data`.

## Lancer le projet (WSL2 / Ubuntu)

```bash
git clone git@github.com:waelguesmidev/qolli.git
cd qolli
cp .env.example .env     # puis adapter les valeurs
docker compose up -d --build
```

- Application : http://localhost:8080
- API : http://localhost:8000/health

## Commandes utiles

```bash
docker compose ps
docker compose logs backend --tail 20
docker compose down        # arrêter (les données sont conservées)
```

## CI/CD

Le workflow GitHub Actions (`.github/workflows/ci.yml`) vérifie le backend, construit le frontend et lance un test de démarrage complet avec Docker Compose à chaque push et Pull Request.

## Monitoring (bonus)

```bash
docker compose -f docker-compose.yml -f docker-compose.monitoring.yml up -d
```
