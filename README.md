# wt-corporate-3d

Web Tattva foundation template for the **Corporate, Industrial & B2B** family in the **3D Interactive** style. Demo: a fictional machine-tool manufacturer in Rajkot ("Vajra Machine Tools").

Signature moment: a 3D machine in the hero that **opens into an exploded view as you scroll**, with a numbered parts legend that follows along. It is built in code with React Three Fiber, loads only after the first interaction, and falls back to a static poster under `lite`, reduced motion, data saver or no WebGL.

| Desktop | Mobile (360–390px) | Exploded view |
| --- | --- | --- |
| ![Home page on desktop](docs/screenshots/desktop.png) | ![Home page on a phone](docs/screenshots/mobile.png) | ![Hero model in exploded view](docs/screenshots/exploded-view.png) |

## What's inside

- **Pages:** Home, About (story, timeline, leadership), Products, Product detail (spec table, brochure download, RFQ link), Industries, Infrastructure, Quality & Certifications, Clients (logo wall, case studies), Careers (openings + apply dialog with CV upload), Request a Quote (RFQ with drag-and-drop file upload), Contact (offices and plants), FAQ, legal pages, 404.
- **Family blocks:** spec tables, downloadable brochure cards, certification badges, animated stats, global presence map, client logo wall.
- **Theme:** 3 colour presets (`steel`, `forest`, `ember`) and 2 font pairings (`industrial`, `technical`), light and dark mode.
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

## Performance (Lighthouse 12, mobile, local static build)

Home 83–87, product pages 87, contact 86, RFQ 82; `features.lite`: 87–89. Accessibility and Best Practices 100. three.js never loads during first paint.

## Adapting it

Read [CLAUDE.md](CLAUDE.md): niches it suits, how to switch preset and fonts, every section and its props, the JSON files to edit, and how to change the 3D model. Media credits are in [docs/CREDITS.md](docs/CREDITS.md); image regeneration prompts in [images.md](images.md).
