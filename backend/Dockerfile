FROM node:22

# Set working directory
WORKDIR /app

# Install dependencies
COPY ./package*.json ./
RUN npm install

# Install nodemon globally if needed
RUN npm install -g nodemon

# Copy source
COPY . .

# Use development mode with hot-reload
CMD ["npm", "run", "dev"]