# wt-corporate-3d: Corporate, Industrial & B2B, "3D Interactive"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base) (conventions shared with wt-services-simple). It covers the "Corporate, Industrial & B2B" family in the "3D Interactive" style: a dark technical "stage" band with a blueprint grid, mono labels, spec tables, and a real-time 3D model.

Signature moment: a **3D machine in the hero that opens into an exploded view as you scroll** (desktop: the hero is 190vh with a sticky stage; every scroll step separates one part and highlights it in the numbered parts legend). A "Show exploded view" button does the same on touch screens and for keyboard users.

The demo is a fictional machine-tool maker ("Vajra Machine Tools", GIDC Metoda, Rajkot, INR prices). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, `public/brochures/` and the theme tokens.

Frontend only. Forms (RFQ with file upload, job application, contact) are UI-only with mock responses (see `src/lib/forms.ts`). Files are validated in the browser and only their name, size and type are "sent". A backend will replace the data layer later.

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Niches this template suits

Companies that sell **products, capacity or projects to other businesses**, where the buyer checks specifications, certifications, plant capacity and references before asking for a quotation:

- Manufacturers: machinery, industrial equipment, fabrication, steel, plastics, chemicals, pharmaceuticals, food processing, packaging, textiles and garments, furniture, electrical equipment, signboards, solar panels and renewable energy.
- Construction and engineering: construction companies, civil contractors, building material suppliers, structural consultants, architects and engineering consultants.
- Logistics and services: logistics and transport companies, storage and warehousing, security agencies, waste management, B2B suppliers and service providers.
- Technology: software companies, IT service providers, cloud and hosting providers (use `products` as solutions/plans and `infrastructure` as data centres).
- Agri-industry: poultry farms, fisheries (products = produce, infrastructure = farms and cold chain).

What to rename per niche: "Products" can become "Solutions", "Services" or "Projects" (nav + `pages.products` + `blocks.products`), "Infrastructure" can be "Facilities", "Fleet" or "Data centres", and the 3D model should show something from the niche (see "Changing the 3D model").

