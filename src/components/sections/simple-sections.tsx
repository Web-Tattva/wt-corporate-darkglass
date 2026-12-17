/**
 * Small single-purpose sections for the corporate family:
 * SpecsSection, ChecklistSection, BrochuresSection, CertificationsSection, ClientsSection,
 * PresenceSection, EquipmentSection, TimelineSection.
 */
import { BrochureCard } from "@/components/features/brochure-card";
import { CertificationBadge } from "@/components/features/certification-badge";
import { ClientLogoWall } from "@/components/features/client-logo-wall";
import { PresenceMap } from "@/components/features/presence-map";
import { SpecTable } from "@/components/features/spec-table";
import { Reveal } from "@/components/motion/reveal";
import { Grid, Icon, Section, SectionHeading } from "@/components/primitives";
import type {
  Brochure,
  Certification,
  Client,
  Equipment,
  Milestone,
  PresencePoint,
  SectionCopy,
  Spec,
  UiStrings,
} from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

/** Full specification table of one product. */
export function SpecsSection({
  copy,
  specs,
  labels,
  tone,
  id,
}: SectionBaseProps & { copy: SectionCopy; specs: Spec[]; labels: { parameter: string; value: string } }) {
  if (specs.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id} containerSize="narrow">
      <SectionHeading id={id} {...copy} align="left" />
      <SpecTable specs={specs} caption={copy.title} labels={labels} />
    </Section>
  );
}

/** Title + a checklist in columns (product applications, quality points...). */
export function ChecklistSection({ copy, items, tone, id }: SectionBaseProps & { copy: SectionCopy; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 glass-card rounded-xl p-4 text-sm font-medium">
            <Icon name="circle-check" className="size-5 shrink-0 text-highlight" />
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Downloadable brochure cards. */
export function BrochuresSection({
  copy,
  brochures,
  labels,
  viewAll,
  tone,
  id,
}: SectionBaseProps & { copy: SectionCopy; brochures: Brochure[]; labels: UiStrings["brochure"]; viewAll?: ViewAllLink }) {
  if (brochures.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <Grid cols={brochures.length === 1 ? 2 : 3}>
        {brochures.map((b) => (
          <Reveal key={b.slug} className="h-full">
            <BrochureCard brochure={b} labels={labels} />
          </Reveal>
        ))}
      </Grid>
      <ViewAll link={viewAll} />
    </Section>
  );
}

/** Certification badges: compact seals (home) or full cards with issuer, scope, validity. */
export function CertificationsSection({
  copy,
  certifications,
  labels,
  sampleLabel,
  compact,
  viewAll,
  tone,
  id,
}: SectionBaseProps & {
  copy: SectionCopy;
  certifications: Certification[];
  labels: UiStrings["certifications"];
  sampleLabel: string;
  compact?: boolean;
  viewAll?: ViewAllLink;
}) {
  if (certifications.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <div className={cn("grid gap-4", compact ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "sm:grid-cols-2 lg:grid-cols-3")}>
        {certifications.map((c) => (
          <Reveal key={c.code} className="h-full">
            <CertificationBadge certification={c} labels={labels} sampleLabel={sampleLabel} compact={compact} />
          </Reveal>
        ))}
      </div>
      <ViewAll link={viewAll} />
    </Section>
  );
}

/** Client wordmark wall. */
export function ClientsSection({
  copy,
  clients,
  sampleLabel,
  showIndustry,
  viewAll,
  tone,
  id,
}: SectionBaseProps & { copy: SectionCopy; clients: Client[]; sampleLabel: string; showIndustry?: boolean; viewAll?: ViewAllLink }) {
  if (clients.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <ClientLogoWall clients={clients} sampleLabel={sampleLabel} showIndustry={showIndustry} />
      <ViewAll link={viewAll} />
    </Section>
  );
}

/** Global presence: dotted world map with markers and counts. */
export function PresenceSection({
  copy,
  points,
  labels,
  tone,
  id,
}: SectionBaseProps & { copy: SectionCopy; points: PresencePoint[]; labels: UiStrings["presence"] }) {
  if (points.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <Reveal className="glass-panel rounded-3xl p-4 sm:p-8">
        <PresenceMap points={points} labels={labels} />
      </Reveal>
    </Section>
  );
}

/** Plant and machinery list, grouped, as a table. */
export function EquipmentSection({
  copy,
  equipment,
  labels,
  tone,
  id,
}: SectionBaseProps & { copy: SectionCopy; equipment: Equipment[]; labels: { name: string; capacity: string; count: string } }) {
  if (equipment.length === 0) return null;
  const groups = [...new Set(equipment.map((e) => e.group))];
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <div className="overflow-x-auto glass-card rounded-xl">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <caption className="sr-only">{copy.title}</caption>
          <thead className="bg-muted">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-semibold">{labels.name}</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">{labels.capacity}</th>
              <th scope="col" className="px-4 py-2.5 text-right font-semibold">{labels.count}</th>
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group}>
              <tr className="border-t border-glass-border">
                <th scope="colgroup" colSpan={3} className="bg-accent px-4 py-2 font-mono text-xs font-semibold tracking-wider text-highlight uppercase">
                  {group}
                </th>
              </tr>
              {equipment
                .filter((e) => e.group === group)
                .map((e) => (
                  <tr key={e.name} className="border-t border-glass-border">
                    <th scope="row" className="px-4 py-2.5 font-medium">{e.name}</th>
                    <td className="px-4 py-2.5 text-muted-foreground">{e.capacity}</td>
                    <td className="px-4 py-2.5 text-right font-mono font-semibold">{e.count}</td>
                  </tr>
                ))}
            </tbody>
          ))}
        </table>
      </div>
    </Section>
  );
}

/** Company milestones as a vertical timeline. */
export function TimelineSection({ copy, milestones, tone, id }: SectionBaseProps & { copy: SectionCopy; milestones: Milestone[] }) {
  if (milestones.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id} containerSize="narrow">
      <SectionHeading id={id} {...copy} />
      <ol className="relative flex flex-col gap-8 border-l border-glass-border-strong pl-8">
        {milestones.map((m) => (
          <li key={`${m.year}-${m.title}`} className="relative">
            <span aria-hidden="true" className="absolute top-1.5 -left-[2.5rem] size-4 rounded-full border-4 border-background bg-stage-accent shadow-[0_0_14px_var(--stage-accent)]" />
            <Reveal className="flex flex-col gap-1">
              <p className="font-mono text-sm font-bold text-highlight">{m.year}</p>
              <h3 className="font-heading text-lg font-semibold">{m.title}</h3>
              <p className="text-muted-foreground">{m.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
