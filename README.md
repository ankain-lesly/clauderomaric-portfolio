# Claude Romaric — Creative & Business Partner

This project is a modern portfolio and service website built with TanStack Router, TanStack React Start, React 19, Vite, and Tailwind CSS. It showcases the creative and strategic work of Claude Romaric, combining business planning, film production, screenwriting, and music counseling in a single digital experience.

## Project Overview

- **Framework:** React 19 + Vite
- **Routing:** TanStack Router with file-based route generation
- **Styling:** Tailwind CSS
- **PWA support:** Web manifest with generated favicon and icon assets
- **Hosting-ready:** static assets in `public/` and client-side route metadata configured in `src/routes/__root.tsx`

## What this app includes

- Home page with dual creative and business hero sections
- Portfolio, services, and booking routes (file-based routing via `src/routes/`)
- Global page metadata and structured Open Graph metadata
- PWA manifest and favicon registration for icons across platforms

## Person: Claude Romaric

Claude Romaric is presented as a comprehensive creative and business partner who blends cinematic vision with structural rigor.

- Services include business strategy, photo/video production, screenwriting, and music counseling
- Core positioning is creative work informed by financial and strategic planning
- The site emphasizes a bold, cinematic aesthetic with functional design

## Local Development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run preview
```

## PWA & Favicon Optimization

The manifest at `public/site.webmanifest` now includes:

- `android-chrome-192x192.png`
- `android-chrome-512x512.png`
- `favicon-32x32.png`
- `favicon-16x16.png`
- `apple-touch-icon.png`
- `favicon.ico`

These assets are served from the `public/` directory and referenced in the app head via `src/routes/__root.tsx`.

## Notes

- Ensure the root project includes an `index.html` entry file if Vite is used in single-page mode.
- If the app is mounted using `@tanstack/react-start` server-side rendering, the manifest still applies for client install behavior.
