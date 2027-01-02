# Cloud web app. Build context: the root of the repository, because the
# tablet-front package is listed in the package.json there.
FROM node:20-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
# With the development packages: the web app uses date-fns, which only they bring in
RUN npm ci --no-audit --no-fund
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend .
# The address is built into the page, so it must be one the browser can open
ARG BACKEND_API_URL=http://127.0.0.1:3000/
RUN printf 'BACKEND_API_URL=%s\n' "$BACKEND_API_URL" > .env && node scripts/build.js

FROM nginx:1.28
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/frontend/build /usr/share/nginx/html
EXPOSE 80
