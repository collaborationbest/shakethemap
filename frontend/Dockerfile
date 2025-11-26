# Étape 1 : base Node
FROM node:22

# Dossier de travail
WORKDIR /app

# Copie des fichiers de dépendances
COPY package.json package-lock.json* ./

# Installation des dépendances
RUN npm install --force

# Copie du reste de l'app
COPY . .

# Exposition du port utilisé par Next.js
EXPOSE 3000

# Lancement du serveur de dev
CMD ["npm", "run", "dev"]
