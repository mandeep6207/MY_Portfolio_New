# Mandeep Kumar — Portfolio

React + Vite + TypeScript portfolio with prerendered routes, Three.js effects,
Framer Motion, GSAP, contact delivery, and English/German content.

## Commands

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

The production build is written to `dist/`.

## Vercel

Import the GitHub repository in Vercel. `vercel.json` supplies the framework,
build command, output directory, route rewrites, redirects, and cache headers.

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm ci`

Serverless API handlers are in `api/health.js` and `api/contact.js`.

## Environment variables

Required for contact form delivery:

- `USESEND_API_KEY`
- `USESEND_BASE_URL`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`
- `CONTACT_FROM_NAME`

Copy `.env.example` for local reference. Never place secrets in `VITE_*`
variables or frontend source.

## Docker

```bash
docker compose up --build
```
