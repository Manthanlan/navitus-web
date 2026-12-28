# Content notes — Navitus Chemicals website rebuild

Source of truth: the live site at `https://navituschemicals.co.in/`, captured on **2026-12-27**.
All text is copied **word for word** from the live HTML, including typos. Plain-text copies of each
page are saved in [`content/`](content/); the typed data used by the app lives in
[`src/content/`](src/content/).

---

## 1. Injected / spam content removed

The live Home page's About paragraph contained two hidden spam anchors with inline
`position:absolute;top:-1999px` styles:

| Link target | Anchor text | Action |
| --- | --- | --- |
| `https://www.clonesrolex.com` | "Replique Rolex" | Link **and anchor text removed** |
| `https://www.replichediorologi.com` | "Replica Orologi" | Link **and anchor text removed** |

No other injected links were found on the nine pages. Third-party scripts and stylesheets the site
loaded (Tailwind CDN, Font Awesome, Swiper, Google Fonts "Teko", the inline menu/slider script)
were not carried over; their behaviour is rebuilt with project code (Tailwind CSS v4, inline SVG
icons, GSAP + ScrollTrigger, `next/font`).

## 2. Typos and quirks kept exactly as published

These are reproduced as-is in the new site, because the copy had to remain word for word:

| Page | Wording on the live site | Note |
| --- | --- | --- |
| Home | "Industry Achivements" | Missing "e" — kept as the section heading |
| Home | "Steriod" | In the hero sub-line ("Chemical Powder, Steriod & Industrial Chemical") |
| Home | "traditionally been Imported from other countries" | Capital "I" in *Imported* |
| Home | `"Make in India"` | Straight double quotes, not curly |
| Home | "state-of-the-art research and development centre" | British spelling *centre* kept |
| Home | "Plot no A-24/100 & 105" | Lowercase "no" vs "Plot No. D-19" in Registered Office |
| Home | "MIDC Umrer" | Locally used spelling of Umred — kept |
| Product table | "(2,7-Dichloro-9H-fluoren-4-yl) – Oxirane" | En dash (U+2013); live HTML had UTF-8 mojibake (`â€“`) |
| Product table | "Lumefentrine Intermediate" | Likely *Lumefantrine*; kept as published |
| Product table | "7-Ethyl trytophol" | Likely *tryptophol*; kept as published |
| Product table | "Etodolac starting Material" | Capital "M" kept |
| Product table | "4-n-butyl resorcinol" | Lowercase kept |
| Product table | "De-pigmenting agent used in Cosmetics" | Kept |
| Product table | "Surfactant used in Hand sanitizers." | Trailing full stop kept |
| Product table | "(BOC- nitro)" | Space after the hyphen kept |
| Product table | "Darunavir Intermediate", "Atazanavir Intermediate" | Kept |
| Product table | "2-Carboxy benzaldehyde" | Kept |
| Contact Us (milestone 2) | "( +91 ) - 9923798770" | Spaces inside brackets; header/footer use "(+91) - 9923798770" |

Copy of `content/our-quality.txt`: the live HTML stores mojibake (`standardâ€”it`, `todayâ€™s`,
`â€œâ€¦â€`). The text file records the intended characters (em dash, curly apostrophe/quotes) for
when that page is built in milestone 2.

## 3. Missing product rows 11–28 (blocker for the Product page)

The live Product page says **"Showing 1 to 10 of 28 entries"** with pagination buttons 1, 2, 3, but
its HTML contains only rows **1–10**. Rows 11–28 could not be recovered:

- the page's only inline script just lists the same 10 rows;
- common data endpoints (`products.json`, JS bundles, `wp-json`, alternate paths) return 404;
- the Wayback Machine has a single capture (`20260422021052`) with the same 10 rows;
- Common Crawl (CC-MAIN-2026-17) has the same capture; other indexes returned 404 / 504;
- `navituschemicals.com` is an unrelated parked domain; GitHub search returned nothing.

Per the decision taken after this was found:

- **the Product page is held for milestone 2** — `/our-product` is a title-only route in milestone 1;
- only the 10 verified rows are stored (`src/content/products.ts`, `content/our-product.txt`);
- **no rows were invented**.

Rows 11–28 are needed from the site owner before the Product page (table, pagination, search) can be built.

## 4. Wording differences between the live HTML and the attached docx summary

The attached `Navitus Chemicals Website Content.docx` is a summary, not the published copy, and
differs from the live HTML in places. The live HTML was used as the word-for-word source. Example:
the docx summary says the company aims to make intermediates "focusing on comparable or superior
quality at competitive prices", while the live HTML says "focusing on **delivering** comparable or
superior quality at competitive prices" — the live wording is used.

