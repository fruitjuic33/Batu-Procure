# BatuProcure

Marketing site for BatuProcure — procurement and supply chain support,
Zambian-owned and based in Lusaka, working worldwide.
Live domain: https://batuprocure.com

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion
and Lenis smooth scrolling.

## Local development

Requires Node 24 (see `.nvmrc`) — or any Node `>=20.9`.

```bash
npm ci            # install exact versions from package-lock.json
npm run dev       # dev server on http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
PORT=3100 npm run start   # serve on a custom port
npm run lint
npm run typecheck
```

## Pages

| Route                     | Description                                  |
| ------------------------- | -------------------------------------------- |
| `/`                       | Home — hero, services accordion, process, FAQ |
| `/services`               | The six service areas in detail              |
| `/about`                  | Who we are, why BatuProcure, sectors         |
| `/contact`                | Enquiry form (opens WhatsApp pre-filled)     |
| `/legal/privacy-policy`   | Privacy policy                               |
| `/legal/terms-of-service` | Terms of service                             |

## Project structure

```
src/
  app/            Routes, layout, globals.css, fonts, sitemap/robots
  components/     Header, footer, reveal animations, sections, utilities
  lib/            Site content (data.ts), smooth-scroll helpers
public/images/    Optimised WebP images and logo assets
```

Content (services, FAQs, contact details) lives in `src/lib/data.ts` —
edit copy there rather than in the page components.

## Deployment (Vercel)

This repo is Vercel-ready — configuration lives in `vercel.json`
(Next.js framework detection, `npm ci` install, `npm run build`,
Frankfurt (`fra1`) function region, closest to Zambia with a Vercel region).

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com), **Add New → Project** and import the repo.
   No environment variables are required and no build settings need changing —
   Vercel reads `vercel.json` automatically.
3. Attach the `batuprocure.com` domain in Project Settings → Domains and
   point DNS at Vercel as instructed there.

Every push to `main` then deploys production automatically; pull requests
get preview deployments.

## Notes

- All pages are statically prerendered; images are served as AVIF/WebP via
  the Next.js image optimiser (configured in `next.config.ts`).
- The contact form opens WhatsApp with the enquiry pre-filled — no backend
  or email service is involved.
- Large raw image sources (`iMAGES/`, `Batu Logos/`, `procure.webp`) are
  local-only and git-ignored; optimised assets live in `public/images/`.
