import { Badge } from "@/components/primitives";
import type { Client } from "@/lib/schema";
import { cn } from "@/lib/utils";

const STYLE: Record<Client["style"], string> = {
  serif: "font-serif text-lg italic",
  sans: "font-heading text-base font-extrabold tracking-tight",
  mono: "font-mono text-sm font-bold tracking-tight uppercase",
  wide: "font-heading text-xs font-bold tracking-[0.25em] uppercase",
};

type ClientLogoWallProps = {
  clients: Client[];
  sampleLabel: string;
  /** Show the industry under each name. */
  showIndustry?: boolean;
  className?: string;
};

/**
 * Client "logo" wall. Templates never ship real brand logos: each client is a typographic
 * wordmark tile (style from data/clients.json). Swap for real logo images only with the
 * client's written permission. Greyscale by default, colour on hover, like a logo strip.
 */
export function ClientLogoWall({ clients, sampleLabel, showIndustry, className }: ClientLogoWallProps) {
  if (clients.length === 0) return null;
  const anySample = clients.some((c) => c.sample);
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {clients.map((client) => (
          <li
            key={client.name}
            className="glass-card glass-hover group flex min-h-24 flex-col items-center justify-center gap-1 rounded-xl px-4 py-5 text-center"
          >
            <span className={cn(STYLE[client.style], "text-muted-foreground transition-colors group-hover:text-primary")}>
              {client.name}
            </span>
            {showIndustry ? <span className="text-xs text-muted-foreground/80">{client.industry}</span> : null}
          </li>
        ))}
      </ul>
      {anySample ? (
        <Badge variant="secondary" className="self-center">
          {sampleLabel}
        </Badge>
      ) : null}
    </div>
  );
}
