#/ Image officielle Node.js
FROM node

#/ Définir le répertoire de travail à l'intérieur du conteneur
WORKDIR /app

#/ Copier d'abord le fichier package.json dans le cache de docker
COPY package.json /app

#/ Installer les dépendances définies dans package.json
RUN npm install

#/ Copier le reste des fichiers de l'application dans le conteneur
COPY . /app

#/ Lancer le script de build présent dans package.json
RUN npm run build

#/ Commande par défaut pour démarrer l'application
CMD ["npm", "start"]