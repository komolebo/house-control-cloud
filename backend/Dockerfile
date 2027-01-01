# Cloud back end. Build context: this folder.
FROM node:20-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
# nestjs-pino does not officially accept the pino-http version in use, hence the flag
RUN npm ci --legacy-peer-deps --no-audit --no-fund
COPY . .
RUN npm run build

FROM node:20-bookworm-slim
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
# The app writes migration files next to its compiled code when it starts
RUN mkdir -p dist/core/database/migrations dist/core/database/snapshots && chown -R node:node dist
USER node
EXPOSE 3000 3002
CMD ["node", "dist/main"]
