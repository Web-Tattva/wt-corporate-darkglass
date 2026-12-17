/**
 * Section registry: lets site.json reorder sections per page.
 *
 * Every page lists its sections, in order, in site.json `pages.<page>.sections`
 * (allowed keys are validated in src/lib/schema.ts: SHARED_SECTION_KEYS + PAGE_SECTION_KEYS).
 * A page builds a map of key -> render function and hands it to <SectionList>:
 *
 *   const shared = await sharedSections({ product });
 *   <SectionList order={page.sections} sections={{ ...shared, specs: (ctx) => <SpecsSection {...ctx} ... /> }} />
 *
 * SectionList alternates the background tone (white / surface) by position, so any order
 * looks right. Sections with no data render nothing.
 */
import { Fragment, type ReactNode } from "react";

import {
  getBrochures,
  getCategories,
  getCertifications,
  getClients,
  getFacilities,
  getFaqs,
  getIndustries,
  getPresence,
  getProcessSteps,
  getProducts,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
  getTrustBadges,
} from "@/lib/data";
import type { Product, SharedSectionKey } from "@/lib/schema";

import { CtaSection } from "./cta-section";
import { IndustriesSection, InfrastructureSection, StatsSection } from "./corporate-sections";
import { FaqSection } from "./faq-section";
import { ProcessSteps } from "./process-steps";
import { ProductsSection } from "./products-section";
import { ReviewsSection } from "./reviews-section";
import { BrochuresSection, CertificationsSection, ClientsSection, PresenceSection } from "./simple-sections";
import { TeamSection } from "./team-section";
import { TrustBadges } from "./trust-badges";
import type { SectionTone } from "./types";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

/** Renders sections in the order given by site.json. */
export function SectionList<K extends string>({ order, sections }: { order: readonly K[]; sections: Record<K, SectionRender> }) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>{sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}</Fragment>
      ))}
    </>
  );
}

type SharedOptions = {
  /** Product page context: filters testimonials and FAQs, excludes the product from "products". */
  product?: Product;
  /** Show every product / industry / brochure instead of the featured ones. */
  showAll?: boolean;
};

/** Render functions for every shared section, with data loaded from src/lib/data.ts. */
export async function sharedSections(options: SharedOptions = {}): Promise<Record<SharedSectionKey, SectionRender>> {
  const { product, showAll } = options;
  const [site, products, categories, industries, brochures, certifications, facilities, clients, presence, badges, steps, stats, team, allReviews, allFaqs] =
    await Promise.all([
      getSite(),
      getProducts(),
      getCategories(),
      getIndustries(),
      getBrochures(),
      getCertifications(),
      getFacilities(),
      getClients(),
      getPresence(),
      getTrustBadges(),
      getProcessSteps(),
      getStats(),
      getTeam(),
      getTestimonials(),
      getFaqs(),
    ]);
  const { ui, blocks } = site;

  // Context filters fall back to the full list, so a section is never empty.
  const pick = <T,>(all: T[], filtered: T[]) => (filtered.length ? filtered : all);
  const featured = <T extends { featured: boolean }>(all: T[]) => (showAll ? all : pick(all, all.filter((x) => x.featured)));
  const reviews = product ? pick(allReviews, allReviews.filter((r) => r.product === product.slug)) : allReviews;
  const faqs = product ? pick(allFaqs, allFaqs.filter((f) => f.products?.includes(product.slug))) : allFaqs;
  const shownProducts = featured(products).filter((p) => p.slug !== product?.slug);
  const shownIndustries = featured(industries);
  const shownBrochures = featured(brochures);
  const productNames = Object.fromEntries(products.map((p) => [p.slug, `${p.model} ${p.title}`]));

  return {
    trustBadges: (ctx) => <TrustBadges {...ctx} copy={blocks.trustBadges} badges={badges} />,
    products: (ctx) => (
      <ProductsSection
        {...ctx}
        copy={blocks.products}
        products={shownProducts}
        categories={categories}
        learnMoreLabel={ui.learnMore}
        viewAll={{ label: ui.viewAll, href: "/products" }}
      />
    ),
    industries: (ctx) => (
      <IndustriesSection
        {...ctx}
        copy={blocks.industries}
        industries={shownIndustries}
        viewAll={shownIndustries.length < industries.length || !showAll ? { label: ui.viewAll, href: "/industries" } : undefined}
      />
    ),
    stats: (ctx) => <StatsSection {...ctx} copy={blocks.stats} stats={stats} locale={site.locale} sampleLabel={ui.sampleBadge} />,
    process: (ctx) => <ProcessSteps {...ctx} copy={blocks.process} steps={steps} />,
    infrastructure: (ctx) => (
      <InfrastructureSection
        {...ctx}
        copy={blocks.infrastructure}
        facilities={facilities}
        areaLabel={site.pages.infrastructure.areaLabel}
        viewAll={{ label: ui.viewAll, href: "/infrastructure" }}
      />
    ),
    certifications: (ctx) => (
      <CertificationsSection
        {...ctx}
        copy={blocks.certifications}
        certifications={certifications}
        labels={ui.certifications}
        sampleLabel={ui.sampleBadge}
        compact
        viewAll={{ label: ui.viewAll, href: "/quality" }}
      />
    ),
    clients: (ctx) => <ClientsSection {...ctx} copy={blocks.clients} clients={clients} sampleLabel={ui.sampleBadge} />,
    presence: (ctx) => <PresenceSection {...ctx} copy={blocks.presence} points={presence} labels={ui.presence} />,
    brochures: (ctx) => <BrochuresSection {...ctx} copy={blocks.brochures} brochures={shownBrochures} labels={ui.brochure} />,
    testimonials: (ctx) => (
      <ReviewsSection
        {...ctx}
        copy={blocks.testimonials}
        reviews={reviews}
        limit={3}
        sampleLabel={ui.sampleBadge}
        productNames={productNames}
      />
    ),
    leadership: (ctx) => <TeamSection {...ctx} copy={blocks.leadership} team={team} sampleLabel={ui.sampleBadge} />,
    faq: (ctx) => <FaqSection {...ctx} copy={blocks.faq} faqs={faqs} limit={6} viewAll={{ label: ui.viewAll, href: "/faq" }} />,
    cta: (ctx) => <CtaSection {...ctx} copy={blocks.cta} externalLabel={ui.externalLinkSuffix} />,
  };
}
