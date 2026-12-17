/**
 * Corporate family sections with images and richer layouts:
 * IndustriesSection, IndustryList, StatsSection, InfrastructureSection, FacilityList,
 * CaseStudiesSection, QualityIntro, OfficesSection.
 */
import Link from "next/link";

import { AnimatedStat } from "@/components/features/animated-stat";
import { Reveal } from "@/components/motion/reveal";
import { Badge, Grid, Heading, Icon, Image, Section, SectionHeading } from "@/components/primitives";
import type { CaseStudy, Facility, Industry, Office, Product, SectionCopy, Site, Stat, UiStrings } from "@/lib/schema";
import { productPath } from "@/lib/routes";
import { telHref } from "@/lib/site-utils";
import { cn } from "@/lib/utils";

import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

/** Industry cards with image and icon (home, about...). */
export function IndustriesSection({
  copy,
  industries,
  viewAll,
  tone,
  id,
}: SectionBaseProps & { copy: SectionCopy; industries: Industry[]; viewAll?: ViewAllLink }) {
  if (industries.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <li key={industry.slug}>
            <Reveal className="glass-hover group relative h-full overflow-hidden rounded-2xl border border-glass-border bg-stage text-stage-foreground">
              {industry.image ? (
                <Image
                  image={industry.image}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover opacity-45 transition-opacity duration-500 group-hover:opacity-60"
                />
              ) : null}
              <div className="relative flex min-h-56 flex-col justify-end gap-2 bg-gradient-to-t from-stage via-stage/70 to-transparent p-5">
                <Icon name={industry.icon} className="size-6 text-stage-accent" />
                <h3 className="font-heading text-lg font-bold">{industry.name}</h3>
                <p className="text-sm text-stage-foreground/80">{industry.summary}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <ViewAll link={viewAll} />
    </Section>
  );
}

