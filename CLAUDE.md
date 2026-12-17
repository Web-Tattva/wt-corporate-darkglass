# wt-corporate-darkglass: Corporate, Industrial & B2B, "Dark Premium Glass"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base) (conventions shared with wt-services-simple and wt-corporate-3d). It covers the "Corporate, Industrial & B2B" family in the "Dark Premium Glass" style: dark by default, translucent glass cards with luminous 1px borders, violet/cyan glow accents, a faint grid backdrop and pill-shaped controls.

Signature moment: a **dark glass SaaS-style layout with glow accents**. The home hero is a centred headline with one gradient phrase above a glass "product window" (a live-looking dashboard with KPIs, a bar chart and an activity feed). It is plain HTML/CSS built from JSON, so it is crisp at every size, costs no image bytes and re-skins for any niche (a plant's OEE board, a fleet tracker, a warehouse dashboard...). Behind it, an ambient glow (two drifting orbs and a light sweep, Framer Motion) loads after the first interaction.

The demo is a fictional software company ("Nexora Cloudworks", Baner, Pune, INR prices): cloud ERP, HRMS, field-service app, managed cloud, a 24x7 SOC and custom development. Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, `public/brochures/` and the theme tokens.

Frontend only. Forms ("Book a demo"/RFQ with file upload, job application, contact) are UI-only with mock responses (see `src/lib/forms.ts`). Files are validated in the browser and only their name, size and type are "sent". A backend will replace the data layer later.

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Niches this template suits

The 32 categories this template seeds: companies that sell **products, capacity, platforms or projects to other businesses**, where the buyer checks specifications, certifications, infrastructure and references before asking for a quote or a demo. The dark glass look suits brands that want to feel modern and technical:

- Technology: **software companies** (demo), IT service providers, cloud and hosting providers.
- Construction and engineering: construction companies, civil contractors, building material suppliers, structural consultants, architects and engineering consultants.
- Manufacturers: machinery, industrial equipment, fabrication, steel, plastics, chemicals, pharmaceuticals, food processing, packaging, textiles and garments, furniture, electrical equipment, signboards, renewable energy and solar panels.
- Logistics and services: logistics and transport companies, storage and warehousing, security agencies, waste management, B2B suppliers and service providers.
- Agri-industry: poultry farms, fisheries (products = produce, infrastructure = farms and cold chain).

What to rename per niche: "Solutions" (demo) can become "Products", "Services" or "Projects" (nav + `pages.products` + `blocks.products`), "Infrastructure" can be "Plants", "Facilities", "Fleet" or "Data centres" (nav + `pages.infrastructure`), "Security" (the quality page) can be "Quality" or "Certifications", and the hero showcase should show a dashboard from the niche (see "The hero showcase"). For manufacturers and contractors, the `amber` preset and the `industrial` font pairing look less "SaaS".

Not a good fit: consumer shops with carts (use a store template), appointment businesses (clinic/salon templates) or local trades priced per visit (wt-services-simple).

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix, only where needed) · next/font · zod 4 · react-hook-form · **Framer Motion (`motion` 15, `LazyMotion` + `m`, hero glow only, lazy)** · Lenis (optional) · pnpm. Everything else is CSS (glass, hover glow, scroll reveals, count-up).

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from JSON:
   - `content/site.json`: business info (incl. GSTIN, CIN), contact, nav, footer, SEO, compliance, feature flags, theme preset, section copy (`blocks`), page copy and section order (`pages`, incl. the hero showcase), and UI microcopy (`ui`).
   - `content/legal.json`: legal page templates with `{{placeholders}}`.
   - `data/*.json`: lists (see "JSON files to edit" below).
   - If you need a new string, add it to the JSON **and** to the zod schema in `src/lib/schema.ts` (form schemas: `src/lib/form-schemas.ts`), then pass it in as a prop.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files and never `fetch` content. `data.ts` is server-only. Form submission is `submitForm({ kind, input }, endpoint)` in the client-safe `src/lib/forms.ts` (`kind`: `contact` | `rfq` | `apply`). Keep these functions async with stable return types: the backend will swap their bodies, not their signatures.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. Unknown keys are errors. When you add a field, update the schema, the JSON, and (if needed) `scripts/validate-content.ts`. `pnpm validate` must pass. It also checks cross references (product → category, industries, brochure; case studies, testimonials and FAQs → products), that every brochure PDF and image exists, internal links, that `hero.titleAccent` is part of `hero.title`, and that the showcase chart has one label per value.
