# Navitus Chemicals — website rebuild

Frontend-only rebuild of [navituschemicals.co.in](https://navituschemicals.co.in/) as a fast,
animated Next.js site. Copy is kept word for word from the live site; only design and motion change.
See [CONTENT-NOTES.md](CONTENT-NOTES.md) for removed spam injections, preserved typos, asset
substitutions and the missing product rows.

## Stack

- Next.js 16 (App Router, TypeScript) with Cache Components enabled
- Tailwind CSS v4
- GSAP + ScrollTrigger + `@gsap/react` (the only animation library)
- `next/font` (Manrope for headings, Inter for body) and `next/image`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all routes prerender statically)
npm run start    # serve the production build
npm run lint
npm run typecheck
```

## Routes

| Route | Status in milestone 1 |
| --- | --- |
| `/` | Home — complete |
| `/company-profile`, `/our-team`, `/certification`, `/why-us`, `/our-quality`, `/career`, `/contact-us` | Title-only routes |
| `/our-product` | Title-only route (body held until product rows 11–28 are supplied) |

Legacy `.html` URLs (all nine pages) return a permanent (308) redirect to the matching route; see
`next.config.ts`.

## Structure

```
content/                 plain-text copies of each live page, word for word
src/content/             typed copy, nav, contact and footer data; 10 verified product rows
src/lib/gsap.ts          client-only GSAP + ScrollTrigger registration
src/components/          Header (top bar, sticky nav, About Us dropdown, mobile menu),
                         Footer, Hero, WelcomeStrip, Categories, AboutSection,
                         VisionMission, Achievements (CountUp), PageHeader, Reveal, icons
src/app/                 layout, Home page and the eight title-only routes
public/images/           self-hosted assets from the live site (+ self-hosted vision/goal/mission photos)
screenshots/             verification captures at 375 / 768 / 1024 / 1440 px
```

## Design tokens

| Token | Value |
| --- | --- |
| Navy | `#0F172A` |
| Slate | `#334155` |
| Accent blue | `#0369A1` |
| Background | `#F8FAFC` |
| Headings | Manrope |
| Body | Inter |

Defined once in `src/app/globals.css` and exposed as Tailwind v4 utilities (`navy`, `slate`,
`accent`, `canvas`, `surface`, `line`, `ink`, `muted`, `font-heading`).

## Motion

- **Hero**: a single entrance timeline (bar, headline, sub-line, CTA fade + rise 24 px, 0.55 s each,
  staggered 0.12 s, `power2.out`; background image settles from scale 1.06).
- **Scroll reveals**: `Reveal` fades + rises 16–20 px over 0.5 s (`power2.out`) once per element;
  category cards stagger 0.07 s (0.45 s each).
- **Count-up**: achievement figures count to 100+, 25+ and 30+ when scrolled into view.
- **Hover states**: slight lift on cards, icon tile colour shift, arrow nudge, background-photo zoom.
- Only `transform`, `opacity` and (for the counters) text are animated; no bounce, pinning, smooth
  scroll-jacking or heavy parallax.
- **`prefers-reduced-motion: reduce`**: every GSAP tween is wrapped in `gsap.matchMedia()` with
  `(prefers-reduced-motion: no-preference)`, so no animation is created at all and content stays put.
- **Without JavaScript**: server HTML contains all content, visible and un-animated (animations use
  `gsap.from`, so nothing is hidden unless JS runs).
- Every effect lives in `useGSAP()` for automatic cleanup and is scoped to its section.

## Milestone status

Milestone 1 is complete: setup, design tokens, header with accessible About Us dropdown and mobile
menu, footer, the full Home page, title-only routes for the other eight pages, and legacy URL
redirects. The remaining eight page bodies (including the Product table, which needs rows 11–28
from the site owner) are milestone 2.
