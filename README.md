# Fluid Attacks — Next.js marketing site

Enterprise-style marketing shell: homepage cloned from **fluidattacks.com** patterns (typography, spacing, motion tokens) plus a **full internal route map** with SEO metadata, accessibility improvements, and production operations hooks.

## Stack

- **Next.js** 16 (App Router, static generation for `/` and all internal marketing paths)
- **React** 19
- **framer-motion** (hero + features only; code-split)
- **CSS Modules** + design tokens in `app/globals.css`
- **TypeScript** for `app/`, `lib/`, `middleware`, Playwright (`allowJs` keeps existing `.jsx` / `.js`)

## Prerequisites

- **Node.js** 20.9+ (Next.js 16 requirement)
- **npm** 10+

## Setup

```bash
npm install
```

### Homepage images

Raster and SVG assets live under `public/images/homepage/`. Populate them from the Framer CDN mirror:

```bash
npm run sync:homepage-images
```

Without synced images, `next/image` requests may 404 for some sections.

## Scripts

| Command | Purpose |
|--------|---------|
| `npm run dev` | Local dev with **Webpack** (stable HMR; avoids Turbopack panics on some Windows setups) |
| `npm run dev:turbo` | Dev with **Turbopack** (default Next 16 bundler) |
| `npm run build` | Production build (Turbopack) |
| `npm run build:webpack` | Production build with Webpack |
| `npm run start` | Serve `.next` after `build` |
| `npm run lint` | ESLint (core-web-vitals config) |
| `npm run clean` | Remove `.next` and `node_modules/.cache` |
| `npm run sync:homepage-images` | Download homepage binaries into `public/` |
| `npm run test:e2e` | Playwright smoke tests (starts dev server unless `CI`) |
| `npm run test:e2e:ui` | Playwright UI mode |

## Environment

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for `metadataBase`, `sitemap.xml`, `robots.txt`, and JSON-LD (no trailing slash). Example: `https://www.your-domain.com`. Defaults to `http://localhost:3000`. |

## Route architecture

- **`/`** — Full homepage (`app/page.tsx`): hero, marquee, features, audience tabs, trial, testimonials, bottom CTA, footer.
- **`app/[...slug]/page.tsx`** — Catch-all for **every internal path** listed in `lib/siteRoutes.ts` (nav + footer + shells). `dynamicParams = false`: only those URLs exist; anything else returns **404**.
- **`/search`** — Lightweight search entry (header search icon); links to help portal where appropriate.
- **`/log-in`** — Shell page with CTA to `https://app.fluidattacks.com/`.

Keep `lib/siteRoutes.ts` in sync when adding links in `data/siteHeader.js` or `data/marketingFooter.js`.

## SEO

- Root **`metadata`** (`app/layout.tsx`): `metadataBase`, default title/description, Open Graph, Twitter card, `robots` index/follow.
- Per-route **`generateMetadata`** for `[...slug]` with canonical URLs.
- **`app/robots.ts`** and **`app/sitemap.ts`** (Metadata Routes).
- **JSON-LD**: `Organization` + `WebSite` (+ `SearchAction`) in layout; **FAQPage** on `/plans` only (`lib/jsonLd.ts`).

## Security / headers

`middleware.ts` sets baseline headers: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control`. Extend with CSP when you have a nonce strategy.

Next.js 16 may log that the `middleware` file convention is moving toward **`proxy`**; when you adopt the stable proxy API, port this logic there and remove `middleware.ts`.

## Accessibility

- Skip link → `#main-content` (`app/layout.tsx` + `globals.css`).
- **Audience tabs**: WAI-ARIA tabs (`tablist` / `tab` / `tabpanel`), `aria-controls`, roving `tabIndex`, **Arrow / Home / End** keys.
- Search control is a real **`Link`** to `/search` (no dead control).

## Performance notes

- **`DynamicFeatures`** — lazy client chunk for the Framer-driven features grid.
- **`LogoMarquee`** — `unoptimized` images **in development only** to reduce dev CPU.
- **`next.config.mjs`** — `images.formats`: AVIF + WebP.

## Deployment

1. Set `NEXT_PUBLIC_SITE_URL` to the production origin.
2. `npm run sync:homepage-images` (or your asset pipeline).
3. `npm run build` (or `npm run build:webpack` if you rely on Webpack-only plugins).
4. `npm run start` or deploy to Vercel / Node host per Next.js hosting docs.

## Maintenance

- **Design tokens** — `app/globals.css` (single source of truth for colors, type scale, breakpoints).
- **Motion tokens** — `lib/fluidSiteMotion.js` (documented Framer-derived timings; edit with care).
- **Typed routes** — Optional `next.config` `typedRoutes`; internal paths should stay aligned with `lib/siteRoutes.ts`.

## License / branding

This repository is a **UI engineering clone** for development and learning. **Fluid Attacks** is a trademark of its owner; use official brand assets and copy only with permission.
