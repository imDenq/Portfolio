# Portfolio — Théo Kaszak

Portfolio personnel. React 18 + Vite 5, servi en prod par nginx via une image Docker
construite automatiquement en CI et publiée sur GitHub Container Registry.

## Stack

- **Front** : React 18, React Router 6, Vite 5
- **Runtime prod** : nginx 1.27 alpine (SPA fallback, gzip, cache headers)
- **CI** : GitHub Actions → `ghcr.io/imdenq/portfolio`

## Développement

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # bundle de prod dans ./dist
npm run preview    # preview du bundle
```

## Docker — local

```bash
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio
# → http://localhost:8080
```

## Déploiement VPS

Chaque push sur `main` déclenche le workflow `build-and-push` :

1. Build multi-stage (node:20 → nginx:alpine)
2. Push sur `ghcr.io/imdenq/portfolio:latest` + tag `sha-xxxxxxx`

Sur le VPS :

```bash
docker pull ghcr.io/imdenq/portfolio:latest
docker rm -f portfolio 2>/dev/null
docker run -d --name portfolio --restart=always -p 80:80 ghcr.io/imdenq/portfolio:latest
```

> Si l'image est privée, login d'abord avec un PAT `read:packages` :
> `echo "$PAT" | docker login ghcr.io -u imDenq --password-stdin`

## Structure

```
src/
  components/    # Nav, Footer, Terminal, ProjectRow, Reveal, Marquee, CommandPalette
  pages/         # Home, About, Work, ProjectDetail, CV, Skills
  data/          # projects.js
  styles/        # tokens.css (design system)
  context/       # ThemeContext
public/          # photo.jpg, favicons
Dockerfile
nginx.conf
.github/workflows/docker.yml
```
