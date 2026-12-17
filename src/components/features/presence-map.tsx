import type { PresencePoint, UiStrings } from "@/lib/schema";
import { PRESENCE_KINDS } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { projectWorld, WORLD_H, WORLD_W } from "./world-dots";

type PresenceMapProps = {
  points: PresencePoint[];
  labels: UiStrings["presence"];
  className?: string;
};

const W = WORLD_W;
const H = WORLD_H;
const project = projectWorld;
/** Static file built by src/app/world-dots.svg/route.ts, painted through a CSS mask (theme colour). */
const LAND_MASK = "url(/world-dots.svg)";

const KIND_STYLE: Record<
  PresencePoint["kind"],
  { r: number; className: string }
> = {
  headquarters: { r: 6, className: "fill-stage-accent" },
  plant: { r: 5, className: "fill-stage-accent" },
  office: { r: 4.5, className: "fill-primary" },
  dealer: { r: 4, className: "fill-primary" },
  export: { r: 3.2, className: "fill-muted-foreground" },
};

/**
 * Global presence map: a dotted world (Natural Earth land mask, no map tiles, no requests)
 * with markers per point kind and a legend. Server-rendered; the land dots come from /world-dots.svg.
 */
export function PresenceMap({ points, labels, className }: PresenceMapProps) {
  const kinds = PRESENCE_KINDS.filter((k) => points.some((p) => p.kind === k));
  const hq = points.find((p) => p.kind === "headquarters");
  const origin = hq ? project(hq.geo.lat, hq.geo.lng) : null;

  return (
    <figure className={cn("flex flex-col gap-4", className)}>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-foreground/15"
          style={{
            maskImage: LAND_MASK,
            WebkitMaskImage: LAND_MASK,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
          }}
        />
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={labels.mapLabel}
          className="relative h-auto w-full"
        >
          {origin
            ? points
                .filter((p) => p.kind === "export" || p.kind === "dealer")
                .map((p) => {
                  const to = project(p.geo.lat, p.geo.lng);
                  const mx = (origin.x + to.x) / 2;
                  const my =
                    Math.min(origin.y, to.y) -
                    Math.abs(origin.x - to.x) * 0.25 -
                    8;
                  return (
                    <path
                      key={`arc-${p.name}`}
                      d={`M${origin.x} ${origin.y}Q${mx} ${my} ${to.x} ${to.y}`}
                      className="stroke-primary/35"
                      strokeWidth={1}
                      strokeDasharray="3 3"
                      fill="none"
                    />
                  );
                })
            : null}
          {points.map((p) => {
            const { x, y } = project(p.geo.lat, p.geo.lng);
            const style = KIND_STYLE[p.kind];
            return (
              <g key={p.name}>
                <title>{`${p.name}: ${labels.kinds[p.kind]}`}</title>
                {p.kind === "headquarters" ? (
                  <circle
                    cx={x}
                    cy={y}
                    r={style.r + 5}
                    className="fill-stage-accent/25"
                  />
                ) : null}
                <circle
                  cx={x}
                  cy={y}
                  r={style.r}
                  className={cn(style.className, "stroke-background")}
                  strokeWidth={1.5}
                />
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {kinds.map((kind) => (
            <li key={kind} className="flex items-center gap-2">
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                <circle
                  cx={6}
                  cy={6}
                  r={5}
                  className={KIND_STYLE[kind].className}
                />
              </svg>
              {labels.kinds[kind]}
              <span className="font-mono text-xs">
                ({points.filter((p) => p.kind === kind).length})
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
