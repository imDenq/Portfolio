# syntax=docker/dockerfile:1.7

# ---------- build ----------
FROM node:20-alpine AS build
WORKDIR /app

# install deps with cache-friendly layer
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund

# copy sources and build static assets
COPY . .
RUN npm run build

# ---------- runtime ----------
FROM nginx:1.27-alpine AS runtime

# SPA-friendly nginx config (history API fallback, gzip, cache headers)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# static build output
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# default CMD from nginx image is fine: nginx -g 'daemon off;'
