#/ Utilise une version stable (alpine) de Node.js
FROM node:20-alpine

#/ Défini le répertoire de travail dans le conteneur
WORKDIR /app

#/ Copie le manifeste de dépendance dans le package.json
COPY package.json .

#/ Installe les dépendances avec une commande que docker utilisera (npm install)
RUN npm install
RUN npm i -g serve

#/ # Copier le reste et builder
COPY . .
RUN npm run build

#/ Expose le port sur lequel l'application s'exécute et démarre l'application
EXPOSE 8000

CMD [ "serve", "-s", "dist", "-l", "8000" ]

# ONLY FOR DEV MODE

#FROM node:18-alpine
#WORKDIR /app
#COPY package.json .
#RUN npm install
#COPY . .
#EXPOSE 8080
#CMD [ "npm", "run", "dev" ]
