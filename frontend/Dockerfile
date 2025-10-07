FROM node:20-alpine
WORKDIR /app
COPY package.json .
RUN npm install
RUN npm i -g serve
COPY . .
RUN npm run build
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
