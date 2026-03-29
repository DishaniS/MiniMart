FROM node:18-alpine

# Step B: Working directory
WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY . .

EXPOSE 3002

CMD ["node", "index.js"]