4. **Keep the template generic within its family.** Nothing software-specific in components: ERP, cloud and SOC exist only in the JSON and images.
5. **Visual values live in `src/theme/tokens.ts`** (colours, presets, radius, shadow, spacing) and `src/theme/fonts.ts`. Do not hard-code colours in components; use the Tailwind utilities from `src/app/globals.css` (`bg-primary`, `bg-stage`, `text-stage-accent`, `bg-surface`, `border-glass-border`, `bg-glass`, `py-section`, `max-w-site`, `font-heading`) and the glass utilities below.
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes, no `next.config` redirects/rewrites/headers. Every dynamic route has `generateStaticParams` and `dynamicParams = false`. Metadata and file routes (`sitemap`, `robots`, `og.png`, `world-dots.svg`) use `export const dynamic = "force-static"`.
7. **Performance budget.** Lighthouse mobile performance 85+ (90+ with `features.lite`), and keep it there:
   - **No `backdrop-blur` / `backdrop-filter` on fixed or sticky elements** (header, cookie notice, mobile call bar, the sticky RFQ aside). They use an opaque or `/92` background instead. Glass blur is applied only by `.glass-card` / `.glass-panel`, only from 768px, and never under `html[data-lite]`: on phones the cards are a translucent fill without blur.
   - Framer Motion is **never** on the critical path. `<HeavyEffect effect="glow" trigger="interaction">` (`src/components/motion/heavy-effect.tsx`) server-renders a static glow poster and downloads `effects/ambient-glow.tsx` (plus `domAnimation`) only after the first scroll, touch, click or key press (or 2.5 s idle on mouse devices). It never loads under `features.lite`, `features.heroGlow: false`, `prefers-reduced-motion` or data saver. Do not import `motion` anywhere else.
   - Form validation is lazy: client forms import only types from `src/lib/form-schemas.ts`; `lazyZodResolver(kind)` (`src/lib/lazy-resolver.ts`) loads zod and the schema on first validation, and `UPLOAD_LIMITS` lives in the zod-free `src/lib/upload-limits.ts`. Importing a runtime value from `schema.ts` or `form-schemas.ts` into a client component puts all of zod (~40 KB gzip) back on the RFQ, careers and contact pages (cost: 2–3 Lighthouse points).
   - `<Reveal>` is a server `div` with a CSS scroll-driven animation (`animation-timeline: view()`), off under `lite` and reduced motion. Never put it on above-the-fold content (Lighthouse measures contrast mid-fade and fails it).
   - Large SVG data stays out of the HTML: the presence map's land dots are a static file (`/world-dots.svg`) painted through a CSS mask.
   - Backdrops are cheap: `.bg-grid-glow` is a 40px SVG tile plus two radial gradients on a `::before`. No `color-mix()`, no large repeating gradients (they cost ~1 s of raster on a throttled phone). Glow colours are precomputed alpha tokens (`glow-1`, `glow-2`).
   - Images are WebP (`pnpm images`). Map embeds and video load on click (`MapEmbed`, `YouTubeLite`).
   - Keep Radix and zod off pages that do not need them. Do not re-export client components from `src/components/primitives/index.ts`. Never export constants from a `"use client"` file for server code (they become `undefined`); shared constants go in `src/lib/paths.ts`.
   - Only the active font pairing is imported.
