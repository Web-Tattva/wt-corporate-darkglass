/**
 * Data access layer. THE ONLY place that knows where content comes from.
 *
 * Today every function reads local JSON (content/*.json, data/*.json) and validates it
 * with the zod schemas in ./schema.ts. Later a backend can replace the bodies of these
 * functions (fetch from an API/CMS/DB) without touching any page or component,
 * as long as the return types stay the same.
 *
 * Rules:
 * - Pages and components never import JSON directly. They call these functions.
 * - Every getter is async, even though JSON is synchronous today.
 * - Server-only. Never import this file from a client component: it would bundle the
 *   content JSON into browser JS. Form submission lives in ./forms.ts (client-safe).
 */
import { z } from "zod";

import {
  brochuresSchema,
  caseStudiesSchema,
  categoriesSchema,
  certificationsSchema,
  clientsSchema,
  equipmentListSchema,
  facilitiesSchema,
  faqsSchema,
  industriesSchema,
  legalSchema,
  officesSchema,
  openingsSchema,
  presenceSchema,
  processSchema,
  productsSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  timelineSchema,
  trustBadgesSchema,
  type Brochure,
  type CaseStudy,
  type Category,
  type Certification,
  type Client,
  type Equipment,
  type Facility,
  type Faq,
  type Industry,
  type LegalKey,
  type LegalPage,
  type Milestone,
  type Office,
  type Opening,
  type PresencePoint,
  type ProcessStep,
  type Product,
  type Site,
  type Stat,
  type TeamMember,
  type Testimonial,
  type TrustBadge,
  type UiStrings,
} from "./schema";
import { fillTemplate } from "./template";

/* -------------------------------------------------------------------------- */
/* Loading + validation                                                       */
/* -------------------------------------------------------------------------- */

function parse<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/** Load + validate once per process. */
function once<T>(load: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | undefined;
  return () => {
    cached ??= load().catch((error: unknown) => {
      cached = undefined; // do not cache failures
      throw error;
    });
    return cached;
  };
}

