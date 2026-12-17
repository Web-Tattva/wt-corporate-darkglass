# Image regeneration prompts (`public/images/`)

When adapting `wt-corporate-3d` to a new niche, replace these files (same names, or update the paths in `data/*.json` / `content/site.json`), keep them WebP, ≤ ~1600 px wide and ≤ ~200 KB, and record each new file in `docs/CREDITS.md`. `pnpm images` converts any `.jpg`/`.png` dropped into `public/images/` to WebP. Use Pexels or Unsplash photos, or generate with the prompts below.

- `product-cnc-turning.webp` (1200×900): "Close-up of a CNC lathe turning a steel part with coolant flowing, warm workshop light, shallow depth of field, no text, no logos."
- `product-vmc.webp` (1200×900): "Close-up of a vertical machining centre spindle cutting an aluminium block, inside the machine enclosure, cool industrial light, no text, no logos."
- `product-power-press.webp` (1200×900): "A large hydraulic or mechanical press with its bolster table on a clean factory floor, three-quarter view, no text, no logos."
- `product-laser-cutter.webp` (1200×900): "An industrial fiber laser cutting machine cutting sheet metal with bright sparks, factory setting, no text, no logos."
- `product-gearbox.webp` (1200×900): "Close-up of large industrial helical gears meshing, oily steel surfaces, moody light, no text, no logos."
- `product-conveyor.webp` (1200×900): "A belt conveyor line in an industrial plant carrying products, perspective along the belt, no text, no logos."
- `about-machine-shop.webp` (1600×1000): "Wide shot of a large, tidy machine shop with rows of machine tools and overhead cranes, daylight from roof lights, no people facing camera, no text."
- `facility-assembly-floor.webp` (1600×1000): "Factory assembly floor with machines being assembled, painted walkways, wide angle, no text, no logos."
- `facility-fabrication.webp` (1600×1000): "A welder in protective gear welding a steel frame, sparks flying, dark background, face not identifiable, no text."
- `facility-machining.webp` (1600×1000): "A metal cutting machine in operation in a machining bay, close-mid shot, industrial lighting, no text, no logos."
- `quality-measurement.webp` (1600×1000): "Quality inspector measuring a steel component with precision instruments, hands and tool in focus, no text."
- `industry-textile.webp` (1600×1000): "Textile machinery in an Indian spinning or weaving mill, rows of machines, no text, no logos."
- `industry-packaging.webp` (1600×1000): "Bottles moving on a packaging or filling line in a factory, motion and repetition, no text, no brand labels."
- `industry-steel.webp` (1600×1000): "Molten steel being poured in a foundry, glowing orange, dark surroundings, no text."
- `industry-renewables.webp` (1400×875): "Aerial view of rooftop solar panels in neat rows, bright daylight, no text, no logos."
- `industry-automotive.webp` (1600×1000): "A car engine on a stand in an automotive workshop, detailed metal parts, no text, no brand logos."
- `industry-warehousing.webp` (1600×1000): "Tall warehouse racks stacked with cartons, aisle perspective, no text, no brand labels."
- `careers-cnc-engineer.webp` (1600×1000): "An engineer in safety glasses operating a CNC machine control panel, factory background, natural expression, no text."
- `hero-machine-poster.webp` (900×751): not a photo. Render the 3D model and capture it: run `pnpm dev`, open `/`, wait for the model, then run `window.__wtCapturePoster()` in the browser console: it returns the frame as a transparent PNG data URL. Save it, convert it to WebP (`pnpm images`) and put it here. Update `pages.home.hero.model.poster` width/height in `content/site.json`.
