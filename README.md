# Upasana-Retreat

Website for Upasana Retreat, built with Next.js (App Router), TypeScript, Tailwind CSS and Firebase.

## Requirements

- Node.js 20.9 or later

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Scripts

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the development server     |
| `npm run build`     | Create a production build        |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run the TypeScript compiler      |
| `npm run check`     | Lint and type-check              |

## Project structure

```
src/
  app/                 Routes, root layout, robots.ts, sitemap.ts
  components/
    common/            Site-wide: Header, Footer, SmoothScroll (Lenis)
    home/              Homepage: Loader, HeroSection + 3D HeroParticles, BookingSection, AboutSection, FinalCtaSection
    motion/            Reusable animation: Reveal, ClipReveal, ParallaxImage/useParallax, TiltCard (3D), SectionLabel
    layout/            ResponsivePageContainer, Spacer, Button
    seo/               JsonLd (structured data)
  config/site.ts       Site name and site URL (from env)
  lib/
    contact.ts         Phone, mobile, email, web — single source for footer and CTAs
    header.ts          Header content: logo, nav links, CTA
    footer.ts          Footer content: contact details, address (reuses header links)
    home.ts            Homepage content, one object per section
    booking.ts         Booking date and validation rules (pure functions)
    intro.ts           Homepage intro timings (loader -> header -> hero -> booking)
    smooth-scroll.ts   Shared Lenis handle (pause/resume scrolling)
    hooks/             Shared client hooks
    firebase/          Firebase config and lazy app initialisation
    utils/cn.ts        Class-name helper (tailwind-merge, configured for our tokens)
```

## Design tokens

All tokens are defined in [src/app/globals.css](src/app/globals.css) (Tailwind CSS v4 `@theme`).
Fonts load through `next/font` in [src/app/fonts.ts](src/app/fonts.ts).

| Group | Classes |
| --- | --- |
| Fonts | `font-display` (Playfair Display, used by h1–h4 by default), `font-sans` (Manrope, body default) |
| Brand colours | `forest`, `emerald`, `moss`, `ivory`, `sage`, `gold`, `charcoal`, `snow`, `ink` (e.g. `bg-forest`, `text-gold/60`) |
| Semantic colours | `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive` (each with `-foreground`), `border`, `input`, `ring` |
| Display sizes (fluid) | `text-display-xl` (48→132px), `text-display-lg` (38→76px), `text-display-md` (28→42px), `text-display-sm` (24→27px) |
| Labels | `eyebrow` (uppercase, wide tracking, 0.7rem), resize with `text-2xs` (10px) or `text-3xs` (9px) |
| Layout | `max-w-page` (88rem), `px-gutter` (20→56px), `py-section` / `h-section` (80→160px) |
| Effects | `shadow-soft`, `shadow-float`, `shadow-gold-glow`, `hairline`, `gold-rule`, `bg-hero-veil`, `bg-photo-veil`, `bg-card-veil`, `bg-forest-deep` |

Display sizes scale fluidly with the viewport, so they need no breakpoint classes. Breakpoints are
Tailwind's defaults: `sm` 640px, `md` 768px (tablet), `lg` 1024px (laptop), `xl` 1280px, `2xl` 1536px.
Prefer semantic colours (`bg-primary`) over brand colours (`bg-forest`) in components.

## Environment variables

See [.env.example](.env.example). `NEXT_PUBLIC_SITE_URL` drives `metadataBase`, `robots.txt` and
`sitemap.xml`. Firebase is initialised lazily via `getFirebaseApp()`, so the app builds and runs
without Firebase variables until a feature actually uses it.

## SEO notes

This project replaces an existing WordPress site. Before adding pages, match their URLs
(including trailing-slash behaviour), metadata, canonical URLs and robots rules to the existing
site so that indexed URLs keep their search ranking.
