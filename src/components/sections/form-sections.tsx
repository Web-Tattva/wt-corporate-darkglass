/** Sections that hold client forms: OpeningsSection (careers + apply dialog) and RfqSection. */
import { JobApply } from "@/components/features/job-apply";
import { RfqForm } from "@/components/features/rfq-form";
import { Heading, Icon, Section, SectionHeading } from "@/components/primitives";
import type { Opening, SectionCopy, Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type OpeningsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  openings: Opening[];
  site: Site;
  privacyHref: string | null;
  openApplication?: string;
};

/** Job openings as expandable cards (native <details>), each with an "Apply now" dialog. */
export function OpeningsSection({ copy, openings, site, privacyHref, openApplication, tone, id }: OpeningsSectionProps) {
  const { ui } = site;
  const c = ui.careers;
  return (
    <Section tone={tone} aria-labelledby={id} containerSize="narrow">
      <SectionHeading id={id} {...copy} align="left" />
      {openings.length === 0 ? <p className="text-muted-foreground">{c.noOpenings}</p> : null}
      <ul className="grid gap-4">
        {openings.map((job) => (
          <li key={job.slug} id={job.slug} className="scroll-mt-24">
            <details className="group glass-card glass-hover rounded-xl open:border-glass-border-strong">
              <summary className="flex cursor-pointer list-none flex-col gap-2 p-5 [&::-webkit-details-marker]:hidden">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-heading text-lg font-bold">{job.title}</h3>
                  <Icon name="chevron-right" className="mt-1 size-5 shrink-0 transition-transform group-open:rotate-90" />
                </div>
                <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                  {(
                    [
                      [c.department, job.department],
                      [c.location, job.location],
                      [c.type, job.type],
                      [c.experience, job.experience],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="flex gap-1">
                      <dt className="sr-only">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </summary>
              <div className="grid gap-5 border-t border-glass-border p-5">
                <p className="text-muted-foreground">{job.summary}</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  {(
                    [
                      [c.responsibilities, job.responsibilities],
                      [c.requirements, job.requirements],
                    ] as const
                  ).map(([label, items]) => (
                    <div key={label}>
                      <Heading level={4} size="sm" className="mb-2 text-base">
                        {label}
                      </Heading>
                      <ul className="grid gap-1.5 text-sm">
                        {items.map((item) => (
                          <li key={item} className="flex gap-2">
                            <Icon name="check" className="mt-0.5 size-4 shrink-0 text-highlight" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div>
                  <JobApply
                    role={job.title}
                    copy={ui.apply}
                    upload={ui.upload}
                    errors={ui.form.errors}
                    applyLabel={c.apply}
                    applyForLabel={c.applyFor}
                    closeLabel={ui.close}
                    optionalLabel={ui.form.optional}
                    errorMessage={ui.form.errorMessage}
                    privacy={{ label: ui.cookie.policyLink, href: privacyHref }}
                    endpoint={site.forms.endpoint}
                  />
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
      {openApplication ? <p className="mt-6 text-sm text-muted-foreground">{openApplication}</p> : null}
    </Section>
  );
}

type RfqSectionProps = SectionBaseProps & {
  site: Site;
  products: { value: string; label: string }[];
  privacyHref: string | null;
};

/** RFQ page body: the form plus a "what happens next" panel. */
export function RfqSection({ site, products, privacyHref, tone, id }: RfqSectionProps) {
  const page = site.pages.rfq;
  const { ui } = site;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <div>
          <Heading id={id} level={2} size="lg" className="mb-2">
            {page.form.title}
          </Heading>
          {page.form.subtitle ? <p className="mb-8 text-muted-foreground">{page.form.subtitle}</p> : null}
          <RfqForm
            copy={ui.rfq}
            upload={ui.upload}
            errors={ui.form.errors}
            optionalLabel={ui.form.optional}
            errorMessage={ui.form.errorMessage}
            products={products}
            privacy={{ label: ui.cookie.policyLink, href: privacyHref }}
            endpoint={site.forms.endpoint}
          />
        </div>
        <aside className="bg-grid-glow glow-ring self-start overflow-hidden rounded-2xl bg-stage p-6 text-stage-foreground lg:sticky lg:top-24">
          <h2 className="mb-4 font-heading text-lg font-bold">{page.asideTitle}</h2>
          <ol className="grid gap-4">
            {page.asidePoints.map((point, i) => (
              <li key={point} className="flex gap-3 text-sm text-stage-foreground/85">
                <span className="font-mono text-xs font-bold text-stage-accent">{String(i + 1).padStart(2, "0")}</span>
                {point}
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-stage-foreground/15 pt-4 text-sm">
            <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-10 items-center gap-2 font-semibold">
              <Icon name="phone" className="size-4 text-stage-accent" />
              {site.contact.phone}
            </a>
          </p>
        </aside>
      </div>
    </Section>
  );
}