Not a good fit: consumer shops with carts (use a store template), appointment businesses (clinic/salon templates) or local trades priced per visit (wt-services-simple).

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix, only where needed) · next/font · zod 4 · react-hook-form · **React Three Fiber 9 + drei 10 + three.js** (hero only, lazy) · Lenis (optional) · pnpm. No other animation library: everything else is CSS.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from JSON:
   - `content/site.json`: business info (incl. GSTIN, CIN), contact, nav, footer, SEO, compliance, feature flags, theme preset, section copy (`blocks`), page copy and section order (`pages`, incl. the 3D model's parts and colours), and UI microcopy (`ui`).
   - `content/legal.json`: legal page templates with `{{placeholders}}`.
   - `data/*.json`: lists (see "JSON files to edit" below).
   - If you need a new string, add it to the JSON **and** to the zod schema in `src/lib/schema.ts`, then pass it in as a prop.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files and never `fetch` content. `data.ts` is server-only. Form submission is `submitForm({ kind, input }, endpoint)` in the client-safe `src/lib/forms.ts` (`kind`: `contact` | `rfq` | `apply`). Keep these functions async with stable return types: the backend will swap their bodies, not their signatures.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. Unknown keys are errors. When you add a field, update the schema, the JSON, and (if needed) `scripts/validate-content.ts`. `pnpm validate` must pass. It also checks cross references (product → category, industries, brochure; case studies, testimonials and FAQs → products), that every brochure PDF and image exists, and internal links.
4. **Keep the template generic within its family.** Nothing machine-tool-specific in components: machines exist only in the JSON, images and the 3D model's parts list.
5. **Visual values live in `src/theme/tokens.ts`** (colours, presets, radius, shadow, spacing) and `src/theme/fonts.ts`. Do not hard-code colours in components; use the Tailwind utilities from `src/app/globals.css` (`bg-primary`, `bg-stage`, `text-stage-accent`, `bg-surface`, `py-section`, `max-w-site`, `font-heading`, `bg-blueprint`...). The 3D model's material colours are content (`pages.home.hero.model.colors`) because they describe the product.
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes, no `next.config` redirects/rewrites/headers. Every dynamic route has `generateStaticParams` and `dynamicParams = false`. Metadata and file routes (`sitemap`, `robots`, `og.png`, `world-dots.svg`) use `export const dynamic = "force-static"`.
7. **Performance budget.** Lighthouse mobile performance 85+ (90+ with `features.lite`), and keep it there:
   - three.js (~250 KB gzip) is **never** on the critical path. `<HeavyEffect trigger="interaction">` (`src/components/motion/heavy-effect.tsx`) server-renders the poster image, and only downloads the 3D chunk after the first scroll, touch, click or key press (or 3.5 s idle on mouse devices). It never loads under `features.lite`, `features.hero3d: false`, `prefers-reduced-motion` or data saver: the poster is the fallback. The canvas stops rendering (`frameloop="never"`) when the hero is off-screen.
   - `<Reveal>` is a server `div` with a CSS scroll-driven animation (`animation-timeline: view()`), off under `lite` and reduced motion. Never put it on above-the-fold content (Lighthouse measures contrast mid-fade and fails it).
   - Large SVG data stays out of the HTML: the presence map's ~2,500 land dots are a static file (`/world-dots.svg`, built by `src/app/world-dots.svg/route.ts`) painted through a CSS mask. Inline, it cost ~66 KB per page (HTML + RSC payload) and ~25 Lighthouse points.
   - The blueprint grid (`.bg-blueprint`) is a 32px SVG tile. Two repeating 1px `linear-gradient`s looked the same but cost ~1 s of main-thread raster on a throttled phone.
   - No `backdrop-blur` on fixed/sticky elements. Images are WebP (`pnpm images`). Map embeds and video load on click (`MapEmbed`, `YouTubeLite`).
   - Keep Radix and zod off pages that do not need them. Do not re-export client components from `src/components/primitives/index.ts`. Never export constants from a `"use client"` file for server code (they become `undefined`); shared constants go in `src/lib/paths.ts`.
   - Only the active font pairing is imported.
8. **Accessibility.** One `<h1>` per page (HeroSection or PageHeader). Icons are decorative unless given a `label`. Interactive elements are at least 40px tall. External links open in a new tab and include `ui.externalLinkSuffix`. `<dl>` contains only `div > dt + dd`. Spec tables are real `<table>`s with `<th scope>`. The 3D canvas has an `aria-label`, and the parts legend is real text. The explode toggle is a button with `aria-pressed`.
9. **Honest content.** Placeholder clients, case studies, certifications, testimonials, team and stats carry `"sample": true` and show a visible "Sample" badge. Sample reviews are never emitted as structured data, no AggregateRating is emitted, and Product JSON-LD has no offers or ratings. Client logos are typographic wordmarks of fictional names: never put a real company's logo on a demo. `pnpm validate` blocks a live site (`demoBadge.enabled: false`) that still has sample items, example.com addresses or the sample phone number.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"steel"` (default): steel blue + safety amber. Machinery, engineering, IT, logistics.
  - `"forest"`: deep green + lime. Renewables, agri, food processing, waste management, packaging.
  - `"ember"`: brick red + warm brass. Steel, fabrication, construction, building materials.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts`; each overrides the accent tokens (`primary`, `ring`, `accent`...), the dark **stage** band (`stage`, `stage-foreground`, `stage-accent`) and the share-image colours. To add one, add its name to `COLOR_PRESET_NAMES` in `src/theme/presets.ts` and its overrides to `COLOR_PRESETS`, then check AA contrast for `primary-foreground` on `primary` and `stage-foreground` / `stage-accent` on `stage`. Change `pages.home.hero.model.colors` to match (body, accent, steel).
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/industrial` (default): Archivo headings + IBM Plex Sans body. Heavy industry, manufacturing.
  - `./font-pairings/technical`: Space Grotesk headings + Inter body. IT, software, renewables, consultants.
  To add a pairing, copy one of those files. It is an import and not a site.json value on purpose: next/font preloads every font a module imports.
- Dark mode: `features.themeToggle` shows the switch; `theme.defaultMode` sets the first mode. The stage band stays dark in both modes.

## Changing the 3D model

The model is code, not a file: `src/components/motion/effects/machine-3d.tsx` builds a helical gear unit from three.js primitives in six groups (base frame, housing, gear set, shafts, motor, cover). Each group has an exploded offset in `OFFSETS`; the explode amount comes from scroll progress (0–1) and is staggered per part.

- Light re-skin (most niches): change the six `parts` labels/details and the three `colors` in `site.json` → `pages.home.hero.model`, then re-capture the poster (see `images.md`).
- New object: keep the `Machine3d` props (`progress`, `colors`, `ariaLabel`, `onReady`) and the six-group structure, and replace the geometry inside each `ExplodedPart` (e.g. a building's floors, a server rack's units, a solar panel's layers). Or load a CC0 glTF (≤ 2 MB, Draco-compressed) with drei's `useGLTF` and put each named mesh in an `ExplodedPart`. Put the `.glb` in `public/models/` and credit it in `docs/CREDITS.md`.
- Always ship a poster: `pages.home.hero.model.poster` (WebP, ~900×750) is the LCP image, the lite-mode hero and the no-WebGL fallback.
- `features.hero3d: false` turns the 3D off and keeps the poster and parts legend.

## Sections

Every section is a component in `src/components/sections/` that takes data and copy as props; none reads data itself. Each page lists its sections, in order, in `content/site.json` → `pages.<page>.sections`. Reorder or remove keys there; `SectionList` (`sections/registry.tsx`) renders them and alternates white/surface backgrounds by position. Sections with no data render nothing.

All sections accept `SectionBaseProps`: `tone?: "default" | "surface"` and `id: string` (heading id for `aria-labelledby`). `SectionCopy` is `{ eyebrow?, title, subtitle? }` from `site.json` → `blocks.<key>`.

### Shared sections (allowed on every page)

Built with data by `sharedSections({ product?, showAll? })` in `registry.tsx`. On a product page, testimonials and FAQs filter to that product (falling back to the full list), and "products" excludes the current product.

| Key | Component | Props (besides tone, id) | Data |
| --- | --- | --- | --- |
| `trustBadges` | `TrustBadges` | `copy`, `badges` | `data/trust-badges.json` |
| `products` | `ProductsSection` → `ProductCard` | `copy`, `products`, `categories`, `learnMoreLabel`, `viewAll?` | `data/products.json` (featured), `data/categories.json` |
| `industries` | `IndustriesSection` | `copy`, `industries`, `viewAll?` | `data/industries.json` (featured) |
| `stats` | `StatsSection` (dark stage band, `AnimatedStat` count-up) | `copy`, `stats`, `locale`, `sampleLabel` | `data/stats.json` |
| `process` | `ProcessSteps` | `copy`, `steps` | `data/process.json` |
| `infrastructure` | `InfrastructureSection` | `copy`, `facilities`, `areaLabel`, `viewAll?` | `data/facilities.json` |
| `certifications` | `CertificationsSection` → `CertificationBadge` | `copy`, `certifications`, `labels`, `sampleLabel`, `compact?`, `viewAll?` | `data/certifications.json` |
| `clients` | `ClientsSection` → `ClientLogoWall` | `copy`, `clients`, `sampleLabel` | `data/clients.json` |
| `presence` | `PresenceSection` → `PresenceMap` | `copy`, `points`, `labels` | `data/presence.json` |
| `brochures` | `BrochuresSection` → `BrochureCard` | `copy`, `brochures`, `labels` | `data/brochures.json` (featured) |
| `testimonials` | `ReviewsSection` | `copy`, `reviews`, `limit?`, `sampleLabel`, `productNames` | `data/testimonials.json` |
| `leadership` | `TeamSection` | `copy`, `team`, `sampleLabel` | `data/team.json` |
| `faq` | `FaqSection` | `copy?`, `faqs`, `limit?`, `viewAll?` | `data/faqs.json` |
| `cta` | `CtaSection` (stage band) | `copy` (title, subtitle, primary/secondary links), `externalLabel` | `site.json` → `blocks.cta` |

### Page-only sections

| Page (`pages.…`) | Keys | Component (props) |
| --- | --- | --- |
| `home` | `hero` | `HeroSection` (`hero`, `labels`, `externalLabel`, `enable3d`) → `HeroMachineStage` |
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

Current demo order: home = hero, trustBadges, products, industries, stats, infrastructure, certifications, presence, clients, testimonials, brochures, cta.

To add a section: build the component with props, add its key to `SHARED_SECTION_KEYS` or `PAGE_SECTION_KEYS` in `schema.ts`, add its copy to `blocks` (schema + JSON), and register a render function in `sharedSections()` or in the page.

### Family UI blocks (`src/components/features/`)

| Component | What it does | Props |
| --- | --- | --- |
| `SpecTable` | Accessible two-column spec table (`<table>`, `<th scope="row">`); rows with a `group` are split into titled blocks. | `specs`, `caption`, `labels`, `showCaption?` |
| `BrochureCard` | Downloadable PDF card: title, description, format, pages, size, `download` link. Files in `public/brochures/`. | `brochure`, `labels`, `headingLevel?` |
| `CertificationBadge` | Seal-style certificate badge (standard, issuer, scope, valid until, number), compact variant for strips. | `certification`, `labels`, `sampleLabel`, `compact?` |
| `AnimatedStat` | Count-up number when scrolled into view (IntersectionObserver); final value server-rendered and in `sr-only`; static under `lite` and reduced motion. | `value`, `decimals?`, `prefix?`, `suffix?`, `locale`, `duration?` |
| `PresenceMap` | Dotted world map (Natural Earth mask from `/world-dots.svg`), markers by kind (headquarters, plant, office, dealer, export), dashed arcs from HQ, legend with counts. No tiles, no requests besides the mask. | `points`, `labels` |
| `ClientLogoWall` | Grid of typographic client wordmarks (styles: serif, sans, mono, wide), optional industry line, Sample badges. Real logos only with the client's permission. | `clients`, `sampleLabel`, `showIndustry?` |
| `HeroMachineStage` | Poster + lazy 3D model, scroll-driven explode, explode/assemble toggle, numbered parts legend that highlights each part as it separates. | `model`, `labels`, `enable3d` |
| `RfqForm` | RFQ in three fieldsets (company, requirement, attachments) with drag-and-drop `FileField` (types, size and count checked in the browser). `?product=<slug>` preselects a product. Mock reference `RFQ-XXXXX`. | `copy`, `upload`, `errors`, `products`, `privacy`, `endpoint`... |
| `JobApply` | "Apply now" button opening a native `<dialog>` with the application form and a one-file CV upload. Mock reference `JOB-XXXXX`. | `role`, `copy`, `upload`, `errors`, `privacy`, `endpoint`... |

Upload limits (types, max size, max files) are in `UPLOAD_LIMITS` in `src/lib/schema.ts`.

## Pages and routes

`/` · `/about/` · `/products/` · `/products/<slug>/` · `/industries/` · `/infrastructure/` · `/quality/` · `/clients/` · `/careers/` · `/rfq/` (`?product=<slug>` preselects) · `/faq/` · `/contact/` · `/legal/<slug>/` · 404 · `/sitemap.xml` · `/robots.txt` · `/og.png` · `/world-dots.svg`.

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business` (name, legal name, category, description, GSTIN, CIN, founding year), `contact`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features` (`hero3d`, `lite`...), `compliance`, `blocks` (section headings), `pages` (copy + section order; `home.hero.model` parts, colours and poster), `ui` labels (spec table, brochure, RFQ and apply forms, upload hints, presence kinds, office kinds) |
| `content/legal.json` | Usually unchanged; review wording for the niche |
| `data/categories.json` | Product categories (slug, name, summary, icon) |
| `data/products.json` | Products: slug, model, title, category, summary, description, icon, image, highlights, `specs` (label, value, group?), applications, industries, price text?, lead time?, brochure slug?, featured, seo |
| `data/brochures.json` + `public/brochures/*.pdf` | Downloadable brochures (slug, title, description, file, size, pages, format, featured) |
| `data/industries.json` | Industries served: slug, name, icon, summary, image, points, featured |
| `data/certifications.json` | Certificates: standard, title, issuer, scope, number, valid until (`sample`) |
| `data/facilities.json`, `data/equipment.json` | Plants/facilities (area, highlights, image) and equipment list (name, capacity, count) |
| `data/clients.json`, `data/case-studies.json` | Client wordmarks and case studies (`sample`) |
| `data/timeline.json` | About page milestones (year, title, text) |
| `data/openings.json` | Job openings (slug, title, department, location, type, experience, summary, responsibilities, requirements) |
| `data/offices.json` | Offices/plants/warehouses: name, kind, address, phone, email, hours, geo |
| `data/presence.json` | Map points (name, kind, lat/lng) |
| `data/team.json` | Leadership (`sample`) |
| `data/testimonials.json` | Client quotes with company and product (`sample`) |
| `data/faqs.json` | FAQs; `products` tags show them on product pages |
| `data/stats.json`, `data/trust-badges.json`, `data/process.json` | Numbers band, trust row, "how we work" steps |
| `public/images/`, `src/app/icon.svg` | Photos (WebP, ≤ ~200 KB) and favicon. Credit them in `docs/CREDITS.md`; prompts in `images.md` |
| `src/theme/tokens.ts`, `src/theme/fonts.ts` | Only if the three presets and two pairings are not enough |

Icons are referenced by key; add missing lucide icons to `src/components/primitives/icon-names.ts` and `icon-registry.ts`. Set `business.category` (see `src/lib/seo/categories.ts`: `manufacturer`, `industrial-supplier`, `logistics`, `warehousing`, `energy-company`...) so JSON-LD uses the right schema.org type.

## Map of the code

```
content/site.json          business + page copy/order + blocks + UI strings + flags + 3D model parts
content/legal.json         privacy / terms templates ({{placeholders}})
data/*.json                products, categories, brochures, industries, certifications, facilities, equipment,
                           clients, case-studies, timeline, openings, offices, presence, team, testimonials,
                           faqs, stats, trust-badges, process
public/images/             WebP photos + hero-machine-poster.webp
public/brochures/          PDF brochures
scripts/validate-content.ts  `pnpm validate`: schemas + cross-file checks (refs, files, links, images, samples)
src/lib/schema.ts          zod schemas + types; SHARED_SECTION_KEYS / PAGE_SECTION_KEYS; UPLOAD_LIMITS
src/lib/data.ts            data access layer, server-only
src/lib/forms.ts           client-safe submitForm({ kind: "contact" | "rfq" | "apply", input }, endpoint)
src/lib/routes.ts          static routes, productPath, rfqPath
src/lib/seo/               metadata, JSON-LD (Organization/LocalBusiness, Product, FAQ, breadcrumbs)
src/theme/                 tokens.ts (tokens + COLOR_PRESETS), presets.ts, fonts.ts + font-pairings/
src/components/sections/   all sections + registry.tsx (SectionList, sharedSections)
src/components/features/   spec table, brochure card, certification badge, animated stat, presence map,
                           client logo wall, hero machine stage, RFQ form, job apply, contact form...
src/components/forms/      form fields incl. FileField (drag-and-drop upload UI)
src/components/motion/     Reveal (CSS), HeavyEffect + effects/machine-3d.tsx, MotionProvider (lite flag)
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

Before you finish any change: `pnpm check && pnpm build` must pass. Test at 360px width with no console errors.

## Feature flags (content/site.json)

| Flag | Effect |
| --- | --- |
| `features.hero3d` | Lazy 3D model in the hero (poster only when false). |
| `features.lite` | No 3D, no reveal animations, no count-up, no smooth scroll. Fastest site. |
| `features.smoothScroll` | Lenis smooth scrolling (off by default; ignored under `lite` or reduced motion). |
| `features.whatsappButton` | Floating WhatsApp button with `contact.whatsappMessage`. |
| `features.mobileCallBar` | Sticky Call + WhatsApp bar on phones (off in the demo: B2B buyers use the RFQ). |
| `features.themeToggle` | Light/dark switch. |
| `theme.colorPreset` | `steel` / `forest` / `ember`. |
| `demoBadge.enabled` | Demo pill. **false = live client site** (stricter validation). |
| `compliance.cookieNotice`, `compliance.legalPages.*` | Cookie notice; which legal pages exist. |
| `seo.noindex` | Keep out of search engines (demos). |
| `forms.endpoint` | Empty = mock responses. An https URL = contact, RFQ and application forms POST JSON there (file metadata only). |

## Measured performance (Lighthouse 12, mobile, simulated throttling, local static build)

Home 83–87, product detail 87, products 87, contact 86, RFQ 82 (react-hook-form + zod + upload UI). With `features.lite`: home 87, product detail 89, RFQ 85. FCP ≈ 0.9–1.2 s, LCP ≈ 3.2–3.5 s (the hero poster / product photo), TBT 190–440 ms, CLS 0. Accessibility and Best Practices 100. SEO 66–69 only because the demo is `noindex`. three.js is not loaded during the Lighthouse run (it waits for the first interaction).

## Making a client site from this template

1. Create the repo: `gh repo create Web-Tattva/<client> --template Web-Tattva/wt-corporate-3d --public --clone`, then `pnpm install`.
2. Replace `content/site.json`, `data/*.json`, images and brochures with the client's details (table above). Remove or replace every `"sample": true` item.
3. Re-skin or replace the 3D model and re-capture the poster ("Changing the 3D model").
4. Set `url`, `seo.noindex: false`, `demoBadge.enabled: false`, check `compliance`. Have the client review the legal text: it is a generic starting point, not legal advice.
5. `pnpm build` (validation refuses placeholders on a live site), then deploy `out/`.
