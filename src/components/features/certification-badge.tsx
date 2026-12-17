import { Badge, Icon } from "@/components/primitives";
import type { Certification, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

type CertificationBadgeProps = {
  certification: Certification;
  labels: UiStrings["certifications"];
  sampleLabel: string;
  /** compact: seal + code + name only (home page strip). */
  compact?: boolean;
  className?: string;
};

/** Certificate "seal" with its code, plus issuer, scope, number and validity in full mode. */
export function CertificationBadge({ certification: c, labels, sampleLabel, compact, className }: CertificationBadgeProps) {
  const details = [
    { label: labels.issuer, value: c.issuer },
    { label: labels.scope, value: c.scope },
    c.certificateNo ? { label: labels.certificateNo, value: c.certificateNo } : null,
    c.validUntil ? { label: labels.validUntil, value: c.validUntil } : null,
  ].filter((d): d is { label: string; value: string } => d !== null);

  return (
    <article className={cn("flex h-full flex-col gap-4 glass-card glass-hover rounded-xl p-5", compact && "items-center text-center", className)}>
      <div className={cn("flex items-center gap-4", compact && "flex-col gap-3")}>
        <span
          aria-hidden="true"
          className="relative flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-highlight/60 bg-accent text-highlight shadow-[0_0_28px_-6px_var(--glow-1)]"
        >
          <span className="absolute inset-1.5 rounded-full border border-highlight/30" />
          <Icon name={c.icon} className="size-6" />
        </span>
        <div className="flex flex-col gap-0.5">
          <p className="font-mono text-sm font-bold tracking-wide">{c.code}</p>
          <h3 className="text-sm leading-snug font-semibold text-muted-foreground">{c.name}</h3>
        </div>
      </div>
      {compact ? null : (
        <dl className="grid gap-2 border-t border-glass-border pt-4 text-sm">
          {details.map((d) => (
            <div key={d.label} className="grid grid-cols-[7.5rem_1fr] gap-2">
              <dt className="text-muted-foreground">{d.label}</dt>
              <dd className="font-medium">{d.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {c.sample ? (
        <Badge variant="secondary" className={compact ? "" : "self-start"}>
          {sampleLabel}
        </Badge>
      ) : null}
    </article>
  );
}
