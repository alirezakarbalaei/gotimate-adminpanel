FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY next.config.ts ./next.config.ts

CMD ["npm", "run", "dev"]
