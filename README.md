# Time Manager

## Présentation

**Time Manager** est une application web de gestion du temps de travail permettant le suivi des employés et l’analyse de KPI managériaux via des tableaux de bord interactifs.

Projet académoique dans le cadre du cursus -**T-DEV-700** à **Epitech Lyon**.
Temps donnée : 3 mois pour une équipe de 3 personnes.

---

## Objectifs du projet

L’objectif de **Time Manager** est de proposer une solution permettant :

### Employés

- Enregistrer leurs heures d’arrivée et de départ
- Consulter un récapitulatif de leur temps de travail
- Gérer leur compte utilisateur

### Managers

- Gérer les équipes et leurs membres
- Consulter des statistiques globales
- Analyser des indicateurs clés de performance (KPI)

Le projet vise également à démontrer :

- une séparation claire frontend / backend
- une gestion des rôles et des accès
- une architecture maintenable et scalable

---

## Stack Technique

### Frontend

- React + Vite + TypeScript (TSX)
- Design responsive
- Gestion des rôles (employé / manager)
- Tableaux de bord et rapports KPI

### Backend

- API REST
- Node.js
- Express
- Authentification via JWT

### Base de données

- MongoDB (NoSQL)

### Reverse proxy

- NGINX (port 8080)

---

## Conteneurisation & Infrastructure

Le projet est conteneurisé avec **Docker** afin d’assurer un environnement cohérent entre les développeurs.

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
  ![alt text](./Images/image.png)
  - Voici une autre capture de test run avec `Jest` dans le service backend
  <img width="1537" height="726" alt="image" src="https://github.com/user-attachments/assets/8db3e106-eb60-42f0-8706-12d1d5b05e8c" />


## Tests frontend

- Tests unitaires frontend avec Jest : `npm run test` dans le conteneur frontend
- Tests d’intégration manuels via jest
- Pour run les test faire `npm run test` à la racine du projet

![alt text](./Images/image-1.png)

## Déploiement

- La CI/CD est configurée via GitHub Actions pour construire et pousser les images Docker à chaque push / PR sur la branche `main` ou `develop`.

![alt text](./Images/image-3.png)
![alt text](./Images/image-4.png)
![alt text](./Images/image-2.png)

## Evolution du projet

- Si le projet serait à être maintenu ou étendu, les prochaines étapes seraient :
- `amelioration UI/UX`
- `ajout de nouveau KPIs`

## Justification des choix techniques

- **Node.js + Express** : pile légère et maîtrisée par l'équipe, grand écosystème de middlewares, itération rapide en TypeScript. Compromis : mono‑thread, on scale avec plusieurs instances derrière nginx.
- **React + Vite** : démarrage rapides pour itérer sur l'UI, composants réutilisables pour les dashboards et la gestion des rôles.
- **MongoDB Atlas** : modèle documentaire souple (users/teams/clocks) et disponibilité gérée comme avec les backups.

## Architecture

frontend (React) ⇄ nginx (reverse proxy) ⇄ backend (Express/Node) ⇄ MongoDB Atlas

- nginx sert le frontend et proxy `/api/*` vers le backend.
- Auth : le backend émet un JWT dans un cookie `HttpOnly` (`token`), lu automatiquement par le navigateur sur les routes protégées.
  

## Persistence de données

**1. Entité Utilisateur (User)**

Chaque Utilisateur possède un rôle unique parmi trois choix exclusifs : Admin, Manager ou Employé.

**Hiérarchie** : Si l'utilisateur est un Employé, il est rattaché à un Manager.

**Intégrité** : Ce lien est défini par un managerID (clé étrangère) pour éviter toute confusion ou doublon entre des managers portant le même nom. Le nom du manager est conservé à titre informatif (dénormalisation).


**2. Entité Équipe (Team)**

**Chaque Manager** est responsable d'une et une seule Équipe.
**Une Équipe** est identifiée de manière unique par un teamID.
**Composition** : Une équipe regroupe un ou plusieurs Utilisateurs.


**3. Entité Pointage (Clock)**

Un Utilisateur peut générer un ou plusieurs Clocks (enregistrements de temps).

Chaque Clock possède son propre ID unique.

Traçabilité : Chaque pointage est strictement lié à un userID, ce qui permet de distinguer précisément quel utilisateur est associé à quel enregistrement.


![alt text](./Images/Tableau.png)

**Visualisation de la BD**

![alt text](./Images/SchemaBD.png)

## Exemple de données

**Admin**

![alt text](./Images/AdminData.png)

**Manager**

![alt text](./Images/ManagerData.png)

**Employé**

![alt text](./Images/EmployeeData.png)

**Team**

![alt text](./Images/TeamData.png)

**Clock**

![alt text](./Images/ClockData.png)

L'attribution d'un identifiant unique à chaque utilisateur garantit l’intégrité du système et prévient tout risque de collision de données ou de confusion.

---




## Contributeurs

- <kenne-tapiemene.darryl-randolph@epitech.eu>
- <eren.varli@epitech.eu>
- <flavien.patriarca@epitech.eu>
  
