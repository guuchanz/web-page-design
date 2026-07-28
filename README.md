# เว็บไซต์องค์กร — Organization Website

Bilingual (ไทย / English) organization website built with **Next.js 16 (App Router)**,
**Tailwind CSS v4** and the **Prompt** typeface. Every asset is served from this
repository — the running site makes **no request to any external host**.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /th
npm run build && npm start
npm run lint
```

`/` redirects to `/th` or `/en` based on the browser's `Accept-Language`, then every
URL carries its locale prefix.

---

## What is on the page

| Region | Behaviour |
| --- | --- |
| **Utility bar** | Phone, email, office hours, social icons, TH/EN switch. Collapses on scroll. |
| **Masthead** | Logo left, **centred menu**, search + CTA + burger right. Sticky, blurred, gold hairline. |
| **Full-width dropdown** | Each parent opens an edge-to-edge panel: 3 link columns + a promoted feature card. Opens on hover *and* on keyboard focus, closes on `Esc`, outside click, or navigation. |
| **Mobile drawer** | Slide-in panel with search, accordion sub-menus, contact block, socials, language switch. Focus-trapped, `Esc` to close, background scroll locked. |
| **Hero slider** | 3 slides, cross-fade + Ken Burns, autoplay with visible progress, pause/prev/next, swipe, arrow keys, pauses on hover and focus. |
| **About + stats** | Two-column intro with an overlapping credential card, then four counters that animate on first view. |
| **Services** | Six icon cards with a hover lift and an expanding accent wash. |
| **News + notices** | Featured story, a 2×2 grid of stories, and a sticky notice rail with typed badges. Thai dates render in the **Buddhist era**. |
| **Gallery** | Dense mosaic with wide/tall tiles, captions on hover. |
| **Partners** | Seamless CSS marquee, paused on hover, edge-masked. |
| **CTA + footer** | Gradient CTA band; four-column footer with contact block, newsletter and legal bar. |
| **Back to top** | Appears past 600 px. |

Every menu link resolves — `src/app/[lang]/[...slug]/page.tsx` renders a breadcrumbed
placeholder page for routes whose content has not been written yet.

---

## Offline / self-contained by design

| Concern | How it is handled |
| --- | --- |
| **Fonts** | Prompt 300–700 downloaded as `.woff2` into `public/fonts` (15 files, 284 KB) across the thai / latin / latin-ext subsets. `src/app/fonts.css` declares the `@font-face` rules with their `unicode-range`, so a Thai page never downloads Latin-only files. The four above-the-fold subsets are preloaded in the layout. |
| **Icons** | No icon library. `src/components/ui/Icon.tsx` holds every glyph as inline SVG (UI, contact, section and social marks). |
| **Images** | No stock photos, no CDN. All artwork is generated SVG in `public/images` — regenerate with `npm run assets:images`. |
| **JS libraries** | No carousel, animation or UI library. The slider, counters, reveals, marquee and dropdowns are local React and CSS. |
| **Network** | `next.config.ts` declares no `remotePatterns`. The only external URLs in the markup are the social profile links in the header and footer. |

To swap in real fonts, artwork or logos, replace the files in `public/` — no code change needed.

---

## Design system

Defined once in `src/app/globals.css` under `@theme`:

- **Royal blue** `brand-50…950` — the institutional voice; `brand-700` for actions, `brand-950` for dark surfaces.
- **Thai red** `accent-600` — used sparingly: active menu underline, the "new" badge, the featured category chip.
- **Ceremonial gold** `gold-400/500` — hairline rules, hero accents, footer highlights.
- **Type**: Prompt only, 300–700. Body line-height is `1.75` because Thai ascenders and tone marks need more vertical room than Latin.
- **Motion**: one easing curve (`--ease-out-soft`), and a global `prefers-reduced-motion` rule that collapses every animation and disables slider autoplay.

Breakpoints are Tailwind defaults; the desktop menu appears at `lg` (1024 px) and the
drawer takes over below it.

---

## Accessibility

Skip link, landmark regions, labelled controls, `aria-expanded` / `aria-haspopup` on
menu triggers, `inert` on closed dropdown panels, focus trapping in the drawer,
`aria-roledescription="carousel"` with per-slide labels, visible `:focus-visible` rings,
and full keyboard operation of both the menu and the slider.

---

## Structure

```
src/
├── app/[lang]/
│   ├── layout.tsx          # root layout: <html lang>, font preloads, header/footer
│   ├── page.tsx            # home page composition
│   └── [...slug]/page.tsx  # breadcrumbed placeholder for every inner route
├── components/
│   ├── sections/           # Hero, About, Services, News, Gallery, CallToAction
│   ├── site/               # Header, MegaPanel, MobileNav, Footer, LanguageSwitch, …
│   └── ui/                 # Icon, Reveal, Counter, SectionHeading
├── lib/
│   ├── i18n.ts             # Locale type, localeHref(), swapLocaleInPath()
│   ├── dictionary.ts       # UI chrome copy
│   ├── nav.ts              # menu tree + mega-menu content
│   ├── data.ts             # slides, stats, services, news, notices, gallery, partners
│   ├── site.ts             # organization identity, contact details, social links
│   ├── format.ts           # Buddhist-era / Gregorian date formatting
│   └── breadcrumbs.ts      # path → breadcrumb trail
└── proxy.ts                # locale negotiation + redirect (Next 16 proxy convention)
```

### Editing content

- **Organization name, address, socials** → `src/lib/site.ts`
- **Menu structure and dropdown panels** → `src/lib/nav.ts`
- **Home page content** → `src/lib/data.ts`
- **Buttons, labels, form copy** → `src/lib/dictionary.ts`

All copy is a `{ th, en }` pair, so a missing translation is a TypeScript error rather
than a silent fallback. Adding a third language means extending `locales` in
`src/lib/i18n.ts` and letting the compiler point at every string that needs it.

---

## Not yet built

The newsletter form is front-end only (it shows its success state without sending
anything), the header search button has no results page behind it, and inner pages
render the placeholder described above. Those are the natural next steps once a CMS or
backend is chosen.
