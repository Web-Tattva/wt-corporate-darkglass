# Media credits

Every image is stored in the repo under `public/images/` (WebP, no hotlinking, 17 files, about 1443 KB in total). Photos come from Unsplash and are used under the [Unsplash License](https://unsplash.com/license) (free to use, no attribution required; credited here anyway). Only free-licence photos were used (no Unsplash+). No recognisable brand logos are shown.

| File | Source | Author | Licence | Size |
| --- | --- | --- | --- | --- |
| `/images/about-team.webp` | https://unsplash.com/photos/a-group-of-people-sitting-around-a-table-with-laptops-rtD_lcsN6_U | Lyubomyr Reverchuk | Unsplash License | 1600×1000, 74 KB |
| `/images/quality-security.webp` | https://unsplash.com/photos/a-security-and-privacy-dashboard-with-its-status--nBClEqKKVM | Zulfugar Karimov | Unsplash License | 1600×1000, 39 KB |
| `/images/product-erp.webp` | https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00 | Luke Chesser | Unsplash License | 1200×900, 45 KB |
| `/images/product-hrms.webp` | https://unsplash.com/photos/people-sitting-at-the-table-looking-to-another-person-standing-in-front-of-them-Uz8THWPXwhI | Smartworks Coworking | Unsplash License | 1200×900, 72 KB |
| `/images/product-fieldops.webp` | https://unsplash.com/photos/smartphone-displaying-environmental-data-dashboard-sScmok4Iq1o | Balázs Kétyi | Unsplash License | 1200×900, 50 KB |
| `/images/product-cloud.webp` | https://unsplash.com/photos/close-up-of-server-cooling-fans-in-a-vibrant-data-center-iZe21DzHnUg | Winston Chen | Unsplash License | 1200×900, 132 KB |
| `/images/product-soc.webp` | https://unsplash.com/photos/laptop-and-monitor-displaying-code-workspace-BMnhuwFYr7w | Joshua Aragon | Unsplash License | 1200×900, 102 KB |
| `/images/product-custom-dev.webp` | https://unsplash.com/photos/people-coding-at-monitors-in-workspace-Im_cQ6hQo10 | Compagnons | Unsplash License | 1200×900, 37 KB |
| `/images/industry-manufacturing.webp` | https://unsplash.com/photos/a-line-of-electrical-equipment-in-a-factory-ERXFD4jLpJc | Homa Appliances | Unsplash License | 1600×1000, 136 KB |
| `/images/industry-pharma.webp` | https://unsplash.com/photos/a-person-in-a-lab-coat-and-gloves-working-on-a-machine-y6zGvWKU6sE | Mina Rad | Unsplash License | 1600×1000, 30 KB |
| `/images/industry-logistics.webp` | https://unsplash.com/photos/an-aerial-view-of-two-trucks-driving-down-a-highway-lZZ_yiDelrA | Bernd 📷 Dittrich | Unsplash License | 1600×1000, 150 KB |
| `/images/industry-distribution.webp` | https://unsplash.com/photos/a-large-warehouse-filled-with-lots-of-pallets-OnbSOhz0oig | AFINIS Group ® - AFINIS GASKET® Production | Unsplash License | 1600×1000, 133 KB |
| `/images/industry-bfsi.webp` | https://unsplash.com/photos/a-stack-of-indian-bank-notes-sitting-on-top-of-each-other-6wQk58rM5yo | rupixen | Unsplash License | 1600×1000, 144 KB |
| `/images/industry-healthcare.webp` | https://unsplash.com/photos/empty-hospital-corridor-with-benches-and-doors-Pk-KuizxQv8 | Tasha Kostyuk | Unsplash License | 1600×1000, 45 KB |
| `/images/facility-pune-hq.webp` | https://unsplash.com/photos/clear-glass-building-interior-during-daytime-aKij95Mmus8 | LYCS Architecture | Unsplash License | 1600×1000, 95 KB |
| `/images/facility-nagpur.webp` | https://unsplash.com/photos/office-workspace-with-rows-of-desks-Ugnm0F4e00U | Petr | Unsplash License | 1600×1000, 82 KB |
| `/images/facility-datacentre.webp` | https://unsplash.com/photos/yellow-and-green-cables-are-neatly-connected-yhJVLxcquEY | Albert Stoynov | Unsplash License | 1600×1000, 77 KB |

## Hero dashboard

The hero "product window" (`src/components/features/hero-showcase.tsx`) is built in HTML and CSS from `content/site.json` → `pages.home.hero.showcase`. It is not an image, and its numbers are sample data.

## Map data

`src/components/features/world-dots.ts` (served as `/world-dots.svg`) is derived from Natural Earth 1:110m land polygons (https://www.naturalearthdata.com/, `ne_110m_land` via github.com/nvkelso/natural-earth-vector). Natural Earth is public domain.

## Brochures

`public/brochures/*.pdf` are generated one-page placeholder PDFs made for this demo (CC0 / project asset). Replace them with the client's real brochures and update `size` and `pages` in `data/brochures.json`.

## Client logos

The client logo wall uses typographic wordmarks of fictional company names (`data/clients.json`, `sample: true`). No real brand logos are included.

## Fonts

Space Grotesk, Inter, Archivo and IBM Plex Sans are served by `next/font/google` (SIL Open Font License).
