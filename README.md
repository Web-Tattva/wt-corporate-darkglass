# wt-corporate-darkglass

Web Tattva foundation template for the **Corporate, Industrial & B2B** family in the **Dark Premium Glass** style. Demo: a fictional software company in Pune ("Nexora Cloudworks": cloud ERP, HRMS, field-service app, managed cloud and a 24x7 SOC).

Signature moment: a **dark glass SaaS-style layout with glow accents**. The hero is a glowing headline above a glass "product window" (KPIs, chart, live activity feed) built in HTML/CSS from JSON, so it re-skins for any niche. An ambient Framer Motion glow loads only after the first interaction and is off under `lite`, reduced motion and data saver.

| Desktop | Mobile (360px) | Key interaction: book a demo with file upload |
| --- | --- | --- |
| ![Home page on desktop, dark glass hero with dashboard window](docs/screenshots/desktop-home.png) | ![Home page on a 360px phone](docs/screenshots/mobile-home.png) | ![RFQ form with an attached PDF and consent checked](docs/screenshots/interaction-rfq-upload.png) |

## What's inside

- **Pages:** Home, About (story, timeline, leadership), Solutions (products index), Solution detail (spec table, brochure download, demo/RFQ link), Industries, Infrastructure (offices and data centres), Security & Certifications, Clients (logo wall, case studies), Careers (openings + apply dialog with CV upload), Book a demo / Request a Quote (drag-and-drop file upload), Contact (multiple offices), FAQ, legal pages, 404.
- **Family blocks:** spec tables, downloadable brochure cards, certification badges, animated stats, global presence map, client logo wall.
- **Style:** glass cards and panels with luminous borders, glow accents, gradient headline accent, grid backdrop, pill buttons. Blur only from 768px and never on fixed or sticky elements.
- **Theme:** 3 colour presets (`indigo`, `emerald`, `amber`) and 2 font pairings (`technical`, `industrial`), dark first with a light mode.
- **Content-driven:** every word and list is in `content/*.json` and `data/*.json`, validated by zod (`pnpm validate`). Sections are reordered per page in `content/site.json`.
- **Static export**, frontend only: forms return mock references until `forms.endpoint` is set.

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # validate content + lint + typecheck
pnpm build      # static export to out/
pnpm preview    # serve out/
```

## Performance (Lighthouse 12, mobile, `--disable-gpu`, local static build, median of 3)

| Page | Default | `features.lite` |
| --- | --- | --- |
| Home | 93 | 91 |
| Solution detail | 89 | 92 (1 run) |
| Book a demo (RFQ) | 85 | 88 |

Accessibility and Best Practices 100, CLS 0. SEO 66–69 only because the demo is `noindex`. Details in [CLAUDE.md](CLAUDE.md#measured-performance-lighthouse-12-mobile-simulated-throttling---disable-gpu-local-static-build).

## Adapting it

Read [CLAUDE.md](CLAUDE.md): niches it suits, how to switch preset and fonts, the glass utilities, the hero showcase JSON, every section and its props, and the JSON files to edit. Media credits are in [docs/CREDITS.md](docs/CREDITS.md); image regeneration prompts in [images.md](images.md).