8. **Accessibility.** One `<h1>` per page (HeroSection or PageHeader). Icons are decorative unless given a `label`. Interactive elements are at least 40px tall. External links open in a new tab and include `ui.externalLinkSuffix`. `<dl>` contains only `div > dt + dd`. Spec tables are real `<table>`s with `<th scope>`. The hero showcase is a `<figure>` with an `aria-label` (`showcase.label`); its chart has an `sr-only` list of the values. Check text contrast on glass in **both** modes when you change a preset.
9. **Honest content.** Placeholder clients, case studies, certifications, testimonials, team and stats carry `"sample": true` and show a visible "Sample" badge. Sample reviews are never emitted as structured data, no AggregateRating is emitted, and Product JSON-LD has no offers or ratings. The showcase numbers are labelled sample data (`chart.caption`). Client logos are typographic wordmarks of fictional names: never put a real company's logo on a demo. `pnpm validate` blocks a live site (`demoBadge.enabled: false`) that still has sample items, example.com addresses or the sample phone number.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"indigo"` (default): violet primary + cyan glow. Software, IT, cloud, consultants, security agencies.
  - `"emerald"`: emerald + lime glow. Renewables, solar, agri, poultry, fisheries, food processing, waste management, pharma.
  - `"amber"`: molten amber + copper glow. Construction, steel, fabrication, machinery, logistics.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts`; each overrides the accent tokens (`primary`, `accent`, `ring`, `highlight`), the glow tokens (`glow-1`, `glow-2`, `glass-border-strong`, `hero-from`, `hero-to`), the dark **stage** band (`stage`, `stage-accent`) and the share-image colours, for light and dark mode. To add one, add its name to `COLOR_PRESET_NAMES` in `src/theme/presets.ts` and its overrides to `COLOR_PRESETS`, then check AA contrast for `primary-foreground` on `primary`, `stage-foreground` / `stage-accent` on `stage`, and muted text on `card`.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/technical` (default): Space Grotesk headings + Inter body. Software, IT, cloud, consultants.
  - `./font-pairings/industrial`: Archivo headings + IBM Plex Sans body. Manufacturing, construction, logistics.
  To add a pairing, copy one of those files. It is an import and not a site.json value on purpose: next/font preloads every font a module imports.
- **Mode:** the style is dark-first: `theme.defaultMode: "dark"`. `features.themeToggle` shows the light/dark switch; light mode is a frosted white version with the same glow accents. The stage bands (stats, CTA, RFQ aside) stay dark in both modes.

## Glass utilities (`src/app/globals.css`)

| Class | Use |
| --- | --- |
| `glass-card` | Default card: translucent `--card` fill, `--glass-border`, inset highlight; 12px blur from 768px (not under lite). |
| `glass-panel` | Larger surface (hero window, forms, map frame): `--glass` fill, 18px blur from 768px. |
| `glass-hover` | Hover/focus-within: stronger border + glow, 2px lift on hover devices. |
| `glow-ring` | Ring + soft glow (CTA band, RFQ aside, logo mark). |
| `text-glow` | Gradient text from `primary` to `stage-accent` (hero accent phrase, stat numbers). |
| `bg-grid-glow` | Grid tile + two radial glows (page headers, hero, stage bands). Needs a positioned parent; it sets `isolation`. |
| `hairline-glow` | 1px line that fades out at both ends. |

Never put `glass-card` / `glass-panel` on a fixed or sticky element (rule 7).

## The hero showcase

`content/site.json` → `pages.home.hero`:

- `eyebrow`, `title`, `titleAccent` (optional; must be a substring of `title`, rendered with `text-glow`), `subtitle`, `primaryCta`, `secondaryCta`, `highlights` (check-marked trust points).
- `showcase` (`heroShowcaseSchema`):
  - `label`: accessible name of the figure. `windowTitle`, `status`: window bar text and status pill.
  - `nav`: 1–6 `{ icon, label }` sidebar items (shown from 640px; the first is active).
  - `kpis`: 1–4 `{ label, value, delta?, trend?: "up" | "down" | "flat" }` (2 columns, 4 from 1280px; use an even count, `pnpm validate` warns otherwise). Keep labels short (≤ 14 characters).
  - `chart`: `{ title, caption?, labels[], values[] }`, values 0–100 (bar heights in %), same length as labels; the last bar is highlighted.
  - `feed`: `{ title, items: [{ title, meta, status: "ok" | "warn" | "info" }] }`, up to 4 (shown from 1024px).
  - `chips`: up to 2 `{ icon, label }` floating badges (shown from 1280px; the first sits centred on the top edge, the second bottom-right).

Re-skin ideas: plant OEE (KPIs: OEE, output, scrap, downtime), logistics control tower (trucks on route, on-time %, POD pending), warehouse (pick rate, dock slots), solar (kWh today, PR, uptime), construction (projects on schedule, RFIs, safety days). `features.heroGlow: false` keeps the static glow and drops the animated one.

