# ⏱️ Time Manager

**Time Manager** est une application web de gestion du temps de travail permettant le suivi des employés et l’analyse de KPI managériaux via des tableaux de bord interactifs.

Ce projet met en œuvre une architecture **full-stack moderne**, des principes de **sécurité**, de **conteneurisation** et d’**automatisation CI/CD**.

---

## 📌 Objectifs du projet

L’objectif de **Time Manager** est de proposer une solution permettant :

### 👤 Employés
- Enregistrer leurs heures d’arrivée et de départ
- Consulter un récapitulatif de leur temps de travail
- Gérer leur compte utilisateur

### 👔 Managers
- Gérer les équipes et leurs membres
- Consulter des statistiques globales
- Analyser des indicateurs clés de performance (KPI)

Le projet vise également à démontrer :
- une séparation claire frontend / backend
- une gestion des rôles et des accès
- une architecture maintenable et scalable

---

## 🏗️ Architecture générale

Architecture **full-stack découplée** :

### Backend
- API REST
- Node.js
- Express
- Authentification via JWT
- Base de données : MongoDB
- Tests unitaires et d’intégration sur les routes principales

### Frontend
- React avec TypeScript (TSX)
- Design responsive
- Gestion des rôles (employé / manager)
- Tableaux de bord et rapports KPI

Frontend (React + TypeScript)
|
| HTTP / JSON
|
Backend (API REST - Express)
|
|
MongoDB

---

## 🧰 Stack technique

### 🎨 Frontend — React & TypeScript

- **React**
  - Architecture par composants
  - Virtual DOM pour un rendu performant
- **TypeScript**
  - Typage statique pour réduire les erreurs
  - Meilleure lisibilité et maintenabilité
- **Responsive design**
- **Gestion des rôles**
  - Interface adaptée selon le profil utilisateur

📌 *React a été choisi pour sa popularité, sa pérennité sur le marché et sa large communauté.*

---

### ⚙️ Backend — Node.js & Express

- API REST
- **Express**
  - Framework léger
  - Architecture simple et lisible
- **Authentification JWT**
  - Sécurisation des routes
  - Gestion stateless des sessions
- **Tests unitaires et d’intégration**
  - Validation des endpoints principaux

---

### 🗄️ Base de données — MongoDB (NoSQL)

MongoDB a été choisi pour les raisons suivantes :
- Structure orientée documents
- Schéma flexible et évolutif
- Bonne intégration avec Node.js

#### Justification NoSQL vs SQL
Dans le cadre de ce projet :
- les données peuvent évoluer rapidement
- la flexibilité prime sur les relations complexes
- MongoDB permet un développement rapide et adaptable

---

## 🐳 Conteneurisation & Infrastructure

Le projet est conteneurisé avec **Docker** afin d’assurer un environnement cohérent entre les développeurs.

### Services
- `frontend`
- `backend`
- `database` (MongoDB)
- `nginx` (reverse proxy)

---

## 🚀 Déploiement 


### Principe
- Build du frontend React
- Déploiement des conteneurs Docker
- Utilisation de **NGINX** comme reverse proxy
- Sécurisation des communications (HTTPS)



👨‍💻 Auteurs

Eren Varli
Flavien Patriarca
Darryl Kenne