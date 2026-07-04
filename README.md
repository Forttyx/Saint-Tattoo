# All Saints Tattoo Salon

Web tetovacího studia All Saints Tattoo Salon (Plzeň). Statická React/Vite aplikace bez backendu.

## Lokální vývoj

```sh
npm install
npm run dev
```

Aplikace poběží na `http://localhost:8080`.

## Build

```sh
npm run build
```

Výstup se generuje do složky `dist/`.

## Deploy na Cloudflare Pages

Projekt je připraven pro nasazení na **Cloudflare Pages** jako čistě statická SPA – žádný backend, žádné externí služby.

Nastavení v Cloudflare Pages:

- **Framework preset:** None (Vite)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `20` (proměnná prostředí `NODE_VERSION=20`)

SPA fallback (deep-linky jako `/portfolio/…`, `/o-nas`, `/kontakt` musí fungovat i po refreshi) je zajištěn souborem `public/_redirects` s pravidlem `/* /index.html 200`, které Cloudflare Pages automaticky zpracuje. Základní bezpečnostní a cache hlavičky jsou v `public/_headers`.

## Technologie

- Vite + React + TypeScript
- Tailwind CSS + shadcn/ui
- React Router (`BrowserRouter`)