## Sections

Every section is a component in `src/components/sections/` that takes data and copy as props; none reads data itself. Each page lists its sections, in order, in `content/site.json` → `pages.<page>.sections`. Reorder or remove keys there; `SectionList` (`sections/registry.tsx`) renders them and alternates default/surface backgrounds by position. Sections with no data render nothing.

All sections accept `SectionBaseProps`: `tone?: "default" | "surface"` and `id: string` (heading id for `aria-labelledby`). `SectionCopy` is `{ eyebrow?, title, subtitle? }` from `site.json` → `blocks.<key>`; the eyebrow renders as a glowing pill.

### Shared sections (allowed on every page)

Built with data by `sharedSections({ product?, showAll? })` in `registry.tsx`. On a product page, testimonials and FAQs filter to that product (falling back to the full list), and "products" excludes the current product.

| Key | Component | Props (besides tone, id) | Data |
| --- | --- | --- | --- |
| `trustBadges` | `TrustBadges` | `copy`, `badges` | `data/trust-badges.json` |
| `products` | `ProductsSection` → `ProductCard` | `copy`, `products`, `categories`, `learnMoreLabel`, `viewAll?` | `data/products.json` (featured), `data/categories.json` |
| `industries` | `IndustriesSection` | `copy`, `industries`, `viewAll?` | `data/industries.json` (featured) |
| `stats` | `StatsSection` (dark stage band, glass tiles, `AnimatedStat` count-up) | `copy`, `stats`, `locale`, `sampleLabel` | `data/stats.json` |
| `process` | `ProcessSteps` | `copy`, `steps` | `data/process.json` |
| `infrastructure` | `InfrastructureSection` | `copy`, `facilities`, `areaLabel`, `viewAll?` | `data/facilities.json` |
| `certifications` | `CertificationsSection` → `CertificationBadge` | `copy`, `certifications`, `labels`, `sampleLabel`, `compact?`, `viewAll?` | `data/certifications.json` |
| `clients` | `ClientsSection` → `ClientLogoWall` | `copy`, `clients`, `sampleLabel` | `data/clients.json` |
| `presence` | `PresenceSection` → `PresenceMap` (in a glass panel) | `copy`, `points`, `labels` | `data/presence.json` |
| `brochures` | `BrochuresSection` → `BrochureCard` | `copy`, `brochures`, `labels` | `data/brochures.json` (featured) |
| `testimonials` | `ReviewsSection` | `copy`, `reviews`, `limit?`, `sampleLabel`, `productNames` | `data/testimonials.json` |
| `leadership` | `TeamSection` | `copy`, `team`, `sampleLabel` | `data/team.json` |
| `faq` | `FaqSection` | `copy?`, `faqs`, `limit?`, `viewAll?` | `data/faqs.json` |
| `cta` | `CtaSection` (glowing stage band) | `copy` (title, subtitle, primary/secondary links), `externalLabel` | `site.json` → `blocks.cta` |

### Page-only sections

| Page (`pages.…`) | Keys | Component (props) |
| --- | --- | --- |
| `home` | `hero` | `HeroSection` (`hero`, `externalLabel`, `animateGlow`) → `HeroShowcase` (`showcase`) + `HeavyEffect effect="glow"` |
| `about` | `story`, `timeline`, `values` | `StorySection` (`story`), `TimelineSection` (`copy`, `milestones`), `ValuesSection` (`copy`, `items`) |
| `products` | `catalog` | `ProductCatalog` (`categories`, `products`, `labels`): products grouped by category with anchor chips |
| `products.detail` | `overview`, `specs`, `applications`, `brochure`, `related` | `ProductOverview` (`product`, `category`, `labels`, `rfqHref`), `SpecsSection` → `SpecTable`, `ChecklistSection` (`copy`, `items`), `BrochuresSection` (one brochure), `ProductsSection` (same category) |
| `industries` | `industryList` | `IndustryList` (`industries`, `products`, `labels`) |
| `infrastructure` | `facilityList`, `equipment` | `FacilityList` (`facilities`, `areaLabel`), `EquipmentSection` (`copy`, `equipment`, `labels`) |
| `quality` | `qualityIntro`, `certificationList` | `QualityIntro` (`paragraphs`, `points`, `image`), `CertificationsSection` (full badges) |
| `clients` | `clientWall`, `caseStudies` | `ClientsSection` (with industry), `CaseStudiesSection` (`copy`, `studies`, `productNames`, `sampleLabel`) |
| `careers` | `perks`, `openings` | `ValuesSection`, `OpeningsSection` (`copy`, `openings`, `labels`, apply form copy) → `JobApply` |
| `rfq` | `rfqForm` | `RfqSection` (`form`: RfqForm props, `aside` copy) → `RfqForm` |
| `faq` | `faqList` | `FaqSection` (all FAQs) |
| `contact` | `contactMain`, `offices`, `map` | `ContactMain` (`site`, `products`, `privacyHref`), `OfficesSection` (`copy`, `offices`, `labels`), `MapSection` (`copy`, `embed`) |

