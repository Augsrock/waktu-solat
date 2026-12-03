FROM node:26-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:26-slim
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY server.js package.json ./
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]
