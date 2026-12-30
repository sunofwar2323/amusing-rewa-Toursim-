# Amusing Rewa Travels website

Next.js (App Router), TypeScript, GSAP ScrollTrigger, Lenis and Three.js. Every page is prerendered.

```bash
npm install
npm run dev      # http://localhost:3000, watches Details/ and Image/
npm run build
npm start
npm run i18n     # lists text that has no translation yet
npm test         # browser and accessibility checks against the running site
```

## Where things come from

The original folders are only ever read.

| Source | Becomes |
| --- | --- |
| `../Details/*.md`, `content/*.md` | `src/content/generated/*.json` (`scripts/content.mjs`) |
| `../Image/**` | `public/media/*.webp` and `media.json` (`scripts/images.mjs`) |
| `content/images/**` | Free-licence photos for places with none in `../Image`, credited on `/photo-credits` |
| Logo, browser icon and the picture beside "Our story" | `../Image/logo/logo.png`, then `npm run logo` |
| Satellite picture under the maps | `public/maps/bhutan.webp` (`npm run satellite`; credit required, see the script) |
| Map outline and contour art | `map.json`, `public/contours-*.svg` (`npm run geo`) |

Generated files are kept in the project, so it also builds on a server that has no `Details/` or `Image/` folder.

- **New photo of a place:** save it as `Image/destinations/<place>.jpg`, for example `haa.jpg`. It is picked up by name and replaces the free-licence photo and its credit. Then update its description in `src/lib/media.ts`.
- **Another free-licence photo:** put it in `content/images/destinations/` and add its photographer, licence and source to `content/images/credits.json`.
- **New photo in general:** it appears in the gallery. Give it a description in `src/lib/media.ts`.
- **Photos on the About pages:** save each one in `public/images/about/` under the name shown on its placeholder. Paths, shapes and descriptions are all in `src/content/about-images.ts`.
- **Key partners:** names, links and where each logo came from are in `src/content/partners.ts`; the logos are in `public/partners/`.
- **Company details:** see [content/README.md](content/README.md).
- **Which photo leads, short lines, grouping:** `src/content/curation.ts`. Facts stay in `Details/`.

## Code

| Folder | Holds |
| --- | --- |
| `src/app/[lang]` | Pages, one set for every language |
| `src/app` | Enquiry endpoint, sitemap, robots |
| `src/i18n` | Languages and translations |
| `src/components/site` | Header, footer, heroes, FAQ, forms |
| `src/components/home`, `journey`, `place` | Sections by subject |
| `src/components/three` | Prayer flags and photo ring, loaded only when needed |
| `src/components/motion` | Smooth scroll, reveals, parallax |
| `src/styles` | `base` (colours, type), `site` (shared), `home`, `pages` |

All motion stops for visitors who ask their device for reduced motion.

## Languages

English, Simplified Chinese (`/zh`) and Japanese (`/ja`). English has no prefix, so its addresses never change. The selector keeps visitors on the same page.

`src/i18n/zh.json` and `ja.json` pair each English text with its translation. Correct a translation there. Anything without a translation shows in English.

- **After changing text in `Details/` or the code:** run `npm run i18n`. It writes what is missing to `src/i18n/missing.json`. Add those lines to the language files.
- **New language:** add a line to `src/i18n/locales.ts`, create `src/i18n/<code>.json` (start with `{}`), import it in `src/i18n/server.ts`, then run `npm run i18n` to get the list to translate. For a script that Archivo does not cover, add a font line in `src/styles/languages.css`. A right-to-left language also needs `dir="rtl"` and a layout check.
- **Placeholders** such as `{n}` must stay as they are.

The translations were written by Claude. A native speaker should review them before launch, first the visa, fee and health pages.

## Before going live

Copy `.env.example` to `.env.local` and set the values. Until `NEXT_PUBLIC_SITE_URL` is set, search engines are told not to index the site. Until `RESEND_API_KEY` (or `ENQUIRY_WEBHOOK_URL`) is set, the enquiry form tells visitors that nothing was sent.

## Content rules

- No package prices. Prices of other companies found in `Details/` are filtered out; every journey says "on request".
- Government fees are shown with the date they were checked.
- 2027 festival dates are labelled tentative.
- Missing company details are marked "To be supplied". `NEXT_PUBLIC_SHOW_PENDING=false` hides the notes.