## 5. Design substitutions (no wording changed)

- **Fonts**: the live site used "Teko" for headings. The brief specifies **Manrope** (headings) and
  **Inter** (body), loaded with `next/font`.
- **Category artwork**: the six live category images (`AgroChemicals.webp`, `Pharmaceutical.webp`,
  `PaintInks.webp`, `DyesPigments.webp`, `Textile.webp`, `Construction.webp`) are flat single-colour
  squares with no artwork. They were replaced by six inline line icons drawn for this project. The
  original files remain in `public/images/` but are not used.
- **Hero** uses a Three.js molecule with a static fallback. The mixing intro replays when Home opens at the top, including reloads and browser history restores. It skips reduced motion, anchor links and restored scroll positions below the top.
- **Vision / Goals & Objectives / Mission**: the live auto-playing Swiper carousel is replaced by
  three always-visible cards, so nothing moves on its own and all three texts are readable at once.
- **Card background photos**: the live site hot-linked three Unsplash images. They were downloaded
  and are self-hosted as `public/images/vision.jpg`, `goals.jpg`, `mission.jpg` (same photos:
  Unsplash IDs `photo-1504384308090-c894fdcc538d`, `photo-1506784983877-45594efa4cbe`,
  `photo-1521737604893-d14cc237f11d`). They are generic stock photos, not Navitus premises —
  consider replacing them with real photographs in milestone 2.
- **"CONTACT US →" link on the welcome strip**: the arrow is an inline SVG icon (`aria-hidden`)
  next to the words "CONTACT US".
- **Top bar labels** retain the published words. On compact screens the labels are available to screen readers alongside the visible phone number and email.
- **Hero sub-line**: the live HTML marked it up as a second `<h1>`; the new page has a single `<h1>`
  and the sub-line as a paragraph with identical wording.
- **Logo in the footer**: placed on a white rounded tile so the orange/black logo stays legible on
  the navy footer. The header logo is unchanged.
- **Alt text**: the About illustration had no `alt` on the live site; a descriptive `alt` was added
  ("Illustration of laboratory glassware…"). The hero banner is decorative (`alt=""`).
- **Primary colour**: the live site used indigo/pink/orange accents; the new design uses the brief's
  navy `#0F172A`, slate `#334155`, accent blue `#0369A1` and background `#F8FAFC`.

## 6. Page titles and footer variants

- Live `<title>` tags were inconsistent: Home / Why Us / Our Product / Contact Us used
  "Navitus Chemicals"; Our Team and Certification both wrongly used "Directors - Navitus Chemicals";
  Company Profile used "Navitus Header"; Career used "Navitus Chemicals - Career"; Our Quality used
  "Our Quality - Navitus Chemicals".
- The new site uses "Navitus Chemicals" for Home and "`Page name` | Navitus Chemicals" for every
  other page.
- The live footer copyright line varies on inner pages (some omit "Powered by Roy Informatics Pvt.
  Ltd." and/or differ in year). The Home footer line is used site-wide:
  "Copyright © 2024 Navitus Chemicals Private Limited. Powered by Roy Informatics Pvt. Ltd."

## 7. Additions that are not visible page copy

Only accessibility affordances were added; no visible marketing copy was invented:

- a **"Skip to main content"** link, visible only when focused with the keyboard;
- screen-reader names / labels: "Open menu" / "Close menu" on the menu button, "Contact information"
  for the top bar, "Primary" / "Mobile" for the two navigation landmarks, "Product categories" and
  "Vision, goals and mission" for unnamed sections on the Home page.

## 8. Milestone 1 status per page

| Route | Live page | Milestone 1 |
| --- | --- | --- |
| `/` | Home (`index.html`) | Complete |
| `/company-profile` | Company Profile | Title-only (H1: "Company Profile") |
| `/our-team` | Our Team | Title-only (H1: "Our Team") |
| `/certification` | Certification | Title-only (H1: "Certification") |
| `/why-us` | Why Us | Title-only (H1: "Why Us") |
| `/our-quality` | Our Quality | Title-only (H1: "OUR QUALITY") |
| `/our-product` | Our Product | Title-only (H1: "Our Product"); body held until rows 11–28 arrive |
| `/career` | Career | Title-only (H1: "CAREER WITH US") |
| `/contact-us` | Contact Us | Title-only (H1: "Contact Us") |

Old `.html` URLs permanently redirect (HTTP 308) to the new routes, e.g. `/index.html` → `/`,
`/company-profile.html` → `/company-profile`, and so on for all nine pages (`next.config.ts`).