const loadSite = once(async () =>
  parse("content/site.json", siteSchema, (await import("@content/site.json")).default),
);
const loadLegal = once(async () =>
  parse("content/legal.json", legalSchema, (await import("@content/legal.json")).default),
);
const loadProducts = once(async () =>
  parse("data/products.json", productsSchema, (await import("@data/products.json")).default),
);
const loadCategories = once(async () =>
  parse("data/categories.json", categoriesSchema, (await import("@data/categories.json")).default),
);
const loadIndustries = once(async () =>
  parse("data/industries.json", industriesSchema, (await import("@data/industries.json")).default),
);
const loadBrochures = once(async () =>
  parse("data/brochures.json", brochuresSchema, (await import("@data/brochures.json")).default),
);
const loadCertifications = once(async () =>
  parse("data/certifications.json", certificationsSchema, (await import("@data/certifications.json")).default),
);
const loadFacilities = once(async () =>
  parse("data/facilities.json", facilitiesSchema, (await import("@data/facilities.json")).default),
);
const loadEquipmentList = once(async () =>
  parse("data/equipment.json", equipmentListSchema, (await import("@data/equipment.json")).default),
);
const loadClients = once(async () =>
  parse("data/clients.json", clientsSchema, (await import("@data/clients.json")).default),
);
const loadCaseStudies = once(async () =>
  parse("data/case-studies.json", caseStudiesSchema, (await import("@data/case-studies.json")).default),
);
const loadTimeline = once(async () =>
  parse("data/timeline.json", timelineSchema, (await import("@data/timeline.json")).default),
);
const loadOpenings = once(async () =>
  parse("data/openings.json", openingsSchema, (await import("@data/openings.json")).default),
);
const loadOffices = once(async () =>
  parse("data/offices.json", officesSchema, (await import("@data/offices.json")).default),
);
const loadPresence = once(async () =>
  parse("data/presence.json", presenceSchema, (await import("@data/presence.json")).default),
);
const loadTeam = once(async () =>
  parse("data/team.json", teamSchema, (await import("@data/team.json")).default),
);
const loadTestimonials = once(async () =>
  parse("data/testimonials.json", testimonialsSchema, (await import("@data/testimonials.json")).default),
);
const loadFaqs = once(async () =>
  parse("data/faqs.json", faqsSchema, (await import("@data/faqs.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
);
const loadTrustBadges = once(async () =>
  parse("data/trust-badges.json", trustBadgesSchema, (await import("@data/trust-badges.json")).default),
);
const loadProcess = once(async () =>
  parse("data/process.json", processSchema, (await import("@data/process.json")).default),
);

/* -------------------------------------------------------------------------- */
/* Site                                                                       */
/* -------------------------------------------------------------------------- */

export async function getSite(): Promise<Site> {
  return loadSite();
}

export async function getUi(): Promise<UiStrings> {
  return (await loadSite()).ui;
}

export async function getPage<K extends keyof Site["pages"]>(key: K): Promise<Site["pages"][K]> {
  return (await loadSite()).pages[key];
}

/** Values available to {{placeholders}} in legal.json and {name}/{year} in site.json strings. */
export async function getTemplateVars(): Promise<Record<string, string>> {
  const site = await loadSite();
  const a = site.contact.address;
  const address = [a.street, a.locality, `${a.city} ${a.postalCode}`, a.region, a.country]
    .filter(Boolean)
    .join(", ");
  return {
    url: site.url,
    year: String(new Date().getFullYear()),
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
}

/* -------------------------------------------------------------------------- */
/* Collections                                                                */
/* -------------------------------------------------------------------------- */

export async function getProducts(filter: { category?: string; industry?: string; featured?: boolean } = {}): Promise<Product[]> {
  return (await loadProducts()).filter(
    (p) =>
      (!filter.category || p.category === filter.category) &&
      (!filter.industry || p.industries.includes(filter.industry)) &&
      (!filter.featured || p.featured),
  );
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await loadProducts()).find((p) => p.slug === slug);
}

/** Same-category products first, then the rest, excluding the product itself. */
export async function getRelatedProducts(product: Product, limit = 3): Promise<Product[]> {
  const others = (await loadProducts()).filter((p) => p.slug !== product.slug);
  const same = others.filter((p) => p.category === product.category);
  return [...same, ...others.filter((p) => p.category !== product.category)].slice(0, limit);
}

export async function getCategories(): Promise<Category[]> {
  return loadCategories();
}

export async function getIndustries(filter: { featured?: boolean } = {}): Promise<Industry[]> {
  return (await loadIndustries()).filter((i) => !filter.featured || i.featured);
}

export async function getBrochures(filter: { featured?: boolean } = {}): Promise<Brochure[]> {
  return (await loadBrochures()).filter((b) => !filter.featured || b.featured);
}

export async function getBrochure(slug: string): Promise<Brochure | undefined> {
  return (await loadBrochures()).find((b) => b.slug === slug);
}

export async function getCertifications(): Promise<Certification[]> {
  return loadCertifications();
}

export async function getFacilities(): Promise<Facility[]> {
  return loadFacilities();
}

export async function getEquipment(): Promise<Equipment[]> {
  return loadEquipmentList();
}

export async function getClients(): Promise<Client[]> {
  return loadClients();
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return loadCaseStudies();
}

export async function getTimeline(): Promise<Milestone[]> {
  return loadTimeline();
}

export async function getOpenings(): Promise<Opening[]> {
  return loadOpenings();
}

export async function getOffices(): Promise<Office[]> {
  return loadOffices();
}

export async function getPresence(): Promise<PresencePoint[]> {
  return loadPresence();
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

/** Testimonials, optionally only those tagged with a product slug. */
export async function getTestimonials(filter: { product?: string } = {}): Promise<Testimonial[]> {
  return (await loadTestimonials()).filter((t) => !filter.product || t.product === filter.product);
}

/** All FAQs, or (with a product slug) the ones tagged for that product. */
export async function getFaqs(product?: string): Promise<Faq[]> {
  const faqs = await loadFaqs();
  return product ? faqs.filter((f) => f.products?.includes(product)) : faqs;
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

export async function getTrustBadges(): Promise<TrustBadge[]> {
  return loadTrustBadges();
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return loadProcess();
}

/** Collections whose items have a slug and can be fetched one by one. */
type SluggedCollections = {
  products: Product;
  brochures: Brochure;
};

const itemResolvers: {
  [C in keyof SluggedCollections]: (slug: string) => Promise<SluggedCollections[C] | undefined>;
} = {
  products: getProduct,
  brochures: getBrochure,
};

/** Generic single-item lookup by slug. Returns undefined when not found. */
export async function getItem<C extends keyof SluggedCollections>(
  collection: C,
  slug: string,
): Promise<SluggedCollections[C] | undefined> {
  const resolve: (slug: string) => Promise<SluggedCollections[C] | undefined> = itemResolvers[collection];
  return resolve(slug);
}

/* -------------------------------------------------------------------------- */
/* Legal pages                                                                */
/* -------------------------------------------------------------------------- */

function fillLegalPage(page: LegalPage, vars: Record<string, string>): LegalPage {
  const fill = (s: string) => fillTemplate(s, vars, `content/legal.json (${page.key})`);
  return {
    ...page,
    title: fill(page.title),
    description: fill(page.description),
    intro: page.intro.map(fill),
    sections: page.sections.map((section) => ({
      heading: fill(section.heading),
      paragraphs: section.paragraphs.map(fill),
      list: section.list.map(fill),
    })),
  };
}

/** Legal pages enabled in site.json compliance.legalPages, with placeholders filled in. */
export async function getLegalPages(): Promise<LegalPage[]> {
  const [site, legal, vars] = await Promise.all([loadSite(), loadLegal(), getTemplateVars()]);
  const enabled = site.compliance.legalPages;
  return legal.pages
    .filter((page) => enabled[page.key as LegalKey])
    .map((page) => fillLegalPage(page, vars));
}

export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  return (await getLegalPages()).find((p) => p.slug === slug);
}
