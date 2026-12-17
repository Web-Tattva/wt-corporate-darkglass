# Image regeneration prompts (`public/images/`)

When adapting `wt-corporate-darkglass` to a new niche, replace these files (same names, or update the paths in `data/*.json` / `content/site.json`), keep them WebP, ≤ ~1600 px wide and ≤ ~200 KB, and record each new file in `docs/CREDITS.md`. `pnpm images` converts any `.jpg`/`.png` dropped into `public/images/` to WebP. Use Pexels or Unsplash photos, or generate with the prompts below.

Style notes for this template: the site is dark with violet/cyan glow (indigo preset), so prefer photos with cool or low-key light, strong subjects and dark areas. Avoid bright white backgrounds and avoid any readable brand name, logo or licence plate.

- `about-team.webp` (1600×1000): "A small software team working together around a table with laptops in a bright modern office, candid, faces not the focus, no text, no logos."
- `quality-security.webp` (1600×1000): "A security and privacy dashboard on a screen showing status indicators and green checks, dark UI, close crop, no brand names, no text you can read."
- `product-erp.webp` (1200×900): "Business analytics graphs on a laptop screen in a dim room, glowing charts, shallow depth of field, no brand logos."
- `product-hrms.webp` (1200×900): "An HR or team meeting: people seated at a table listening to a colleague who is presenting, modern office, natural light, no text."
- `product-fieldops.webp` (1200×900): "A hand holding a smartphone showing a dashboard app with maps and status cards, outdoor background blurred, no brand logos."
- `product-cloud.webp` (1200×900): "Close-up of server racks and cooling fans in a data centre with blue and violet light, depth, no text, no logos."
- `product-soc.webp` (1200×900): "A laptop and a wide monitor showing code and logs on a dark desk, security operations mood, cool light, no brand logos."
- `product-custom-dev.webp` (1200×900): "Two developers working on code at monitors in a bright workspace, over-the-shoulder view, no readable text, no logos."
- `industry-manufacturing.webp` (1600×1000): "A clean factory production line with electrical equipment being assembled, wide angle, industrial light, no brand logos."
- `industry-pharma.webp` (1600×1000): "A technician in a lab coat and gloves operating pharmaceutical equipment in a clean room, no readable labels, no logos."
- `industry-logistics.webp` (1600×1000): "Aerial view of trucks driving on a highway, top-down, clean composition, no brand names on vehicles."
- `industry-distribution.webp` (1600×1000): "A large warehouse filled with pallets and racks, aisle perspective, soft daylight, no brand labels."
- `industry-bfsi.webp` (1600×1000): "A finance workspace with charts on screens and a calculator, cool tones, close crop, no brand logos or readable figures."
- `industry-healthcare.webp` (1600×1000): "A hospital corridor or clinic workstation with a clinician using a tablet, soft light, faces not identifiable, no logos."
- `facility-pune-hq.webp` (1600×1000): "A modern open-plan tech office with desks, plants and large windows, evening light, no people facing camera, no logos."
- `facility-nagpur.webp` (1600×1000): "A software delivery centre: rows of desks with monitors, people working, wide angle, no readable screens, no logos."
- `facility-datacentre.webp` (1600×1000): "A data centre aisle with server racks and cable management, symmetric perspective, blue light, no brand logos."

The hero has no image: it is the HTML dashboard in `pages.home.hero.showcase` (see CLAUDE.md, "The hero showcase").
