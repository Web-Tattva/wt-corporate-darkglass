# Media credits

Every image is stored in the repo under `public/images/` (WebP, no hotlinking). Photos come from Pexels and are used under the [Pexels License](https://www.pexels.com/license/) (free to use, no attribution required; credited here anyway). No brand logos are used.

| File | Source | Author | Licence |
| --- | --- | --- | --- |
| `/images/product-cnc-turning.webp` | https://www.pexels.com/photo/a-water-washing-a-round-steel-machine-11951233/ | alex | Pexels License |
| `/images/product-vmc.webp` | https://www.pexels.com/photo/close-up-of-a-cnc-milling-machine-20607184/ | Daniel Smyth | Pexels License |
| `/images/product-power-press.webp` | https://www.pexels.com/photo/a-large-steel-press-with-a-large-table-18569742/ | J E | Pexels License |
| `/images/product-laser-cutter.webp` | https://www.pexels.com/photo/industrial-laser-cutter-in-factory-setting-29988963/ | Cemrecan Yurtman | Pexels License |
| `/images/product-gearbox.webp` | https://www.pexels.com/photo/intricate-machine-gears-in-industrial-setting-31742337/ | Andre | Pexels License |
| `/images/product-conveyor.webp` | https://www.pexels.com/photo/conveyer-belt-on-industrial-plant-11679684/ | Mark Stebnicki | Pexels License |
| `/images/about-machine-shop.webp` | https://www.pexels.com/photo/a-large-machine-shop-with-many-machines-and-tools-18569750/ | J E | Pexels License |
| `/images/facility-assembly-floor.webp` | https://www.pexels.com/photo/industrial-factory-floor-with-machinery-31352672/ | Mazhar Ulazhar | Pexels License |
| `/images/facility-fabrication.webp` | https://www.pexels.com/photo/industrial-worker-welding-metal-with-sparks-35919088/ | Jafar Gidado | Pexels License |
| `/images/facility-machining.webp` | https://www.pexels.com/photo/industrial-metal-cutting-machine-in-operation-36522038/ | Peter Xie | Pexels License |
| `/images/quality-measurement.webp` | https://www.pexels.com/photo/industrial-worker-measuring-steel-beam-width-36003961/ | Michael Orshan | Pexels License |
| `/images/industry-textile.webp` | https://www.pexels.com/photo/a-white-and-orange-industrial-machinery-8246479/ | Rajesh Kumar Verma | Pexels License |
| `/images/industry-packaging.webp` | https://www.pexels.com/photo/bottles-of-water-in-factory-18631424/ | Vladimir Srajber | Pexels License |
| `/images/industry-steel.webp` | https://www.pexels.com/photo/melted-steel-in-a-cast-iron-container-6804260/ | Bence Szemerey | Pexels License |
| `/images/industry-renewables.webp` | https://www.pexels.com/photo/an-aerial-shot-of-solar-panels-on-a-rooftop-8783541/ | RDNE Stock project | Pexels License |
| `/images/industry-automotive.webp` | https://www.pexels.com/photo/car-engine-in-a-workshop-18540320/ | Eduard Kovtoniuk | Pexels License |
| `/images/industry-warehousing.webp` | https://www.pexels.com/photo/stacked-boxes-in-a-warehouse-10834810/ | Ihsan Adityawarman | Pexels License |
| `/images/careers-cnc-engineer.webp` | https://www.pexels.com/photo/industrial-engineer-operating-cnc-machine-in-factory-32845661/ | Sergey Sergeev | Pexels License |
| `/images/hero-machine-poster.webp` | Rendered from the procedural 3D model in `src/components/motion/effects/machine-3d.tsx` | Web Tattva | CC0 / project asset |

## 3D model

The hero gear unit (`src/components/motion/effects/machine-3d.tsx`) is built in code from Three.js primitives with React Three Fiber and drei, lit by procedural `<Lightformer>` panels. No glTF, HDR or texture files are downloaded. The poster (`hero-machine-poster.webp`) is a capture of that model (dev only: with `pnpm dev`, `window.__wtCapturePoster()` in the browser console returns the current frame as a PNG data URL; convert it to WebP).

## Map data

`src/components/features/world-dots.ts` (served as `/world-dots.svg`) is derived from Natural Earth 1:110m land polygons (https://www.naturalearthdata.com/, `ne_110m_land` via github.com/nvkelso/natural-earth-vector). Natural Earth is public domain.

## Brochures

`public/brochures/*.pdf` are generated one-page placeholder PDFs made for this demo (CC0 / project asset). Replace them with the client's real brochures.

## Client logos

The client logo wall uses typographic wordmarks of fictional company names (`data/clients.json`, `sample: true`). No real brand logos are included.
