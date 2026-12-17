import { Icon } from "@/components/primitives";
import type { HeroShowcase as HeroShowcaseData } from "@/lib/schema";
import { cn } from "@/lib/utils";

const TREND_ICON = { up: "trending-up", down: "trending-down", flat: "activity" } as const;
const STATUS_DOT = {
  ok: "bg-success shadow-[0_0_8px_var(--success)]",
  warn: "bg-warning shadow-[0_0_8px_var(--warning)]",
  info: "bg-stage-accent shadow-[0_0_8px_var(--stage-accent)]",
} as const;

/**
 * The Dark Premium Glass signature: a SaaS-style dashboard window built from HTML and CSS
 * (no image, no JavaScript), every word and number from site.json pages.home.hero.showcase.
 * It is a <figure> with an accessible name; the inner text stays readable to screen readers.
 * Small phones show the KPIs and the chart; the sidebar and feed appear from sm / lg up.
 */
export function HeroShowcase({ showcase }: { showcase: HeroShowcaseData }) {
  const { kpis, chart, feed, nav, chips } = showcase;
  const max = Math.max(...chart.values, 1);

  return (
    <figure aria-label={showcase.label} className="relative mx-auto w-full max-w-5xl">
      {/* Glow under the window */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] -bottom-6 h-24 rounded-full blur-2xl"
        style={{ background: "var(--glow-1)" }}
      />

      <div className="glass-panel relative overflow-hidden rounded-2xl">
        <div aria-hidden="true" className="hairline-glow absolute inset-x-0 top-0" />
        {/* Window bar */}
        <div className="flex items-center gap-3 border-b border-glass-border px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-foreground/20" />
            <span className="size-2.5 rounded-full bg-foreground/20" />
            <span className="size-2.5 rounded-full bg-foreground/20" />
          </span>
          <span className="truncate text-xs font-medium text-muted-foreground">{showcase.windowTitle}</span>
          <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-glass-border px-2.5 py-0.5 text-xs text-muted-foreground sm:inline-flex">
            <span aria-hidden="true" className={cn("size-1.5 rounded-full", STATUS_DOT.ok)} />
            {showcase.status}
          </span>
        </div>

        <div className="grid sm:grid-cols-[11rem_1fr] lg:grid-cols-[12rem_1fr_16rem]">
          {/* Sidebar */}
          <ul className="hidden flex-col gap-1 border-r border-glass-border p-3 sm:flex">
            {nav.map((item, i) => (
              <li
                key={item.label}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm",
                  i === 0 ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground",
                )}
              >
                <Icon name={item.icon} className={cn("size-4", i === 0 && "text-highlight")} />
                {item.label}
              </li>
            ))}
          </ul>

          {/* Main: KPIs + chart */}
          <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
            <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-glass-border bg-glass p-3">
                  <dt className="truncate text-xs text-muted-foreground">{kpi.label}</dt>
                  <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
                    <span className="font-heading text-xl font-semibold tracking-tight">{kpi.value}</span>
                    {kpi.delta ? (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-medium",
                          kpi.trend === "down" ? "text-warning" : "text-success",
                        )}
                      >
                        {kpi.trend ? <Icon name={TREND_ICON[kpi.trend]} className="size-3.5" /> : null}
                        {kpi.delta}
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rounded-xl border border-glass-border bg-glass p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-medium">{chart.title}</p>
                {chart.caption ? <p className="truncate text-xs text-muted-foreground">{chart.caption}</p> : null}
              </div>
              <div aria-hidden="true" className="mt-4 flex h-28 items-end gap-1.5 sm:h-36 sm:gap-2">
                {chart.values.map((v, i) => (
                  <div key={chart.labels[i]} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                    <div
                      className={cn(
                        "w-full rounded-t-md",
                        i === chart.values.length - 1
                          ? "bg-gradient-to-t from-primary to-stage-accent shadow-[0_0_18px_-2px_var(--glow-1)]"
                          : "bg-gradient-to-t from-primary/25 to-primary/60",
                      )}
                      style={{ height: `${Math.max(4, (v / max) * 100)}%` }}
                    />
                  </div>
                ))}
              </div>
              <div aria-hidden="true" className="mt-2 flex gap-1.5 sm:gap-2">
                {chart.labels.map((label) => (
                  <span key={label} className="flex-1 truncate text-center text-[0.65rem] text-muted-foreground">
                    {label}
                  </span>
                ))}
              </div>
              {/* The bars are visual; this list gives the same data as text. */}
              <ul className="sr-only">
                {chart.labels.map((label, i) => (
                  <li key={label}>
                    {label}: {chart.values[i]}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feed */}
          {feed.items.length > 0 ? (
            <div className="hidden border-l border-glass-border p-4 lg:block">
              <p className="text-sm font-medium">{feed.title}</p>
              <ul className="mt-3 flex flex-col gap-3">
                {feed.items.map((item) => (
                  <li key={item.title} className="flex gap-2.5">
                    <span aria-hidden="true" className={cn("mt-1.5 size-2 shrink-0 rounded-full", STATUS_DOT[item.status])} />
                    <span className="min-w-0">
                      <span className="block text-sm leading-snug">{item.title}</span>
                      <span className="block text-xs text-muted-foreground">{item.meta}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      {chips.map((chip, i) => (
        <div
          key={chip.label}
          className={cn(
            "glass-panel absolute hidden items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium xl:flex",
            i === 0 ? "-top-5 left-1/2 -translate-x-1/2" : "right-12 -bottom-5",
          )}
        >
          <span className="flex size-6 items-center justify-center rounded-full bg-accent">
            <Icon name={chip.icon} className="size-3.5 text-highlight" />
          </span>
          {chip.label}
        </div>
      ))}
    </figure>
  );
}