/** Industries page: alternating image/text rows with typical jobs and suggested products. */
export function IndustryList({
  industries,
  products,
  productsLabel,
  tone,
  id,
}: SectionBaseProps & { industries: Industry[]; products: Product[]; productsLabel: string }) {
  if (industries.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <h2 id={id} className="sr-only">
        {productsLabel}
      </h2>
      <div className="flex flex-col gap-14 lg:gap-20">
        {industries.map((industry, i) => {
          const suggested = products.filter((p) => p.industries.includes(industry.slug));
          return (
            <article
              key={industry.slug}
              id={industry.slug}
              className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              {industry.image ? (
                <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                  <Image image={industry.image} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[16/10] h-auto w-full rounded-2xl border border-glass-border object-cover" />
                </Reveal>
              ) : null}
              <div className="flex flex-col gap-4">
                <span className="flex size-12 items-center justify-center rounded-xl border border-glass-border-strong bg-accent text-highlight shadow-[0_0_24px_-6px_var(--glow-1)]">
                  <Icon name={industry.icon} className="size-6" />
                </span>
                <Heading level={3} size="lg">
                  {industry.name}
                </Heading>
                <p className="text-lg text-muted-foreground">{industry.summary}</p>
                {industry.points.length > 0 ? (
                  <ul className="grid gap-2">
                    {industry.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <Icon name="check" className="mt-1 size-4 shrink-0 text-highlight" />
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {suggested.length > 0 ? (
                  <div className="border-t pt-4">
                    <p className="mb-2 text-sm font-semibold">{productsLabel}</p>
                    <ul className="flex flex-wrap gap-2">
                      {suggested.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={productPath(p.slug)}
                            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-glass-border bg-glass px-3 text-sm font-medium hover:border-primary hover:text-primary"
                          >
                            <span className="font-mono text-xs text-highlight">{p.model}</span>
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

/** Animated numbers on the dark stage band. Ignores `tone`. */
export function StatsSection({
  copy,
  stats,
  locale,
  sampleLabel,
}: SectionBaseProps & { copy: SectionCopy; stats: Stat[]; locale: string; sampleLabel: string }) {
  if (stats.length === 0) return null;
  return (
    <Section size="sm" className="bg-grid-glow bg-stage text-stage-foreground">
      <h2 className="sr-only">{copy.title}</h2>
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse gap-2 rounded-2xl border border-stage-foreground/10 bg-stage-foreground/[0.04] p-5"
          >
            <dt className="text-sm text-stage-foreground/75">{stat.label}</dt>
            <dd className="text-glow font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              <AnimatedStat value={stat.value} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} locale={locale} />
            </dd>
          </div>
        ))}
      </dl>
      {stats.some((s) => s.sample) ? (
        <p className="mt-8 text-center">
          <Badge variant="secondary">{sampleLabel}</Badge>
        </p>
      ) : null}
    </Section>
  );
}

/** Facility cards (home): image, name, location, area. */
export function InfrastructureSection({
  copy,
  facilities,
  areaLabel,
  viewAll,
  tone,
  id,
}: SectionBaseProps & { copy: SectionCopy; facilities: Facility[]; areaLabel: string; viewAll?: ViewAllLink }) {
  if (facilities.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <Grid cols={3}>
        {facilities.map((f) => (
          <Reveal key={f.slug} className="h-full">
            <article className="glass-hover flex h-full flex-col overflow-hidden glass-card rounded-xl">
              <Image image={f.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/10] h-auto w-full object-cover" />
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-heading text-lg font-bold">{f.name}</h3>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Icon name="map-pin" className="size-4" />
                  {f.location}
                </p>
                <p className="mt-auto pt-2 font-mono text-sm">
                  <span className="text-muted-foreground">{areaLabel}: </span>
                  <span className="font-semibold">{f.area}</span>
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </Grid>
      <ViewAll link={viewAll} />
    </Section>
  );
}

/** Infrastructure page: one row per facility with capabilities. */
export function FacilityList({
  facilities,
  labels,
  tone,
  id,
}: SectionBaseProps & { facilities: Facility[]; labels: { capabilities: string; area: string } }) {
  if (facilities.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <h2 id={id} className="sr-only">
        {labels.capabilities}
      </h2>
      <div className="flex flex-col gap-14">
        {facilities.map((f, i) => (
          <article key={f.slug} id={f.slug} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
              <Image image={f.image} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[16/10] h-auto w-full rounded-2xl border border-glass-border object-cover" />
            </Reveal>
            <div className="flex flex-col gap-4">
              <Heading level={3} size="lg">
                {f.name}
              </Heading>
              <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="map-pin" className="size-4" />
                  {f.location}
                </span>
                <span>
                  {labels.area}: <span className="font-semibold text-foreground">{f.area}</span>
                </span>
              </div>
              <p className="text-lg text-muted-foreground">{f.summary}</p>
              {f.capabilities.length > 0 ? (
                <div>
                  <p className="mb-2 text-sm font-semibold">{labels.capabilities}</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {f.capabilities.map((c) => (
                      <li key={c} className="flex gap-2 text-sm">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-highlight" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/** Case studies: challenge / solution / result with a headline metric. */
export function CaseStudiesSection({
  copy,
  studies,
  products,
  labels,
  sampleLabel,
  tone,
  id,
}: SectionBaseProps & {
  copy: SectionCopy;
  studies: CaseStudy[];
  products: Product[];
  labels: UiStrings["clients"];
  sampleLabel: string;
}) {
  if (studies.length === 0) return null;
  const byslug = Object.fromEntries(products.map((p) => [p.slug, p]));
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <div className="grid gap-6 lg:grid-cols-3">
        {studies.map((s) => (
          <Reveal key={s.slug} className="h-full">
            <article className="glass-hover flex h-full flex-col gap-4 glass-card rounded-xl p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold tracking-wider text-highlight uppercase">
                  <span className="sr-only">{labels.industry}: </span>
                  {s.industry}
                </p>
                {s.sample ? <Badge variant="secondary">{sampleLabel}</Badge> : null}
              </div>
              <h3 className="font-heading text-xl leading-snug font-bold">{s.title}</h3>
              <p className="text-sm font-medium text-muted-foreground">{s.client}</p>
              {s.metric ? (
                <p className="flex items-baseline gap-2 border-y py-3">
                  <span className="font-heading text-3xl font-extrabold text-primary">{s.metric.value}</span>
                  <span className="text-sm text-muted-foreground">{s.metric.label}</span>
                </p>
              ) : null}
              <dl className="grid gap-3 text-sm">
                {(
                  [
                    [labels.challenge, s.challenge],
                    [labels.solution, s.solution],
                    [labels.result, s.result],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-semibold">{label}</dt>
                    <dd className="text-muted-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
              {s.products.length > 0 ? (
                <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                  {s.products.map((slug) =>
                    byslug[slug] ? (
                      <li key={slug}>
                        <Link href={productPath(slug)} className="inline-flex min-h-10 items-center rounded-full border border-glass-border px-3 font-mono text-xs font-semibold hover:border-primary hover:text-primary">
                          {byslug[slug].model}
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Quality page intro: text, checklist and an image. */
export function QualityIntro({ intro, tone, id }: SectionBaseProps & { intro: Site["pages"]["quality"]["intro"] }) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-4">
          <Heading id={id}>{intro.title}</Heading>
          {intro.paragraphs.map((p) => (
            <p key={p} className="text-lg text-muted-foreground">
              {p}
            </p>
          ))}
          {intro.points.length > 0 ? (
            <ul className="mt-2 grid gap-2">
              {intro.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <Icon name="circle-check" className="mt-0.5 size-5 shrink-0 text-highlight" />
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {intro.image ? (
          <Reveal>
            <Image image={intro.image} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full rounded-2xl border border-glass-border object-cover" />
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}

/** Plants and offices as cards (kind badge, address, phone, email, hours, directions). */
export function OfficesSection({
  copy,
  offices,
  labels,
  tone,
  id,
}: SectionBaseProps & {
  copy: SectionCopy;
  offices: Office[];
  labels: { kinds: UiStrings["offices"]["kinds"]; directions: string; externalLabel: string };
}) {
  if (offices.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <Grid cols={3}>
        {offices.map((o) => (
          <article key={o.name} className="flex h-full flex-col gap-3 glass-card rounded-xl p-5">
            <Badge variant={o.kind === "headquarters" ? "default" : "secondary"} className="self-start">
              {labels.kinds[o.kind]}
            </Badge>
            <h3 className="font-heading text-lg font-bold">{o.name}</h3>
            <address className="flex gap-2 text-sm text-muted-foreground not-italic">
              <Icon name="map-pin" className="mt-0.5 size-4 shrink-0" />
              {o.address}
            </address>
            <a href={telHref(o.phone)} className="inline-flex min-h-10 items-center gap-2 text-sm font-medium hover:text-primary">
              <Icon name="phone" className="size-4" />
              {o.phone}
            </a>
            {o.email ? (
              <a href={`mailto:${o.email}`} className="-mt-2 inline-flex min-h-10 items-center gap-2 text-sm font-medium break-all hover:text-primary">
                <Icon name="mail" className="size-4" />
                {o.email}
              </a>
            ) : null}
            {o.hours ? (
              <p className="flex gap-2 text-sm text-muted-foreground">
                <Icon name="clock" className="mt-0.5 size-4 shrink-0" />
                {o.hours}
              </p>
            ) : null}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${o.geo.lat},${o.geo.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex min-h-10 items-center gap-1.5 pt-2 text-sm font-semibold text-primary"
            >
              <Icon name="navigation" className="size-4" />
              {labels.directions}
              <span className="sr-only"> {labels.externalLabel}</span>
            </a>
          </article>
        ))}
      </Grid>
    </Section>
  );
}
