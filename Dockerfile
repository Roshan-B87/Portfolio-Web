# Stage 1: build the static site
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Stage 2: serve only the built files (small, non-root)
FROM nginxinc/nginx-unprivileged:stable-alpine-slim
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
