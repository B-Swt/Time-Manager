# Time Managers - Application de gestion du temps

## Présentation

Projet de gestion du temps pour les employés et managers, permettant le suivi des heures travaillées, la gestion des équipes. Projet académoique dans le cadre du cursus T-DEV-700 à Epitech Lyon.
Temps donnée : 1 mois pour une équipe de 3 personnes.

## Architecture

- Frontend : React + Vite + TypeScript (port 8000 via Docker)
- Backend : Node.js + Express + TypeScript (port 3000 interne, exposé via Nginx)
- Base de données : MongoDB (port local 27018)
- Reverse proxy : Nginx (port 8080)

## Prérequis

- Docker et Docker Compose installés
- Ports libres : 8080 (Nginx), 8000 (frontend), 27018 (MongoDB)
- Accès réseau pour MongoDB Atlas (sinon le conteneur Mongo local)

## Lancer le projet

```bash
docker-compose up -d
```

- Frontend : <http://localhost:8080>
- API : <http://localhost:8080/api> (proxifiée vers le backend)

## Variables d’environnement

Utilisation de variable environnement au fichier `.env` à la racine du projet avant de lancer `docker-compose up` :

- `MONGO_INITDB_ROOT_USERNAME`
- `MONGO_INITDB_ROOT_PASSWORD`
- `MONGO_INITDB_DATABASE`
- `MONGO_URI` (URI MongoDB locale ou Atlas)
- `JWT_SECRET`

## Scripts utiles

- Construire toutes les images : `docker-compose build`
- Construire l’image frontend : `docker-compose build frontend`
- Construire l’image backend : `docker-compose build backend`
- Recréer tous les conteneurs proprement : `docker-compose down && docker-compose up -d`
- Logs backend : `docker logs -f time-manager-backend`
- Logs frontend : `docker logs -f time-manager-frontend`

## Authentification

- Login : POST `/api/auth/signin` (cookie HTTP-only `token`, 1h)
- Me : GET `/api/auth/me` (nécessite le cookie)
- Signup : POST `/api/auth/signup` (rôle `employee` ou `manager`, + `phoneNumber` requis)

## Frontend (rappels)

- Route publique : `/signin`
- Routes protégées (redirigées vers /signin si non authentifié) : `/dashboard`, `/users`, `/teams`, `/time-clock`
- Redux : état utilisateur stocké dans `userData`, vérification au chargement via `checkAuth()`

## Backend (rappels)

- Express + Mongoose
- Modèles principaux : User, Team, Clock
- Auth : JWT en cookie HTTP-only, `sameSite=lax`, `secure=false` en local

## Tests backend

- Tests unitaires backend avec Jest : `npm run test` dans le conteneur backend
- test effectués via Postman pour les routes API
![alt text](image.png)

## Tests frontend

- Tests unitaires frontend avec Jest : `npm run test` dans le conteneur frontend
- Tests d’intégration manuels via jest
  
![alt text](image-1.png)

## Déploiement

- La CI/CD est configurée via GitHub Actions pour construire et pousser les images Docker à chaque push / PR sur la branche `main` ou `develop`.

![alt text](image-2.png)

## Contributeurs

- <kenne-tapiemene.darryl-randolph@epitech.eu>
- <eren.varli@epitech.eu>
- <flavien.patriarca@epitech.eu>

## Contexte projet

- Si le porjet serait à être maintenu ou étendu, les prochaines étapes seraient :
- `amelioration UI/UX`
- `ajout de nouveau KPIs`