Current demo order:

- home = hero, trustBadges, products, stats, industries, process, certifications, presence, clients, testimonials, brochures, cta
- about = story, stats, timeline, values, leadership, cta
- products = catalog, brochures, cta; product detail = overview, specs, applications, brochure, testimonials, faq, related, cta
- industries = industryList, clients, cta · infrastructure = facilityList, equipment, certifications, cta
- quality = qualityIntro, certificationList, process, faq, cta · clients = clientWall, caseStudies, testimonials, presence, cta
- careers = perks, openings, cta · rfq = rfqForm, process, faq · faq = faqList, cta · contact = contactMain, offices, map

To add a section: build the component with props, add its key to `SHARED_SECTION_KEYS` or `PAGE_SECTION_KEYS` in `schema.ts`, add its copy to `blocks` (schema + JSON), and register a render function in `sharedSections()` or in the page.

### Family UI blocks (`src/components/features/`)

| Component | What it does | Props |
| --- | --- | --- |
| `SpecTable` | Accessible two-column spec table (`<table>`, `<th scope="row">`); rows with a `group` are split into titled blocks. | `specs`, `caption`, `labels`, `showCaption?` |
| `BrochureCard` | Downloadable PDF glass card: title, description, format, pages, size, `download` link. Files in `public/brochures/`. | `brochure`, `labels`, `headingLevel?` |
| `CertificationBadge` | Glowing seal-style certificate badge (standard, issuer, scope, valid until, number), compact variant for strips. | `certification`, `labels`, `sampleLabel`, `compact?` |
| `AnimatedStat` | Count-up number when scrolled into view (IntersectionObserver); final value server-rendered and in `sr-only`; static under `lite` and reduced motion. | `value`, `decimals?`, `prefix?`, `suffix?`, `locale`, `duration?` |
| `PresenceMap` | Dotted world map (Natural Earth mask from `/world-dots.svg`), markers by kind (headquarters, plant, office, dealer, export), dashed arcs from HQ, legend with counts. No tiles, no requests besides the mask. Kind labels are in `ui.presence` (demo: plant → "Delivery centre", warehouse → "Data centre"). | `points`, `labels` |
| `ClientLogoWall` | Grid of glass tiles with typographic client wordmarks (styles: serif, sans, mono, wide), optional industry line, Sample badges. Real logos only with the client's permission. | `clients`, `sampleLabel`, `showIndustry?` |
| `HeroShowcase` | Server-rendered glass dashboard window (see "The hero showcase"). | `showcase` |
| `RfqForm` | "Book a demo"/RFQ in three fieldsets (company, requirement, attachments) with drag-and-drop `FileField` (types, size and count checked in the browser). `?product=<slug>` preselects a product. Lazy zod validation. Mock reference `RFQ-XXXXX`. | `copy`, `upload`, `errors`, `products`, `privacy`, `endpoint`... |
| `JobApply` | "Apply now" button opening a native `<dialog>` with the application form and a one-file CV upload. Mock reference `JOB-XXXXX`. | `role`, `copy`, `upload`, `errors`, `privacy`, `endpoint`... |

Upload limits (types, max size, max files) are in `UPLOAD_LIMITS` in `src/lib/upload-limits.ts` (re-exported by `schema.ts`).

## Pages and routes

