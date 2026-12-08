FROM node:26.12.1-alpine3.24


WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

CMD [ "node", "app.js" ]