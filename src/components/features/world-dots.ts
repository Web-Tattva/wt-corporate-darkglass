/**

 * Dotted world land mask for the presence map, generated once from Natural Earth

 * 1:110m land polygons (public domain, naturalearthdata.com) on a 2.5° grid.

 * Rows run from 80°N southwards; each row is a hex bit string (1 = land), 144 columns

 * starting at 180°W. Plain data, no imports: safe for server components.
 *
 * The land dots are served as a static file (`/world-dots.svg`, see src/app/world-dots.svg/route.ts)
 * and painted through a CSS mask, so ~33 KB of path data stays out of every page's HTML and RSC payload.

 */

export const WORLD_DOTS = {
  step: 2.5,

  north: 80,

  cols: 144,

  rows: [
    "000000007ff7ffff8003e000000700000000",
    "000000c0078fffff00020000000040000000",
    "00000018ff007fff00000003001ff801d000",
    "00000375af003ffe0000000408fffff0c000",
    "01fe007f23783ffe0000f0001bffffffff08",
    "c3fffff7fe5c1fe00003ff1ffbffffffffff",
    "27fffffffa781f01c00f3cffffffffffffff",
    "03ffffffe2080e00003effffffffffffffbf",
    "07f9ffffc0700000003e4ffffffffffffc60",
    "00601fffe07e000002063fffffffffff0180",
    "02000ffffe7f80000210fffffffffffc0380",
    "000007fffe7fc0000bbfffffffffffff8200",
    "000007fffff8400000ffffffffffffff4000",
    "000003fffffc200001ffffffffffffff0000",
    "000003fffffa000001fbf5fffffffffe0000",
    "000003fffff000000f9de07ffffffff08000",
    "000003ffffc000000f12dfffffffff608000",
    "000001ffff8000000f041fffffffff910000",
    "000000ffffc0000007f007ffffffff070000",
    "0000007fff0000000ffc83ffffffff080000",
    "0000001ff20000000fffffefffffff800000",
    "0000002f810000001ffffbf7ffffff000000",
    "00000017800000003ffffdfa1fffff800000",
    "00000003830000007ffffeff0ff7fc000000",
    "00000003884000007ffffefe07c7c0000000",
    "00000001f80000003ffffe7c0783e0800000",
    "000000001e0000007fffff700301f0800000",
    "00000000060000007fffff80030170800000",
    "00000000022e00003ffffff0030121000000",
    "00000000007f80001ffffff0008000200000",
    "00000000007fe0000d3fffe0000283000000",
    "00000000007ff000000fffc0000146000000",
    "0000000000fff000000fff800000ce000000",
    "0000000000fffe00000fff000000ce870000",
    "0000000001ffff800007ff0000000001c000",
    "0000000000ffffc00007ff0000001801e000",
    "00000000007fffc00007ff00000000401000",
    "00000000007fff800007ff000000000e0000",
    "00000000003fff000007ff100000003c4000",
    "00000000001fff000007fe300000007fc000",
    "00000000000fff000007fc20000000ffe000",
    "00000000000ffe000003fc60000007fff000",
    "00000000000ff8000003fc20000007fff800",
    "00000000000ff8000003f800000003fff800",
    "00000000001ff0000001f000000003fff800",
    "00000000001fe0000001e000000003c3f800",
    "00000000001f80000000000000000001f000",
    "00000000001f80000000000000000000f000",
    "00000000001e000000000000000000000002",
    "00000000003e000000000000000000002008",
    "00000000003c000000000000000000000010",
    "00000000003c000000000000000000000000",
    "000000000038000000000000000000000000",
    "000000000030000000000000000000000000",
    "00000000000c000000000000000000000000",
    "000000000000000000000000000000000000",
  ],
} as const;

/** Width of the map's coordinate space (the presence map SVG viewBox). */
export const WORLD_W = 720;
/** Pixels per degree. */
export const WORLD_SCALE = WORLD_W / (WORLD_DOTS.cols * WORLD_DOTS.step);
export const WORLD_H = Math.round(
  WORLD_DOTS.rows.length * WORLD_DOTS.step * WORLD_SCALE,
);

/** Latitude/longitude to map coordinates (equirectangular, cropped at WORLD_DOTS.north). */
export function projectWorld(lat: number, lng: number) {
  return {
    x: (lng + 180) * WORLD_SCALE,
    y: (WORLD_DOTS.north - lat) * WORLD_SCALE,
  };
}

/** One path for every land dot (round caps on zero-length segments): ~2,500 dots. */
export function worldDotsSvg(): string {
  const { rows, cols, step } = WORLD_DOTS;
  let d = "";
  rows.forEach((hex, r) => {
    for (let h = 0; h < hex.length; h++) {
      const bits = parseInt(hex[h] ?? "0", 16);
      for (let b = 0; b < 4; b++) {
        if (!(bits & (8 >> b))) continue;
        const c = h * 4 + b;
        if (c >= cols) continue;
        d += `M${((c + 0.5) * step * WORLD_SCALE).toFixed(1)} ${((r + 0.5) * step * WORLD_SCALE).toFixed(1)}h0`;
      }
    }
  });
  const width = (step * WORLD_SCALE * 0.55).toFixed(2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WORLD_W} ${WORLD_H}"><path d="${d}" stroke="#000" stroke-width="${width}" stroke-linecap="round" fill="none"/></svg>`;
}