`/` · `/about/` · `/products/` · `/products/<slug>/` · `/industries/` · `/infrastructure/` · `/quality/` · `/clients/` · `/careers/` · `/rfq/` (`?product=<slug>` preselects) · `/faq/` · `/contact/` · `/legal/<slug>/` · 404 · `/sitemap.xml` · `/robots.txt` · `/og.png` · `/world-dots.svg`. Route paths stay the same when you rename pages in the nav ("Solutions" is `/products/`, "Security" is `/quality/`).

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business` (name, legal name, category, description, GSTIN, CIN, founding year), `contact`, `nav`, `footer`, `seo`, `theme.colorPreset` / `defaultMode`, `features` (`heroGlow`, `lite`...), `compliance`, `blocks` (section headings), `pages` (copy + section order; `home.hero` incl. `titleAccent` and `showcase`), `ui` labels (spec table, brochure, RFQ and apply forms, upload hints, presence kinds, office kinds) |
| `content/legal.json` | Usually unchanged; review wording for the niche |
| `data/categories.json` | Product/solution categories (slug, name, summary, icon) |
| `data/products.json` | Products/solutions: slug, model, title, category, summary, description, icon, image, highlights, `specs` (label, value, group?), applications, industries, price text?, lead time?, brochure slug?, featured, seo |
| `data/brochures.json` + `public/brochures/*.pdf` | Downloadable brochures (slug, title, description, file, size, pages, format, featured) |
| `data/industries.json` | Industries served: slug, name, icon, summary, image, points, featured |
| `data/certifications.json` | Certificates: standard, title, issuer, scope, number, valid until (`sample`) |
| `data/facilities.json`, `data/equipment.json` | Offices, plants or data centres (area, highlights, image) and equipment/stack list (name, capacity, count) |
| `data/clients.json`, `data/case-studies.json` | Client wordmarks and case studies (`sample`) |
| `data/timeline.json` | About page milestones (year, title, text) |
| `data/openings.json` | Job openings (slug, title, department, location, type, experience, summary, responsibilities, requirements) |
| `data/offices.json` | Offices/plants/data centres: name, kind, address, phone, email, hours, geo |
| `data/presence.json` | Map points (name, kind, lat/lng) |
| `data/team.json` | Leadership (`sample`) |
| `data/testimonials.json` | Client quotes with company and product (`sample`) |
| `data/faqs.json` | FAQs; `products` tags show them on product pages |
| `data/stats.json`, `data/trust-badges.json`, `data/process.json` | Numbers band, trust row, "how we work" steps |
| `public/images/`, `src/app/icon.svg` | Photos (WebP, ≤ ~200 KB) and favicon. Credit them in `docs/CREDITS.md`; prompts in `images.md`. Prefer cool, low-key photos that sit well on the dark theme |
| `src/theme/tokens.ts`, `src/theme/fonts.ts` | Only if the three presets and two pairings are not enough |

Icons are referenced by key; add missing lucide icons to `src/components/primitives/icon-names.ts` and `icon-registry.ts`. Set `business.category` (see `src/lib/seo/categories.ts`: `it-services` (demo), `manufacturer`, `industrial-supplier`, `logistics`, `warehousing`, `energy-company`, `contractor`, `consultant`...) so JSON-LD uses the right schema.org type.

## Map of the code

```
content/site.json          business + page copy/order + blocks + UI strings + flags + hero showcase
content/legal.json         privacy / terms templates ({{placeholders}})
data/*.json                products, categories, brochures, industries, certifications, facilities, equipment,
                           clients, case-studies, timeline, openings, offices, presence, team, testimonials,
                           faqs, stats, trust-badges, process
public/images/             WebP photos (credits in docs/CREDITS.md)
public/brochures/          PDF brochures
scripts/validate-content.ts  `pnpm validate`: schemas + cross-file checks (refs, files, links, images, samples)
src/lib/schema.ts          zod content schemas + types; SHARED_SECTION_KEYS / PAGE_SECTION_KEYS; re-exports form-schemas
src/lib/form-schemas.ts    contact / rfq / apply zod schemas (loaded lazily on the client)
src/lib/lazy-resolver.ts   lazyZodResolver(kind): react-hook-form resolver that imports zod on first validation
src/lib/upload-limits.ts   UPLOAD_LIMITS (zod-free, safe for client components)
src/lib/data.ts            data access layer, server-only
src/lib/forms.ts           client-safe submitForm({ kind: "contact" | "rfq" | "apply", input }, endpoint)
src/lib/routes.ts          static routes, productPath, rfqPath
src/lib/seo/               metadata, JSON-LD (Organization/LocalBusiness, Product, FAQ, breadcrumbs)
src/theme/                 tokens.ts (tokens + COLOR_PRESETS), presets.ts, fonts.ts + font-pairings/
src/app/globals.css        Tailwind theme mapping + glass utilities
src/components/sections/   all sections + registry.tsx (SectionList, sharedSections)
src/components/features/   hero showcase, spec table, brochure card, certification badge, animated stat,
                           presence map, client logo wall, RFQ form, job apply, contact form...
src/components/forms/      form fields incl. FileField (drag-and-drop upload UI)
src/components/motion/     Reveal (CSS), HeavyEffect + effects/ambient-glow.tsx (Framer Motion), MotionProvider
src/components/layout/     Header (full nav from xl, menu below), MobileMenu (Popover API), Footer
src/app/                   routes listed above
```

## Commands

```bash
pnpm dev          # local dev server
pnpm validate     # validate all content (runs before build)
pnpm check        # validate + lint + typecheck
pnpm build        # validate + static export to out/
pnpm preview      # serve out/ locally (after build)
pnpm images       # convert public/images/*.jpg|png to optimised WebP
```

Before you finish any change: `pnpm check && pnpm build` must pass. Test at 360px width with no console errors, in dark and light mode.

## Feature flags (content/site.json)

| Flag | Effect |
| --- | --- |
| `features.heroGlow` | Animated ambient glow behind the hero (static glow when false). |
| `features.lite` | No animated glow, no backdrop blur, no reveal animations, no count-up, no smooth scroll. Fastest site. |
| `features.smoothScroll` | Lenis smooth scrolling (off by default; ignored under `lite` or reduced motion). |
| `features.whatsappButton` | Floating WhatsApp button with `contact.whatsappMessage`. |
| `features.mobileCallBar` | Sticky Call + WhatsApp bar on phones (off in the demo: B2B buyers use the demo/RFQ form). |
| `features.themeToggle` | Light/dark switch. |
| `theme.colorPreset` | `indigo` / `emerald` / `amber`. |
| `theme.defaultMode` | `dark` (demo) or `light`. |
| `demoBadge.enabled` | Demo pill. **false = live client site** (stricter validation). |
| `compliance.cookieNotice`, `compliance.legalPages.*` | Cookie notice; which legal pages exist. |
| `seo.noindex` | Keep out of search engines (demos). |
| `forms.endpoint` | Empty = mock responses. An https URL = contact, RFQ and application forms POST JSON there (file metadata only). |

## Measured performance (Lighthouse 12, mobile, simulated throttling, `--disable-gpu`, local static build)

Medians of 3 runs on the final build: home **93** (94/89/93), RFQ **85** (85/84/90; 83–84 before lazy zod). Earlier build: product detail **89** (89/94/89). Single runs: contact 92 and 89, careers 86. With `features.lite` (final build): home **91** (88/94/91), product detail 92 (single run, earlier build), RFQ **88** (90/88/87; below the 90 target: what is left is the React/Next runtime and react-hook-form). FCP ≈ 1 s, LCP ≈ 2.6 s on home (the headline; the hero has no image), TBT 200–300 ms, CLS 0. Accessibility and Best Practices 100. SEO 66–69 only because the demo is `noindex`. Framer Motion is not loaded during the Lighthouse run (it waits for the first interaction). Scores vary ±4 between runs on the same build: compare medians.

## Making a client site from this template

1. Create the repo: `gh repo create Web-Tattva/<client> --template Web-Tattva/wt-corporate-darkglass --public --clone`, then `pnpm install`.
2. Replace `content/site.json`, `data/*.json`, images and brochures with the client's details (table above). Remove or replace every `"sample": true` item.
3. Re-skin the hero showcase for the niche ("The hero showcase") and pick a preset and font pairing.
4. Set `url`, `seo.noindex: false`, `demoBadge.enabled: false`, check `compliance`. Have the client review the legal text: it is a generic starting point, not legal advice.
5. `pnpm build` (validation refuses placeholders on a live site), then deploy `out/`.
