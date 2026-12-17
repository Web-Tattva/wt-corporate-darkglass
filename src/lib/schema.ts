/**
 * zod schemas for every content file (content/*.json, data/*.json) and for form input.
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 *
 * This file is imported by client components (contact form), so keep it free of
 * heavy imports: only zod and plain string lists.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

/** Internal path ("/about"), in-page anchor ("#contact"), or absolute http(s)/mailto/tel URL. */
export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

/** Image path in /public (starts with "/") or an absolute https URL. */
export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const daySchema = z.enum(DAYS);

export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(), // "" is allowed for purely decorative images
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  /** Optional tiny base64 placeholder. If omitted, a neutral shimmer is used. */
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  title: text,
  subtitle: text.optional(),
});

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(), // area / neighbourhood, may be ""
  city: text,
  region: text, // state / province
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({ Mo: text, Tu: text, We: text, Th: text, Fr: text, Sa: text, Su: text }),
  map: z.strictObject({ load: text, note: text, iframeTitle: text }),
  video: z.strictObject({ play: text }),
  cookie: z.strictObject({ message: text, accept: text, decline: text, policyLink: text }),
  form: z.strictObject({
    labels: z.strictObject({
      name: text,
      phone: text,
      email: text,
      service: text,
      message: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      message: z.string(),
    }),
    optional: text,
    selectService: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    errorMessage: text,
    errors: z.strictObject({
      required: text,
      invalidEmail: text,
      invalidPhone: text,
      tooShort: text,
      tooLong: text,
      consent: text,
      fileType: text,
      fileSize: text,
      fileCount: text,
    }),
  }),
  footer: z.strictObject({ contact: text, legal: text, followUs: text, gstin: text, cin: text }),
  legal: z.strictObject({ lastUpdated: text }),
  notFound: z.strictObject({ code: text, title: text, message: text, cta: text }),
  /** Product cards, product page and spec tables. */
  products: z.strictObject({
    allCategories: text,
    specifications: text,
    /** Column headers of a spec table. */
    parameter: text,
    value: text,
    highlights: text,
    applications: text,
    leadTime: text,
    priceFrom: text,
    model: text,
    requestQuote: text,
    downloadBrochure: text,
    related: text,
    /** Shown when a category filter has no products. */
    empty: text,
  }),
  brochure: z.strictObject({
    download: text,
    /** {count} */
    pages: text,
    fileType: text,
  }),
  certifications: z.strictObject({ issuer: text, validUntil: text, scope: text, certificateNo: text }),
  presence: z.strictObject({
    /** Legend labels per point kind. */
    kinds: z.strictObject({ headquarters: text, plant: text, office: text, dealer: text, export: text }),
    mapLabel: text,
  }),
  careers: z.strictObject({
    location: text,
    type: text,
    experience: text,
    department: text,
    apply: text,
    applyFor: text,
    responsibilities: text,
    requirements: text,
    noOpenings: text,
  }),
  upload: z.strictObject({
    /** Drop-zone text. */
    drop: text,
    browse: text,
    /** {types} {size} {count} */
    hint: text,
    /** Hint when only one file is allowed: {types} {size} */
    hintSingle: text,
    remove: text,
    /** Visually hidden list label. */
    selected: text,
  }),
  rfq: z.strictObject({
    labels: z.strictObject({
      company: text,
      name: text,
      designation: text,
      email: text,
      phone: text,
      city: text,
      product: text,
      quantity: text,
      requiredBy: text,
      requirements: text,
      drawings: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      company: z.string(),
      requirements: z.string(),
      city: z.string(),
    }),
    groups: z.strictObject({ company: text, requirement: text, files: text }),
    selectProduct: text,
    otherProduct: text,
    submit: text,
    submitting: text,
    successTitle: text,
    /** {reference} {name} */
    successMessage: text,
    referenceLabel: text,
    startOver: text,
  }),
  apply: z.strictObject({
    labels: z.strictObject({
      name: text,
      email: text,
      phone: text,
      experience: text,
      resume: text,
      note: text,
      consent: text,
    }),
    submit: text,
    submitting: text,
    successTitle: text,
    /** {reference} {role} */
    successMessage: text,
  }),
  equipment: z.strictObject({ name: text, capacity: text, count: text }),
  offices: z.strictObject({ kinds: z.strictObject({ headquarters: text, plant: text, office: text, warehouse: text }) }),
  clients: z.strictObject({ challenge: text, solution: text, result: text, industry: text }),
});

/* Section keys. Each page lists the sections it renders, in order, in site.json
 * (pages.<page>.sections). Shared sections can appear on any page; page sections only
 * on their own page. See src/components/sections/registry.tsx. */
export const SHARED_SECTION_KEYS = [
  "trustBadges",
  "products",
  "industries",
  "stats",
  "process",
  "infrastructure",
  "certifications",
  "clients",
  "presence",
  "brochures",
  "testimonials",
  "leadership",
  "faq",
  "cta",
] as const;
export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

export const PAGE_SECTION_KEYS = {
  home: ["hero"],
  about: ["story", "timeline", "values"],
  products: ["catalog"],
  productDetail: ["overview", "specs", "applications", "brochure", "related"],
  industries: ["industryList"],
  infrastructure: ["facilityList", "equipment"],
  quality: ["qualityIntro", "certificationList"],
  clients: ["clientWall", "caseStudies"],
  careers: ["perks", "openings"],
  rfq: ["rfqForm"],
  faq: ["faqList"],
  contact: ["contactMain", "offices", "map"],
} as const satisfies Record<string, readonly string[]>;
export type PageSectionsKey = keyof typeof PAGE_SECTION_KEYS;
export type SectionKeyFor<P extends PageSectionsKey> =
  | SharedSectionKey
  | (typeof PAGE_SECTION_KEYS)[P][number];

/** Ordered, unique list of section keys allowed on page P. */
function sectionsFor<P extends PageSectionsKey>(page: P) {
  const allowed = [...SHARED_SECTION_KEYS, ...PAGE_SECTION_KEYS[page]] as unknown as [
    SectionKeyFor<P>,
    ...SectionKeyFor<P>[],
  ];
  return z
    .array(z.enum(allowed))
    .min(1)
    .refine((keys) => new Set(keys).size === keys.length, "Each section may appear only once per page");
}

const itemsCopy = sectionCopySchema.extend({
  items: z.array(z.strictObject({ icon: iconName, title: text, description: text })).max(8),
});

/**
 * Hero "showcase": a glass dashboard window drawn in HTML/CSS from this JSON (no image).
 * It is the signature moment of the Dark Premium Glass style. For a software company it
 * shows the product; for a plant, a warehouse or a solar EPC it can show a production,
 * fleet or generation dashboard. Every word and number is content.
 */
export const heroShowcaseSchema = z
  .strictObject({
    /** Accessible name of the whole figure (it is decorative UI with real text). */
    label: text,
    windowTitle: text,
    /** Status pill in the window bar, e.g. "All systems operational". */
    status: text,
    /** Sidebar items; the first one is shown as active. Hidden on small phones. */
    nav: z.array(z.strictObject({ icon: iconName, label: text })).min(1).max(6),
    kpis: z
      .array(
        z.strictObject({
          label: text,
          value: text,
          delta: text.optional(),
          trend: z.enum(["up", "down", "flat"]).optional(),
        }),
      )
      .min(1)
      .max(4),
    chart: z.strictObject({
      title: text,
      caption: text.optional(),
      labels: z.array(text).min(2).max(12),
      /** Bar heights in percent (0–100), one per label. */
      values: z.array(z.number().min(0).max(100)).min(2).max(12),
    }),
    feed: z.strictObject({
      title: text,
      items: z
        .array(z.strictObject({ title: text, meta: text, status: z.enum(["ok", "warn", "info"]) }))
        .max(4),
    }),
    /** Floating glass chips around the window (desktop only). */
    chips: z.array(z.strictObject({ icon: iconName, label: text })).max(2),
  })
  .refine((v) => v.chart.labels.length === v.chart.values.length, {
    message: "chart.labels and chart.values must have the same length",
    path: ["chart", "values"],
  });

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    sections: sectionsFor("home"),
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      /** Part of `title` drawn with the glowing gradient. */
      titleAccent: text.optional(),
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      highlights: z.array(text).max(4),
      showcase: heroShowcaseSchema,
    }).refine((h) => !h.titleAccent || h.title.includes(h.titleAccent), {
      message: "titleAccent must be part of title",
      path: ["titleAccent"],
    }),
  }),
  about: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("about"),
    story: z.strictObject({
      title: text,
      paragraphs: z.array(text).min(1),
      image: imageSchema.optional(),
    }),
    timeline: sectionCopySchema,
    values: itemsCopy,
  }),
  products: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("products"),
    detail: z.strictObject({
      sections: sectionsFor("productDetail"),
      specsTitle: text,
      specsSubtitle: text.optional(),
      applicationsTitle: text,
      brochureTitle: text,
      relatedTitle: text,
      quoteNote: text,
    }),
  }),
  industries: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("industries"),
    productsLabel: text,
  }),
  infrastructure: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("infrastructure"),
    equipment: sectionCopySchema,
    capabilitiesLabel: text,
    areaLabel: text,
  }),
  quality: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("quality"),
    intro: z.strictObject({
      title: text,
      paragraphs: z.array(text).min(1),
      points: z.array(text).max(6),
      image: imageSchema.optional(),
    }),
    certifications: sectionCopySchema,
  }),
  clients: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("clients"),
    caseStudies: sectionCopySchema,
  }),
  careers: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("careers"),
    perks: itemsCopy,
    openings: sectionCopySchema,
    /** Shown under the openings, e.g. "No match? Email your CV to ...". */
    openApplication: text.optional(),
  }),
  rfq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("rfq"),
    form: sectionCopySchema,
    asideTitle: text,
    asidePoints: z.array(text).max(6),
  }),
  faq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("faq"),
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("contact"),
    form: sectionCopySchema,
    info: sectionCopySchema,
    offices: sectionCopySchema,
    map: sectionCopySchema,
  }),
});

/** Copy for shared sections, used on every page that lists them. */
const blocksSchema = z.strictObject({
  trustBadges: sectionCopySchema,
  products: sectionCopySchema,
  industries: sectionCopySchema,
  stats: sectionCopySchema,
  process: sectionCopySchema,
  infrastructure: sectionCopySchema,
  certifications: sectionCopySchema,
  clients: sectionCopySchema,
  presence: sectionCopySchema,
  brochures: sectionCopySchema,
  testimonials: sectionCopySchema,
  leadership: sectionCopySchema,
  faq: sectionCopySchema,
  cta: z.strictObject({
    title: text,
    subtitle: text.optional(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
  }),
});

export const siteSchema = z.strictObject({
  /** Canonical production origin, no trailing slash. Used for canonical URLs, sitemap, OG. */
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  /** BCP 47 locale for <html lang> and Open Graph, e.g. en-IN. */
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text.max(500),
    category: z.enum(BUSINESS_CATEGORIES),
    /** Optional schema.org type override, e.g. "Dentist". Wins over the category mapping. */
    schemaType: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    /** schema.org priceRange, e.g. "₹₹" */
    priceRange: text.optional(),
    /** Optional logo. If omitted, the business name is shown as text. */
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    /** Display format, e.g. "+91 98765 43210". tel: link is derived from it. */
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    /** Digits only with country code, no +, e.g. 919876543210. */
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    /** Prefilled WhatsApp message. {name} is replaced with the business name. */
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: z.strictObject({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    hours: z.array(hoursSchema),
    hoursNote: text.optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  youtube: z.strictObject({
    channelUrl: z.url({ protocol: /^https$/ }).optional(),
    featuredVideoId: z
      .string()
      .regex(/^[\w-]{11}$/, "11-character YouTube video id")
      .optional(),
    featuredVideoTitle: text.optional(),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    /** {year} and {name} are replaced at build time. */
    copyright: text,
  }),
  seo: z.strictObject({
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    jurisdiction: text,
    gstin: text.optional(),
    /** Corporate Identity Number (Indian companies), shown in the footer. */
    cin: text.optional(),
    grievanceOfficer: z.strictObject({ name: text, email: z.email() }).optional(),
  }),
  features: z.strictObject({
    /** Lite mode: no reveal animations, smooth scroll, animated glow, count-up or backdrop blur. */
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
    /** Animated (Framer Motion) glow orbs behind the hero; static glow when false. */
    heroGlow: z.boolean(),
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
    /** Colour preset from src/theme/tokens.ts COLOR_PRESETS. Font pairing: src/theme/fonts.ts. */
    colorPreset: z.enum(COLOR_PRESET_NAMES),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    /** Optional HTTPS endpoint for form JSON (POST). Empty = mock responses. */
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: blocksSchema,
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type Blocks = Site["blocks"];
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];
export type HeroShowcase = z.infer<typeof heroShowcaseSchema>;
export type ItemsCopy = z.infer<typeof itemsCopy>;

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

/** `sample: true` marks placeholder content that must be replaced before a site goes live. */
const sample = z.boolean();
const geo = z.strictObject({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) });

/** One row of a spec table. `group` splits long tables into titled blocks. */
export const specSchema = z.strictObject({ group: text.optional(), label: text, value: text });

export const categorySchema = z.strictObject({ slug, name: text, summary: text.max(240) });

export const productSchema = z.strictObject({
  slug,
  /** Model code, e.g. "VT-250". */
  model: text,
  title: text,
  /** Slug in data/categories.json. */
  category: slug,
  summary: text.max(220),
  description: z.array(text).min(1),
  icon: iconName,
  image: imageSchema,
  highlights: z.array(text).max(8),
  specs: z.array(specSchema).min(1),
  applications: z.array(text),
  /** Slugs in data/industries.json. */
  industries: z.array(slug),
  /** Display string, e.g. "From ₹18.5 lakh + GST". Omit to hide. */
  price: text.optional(),
  /** Display string, e.g. "8–10 weeks". */
  leadTime: text.optional(),
  /** Slug in data/brochures.json. */
  brochure: slug.optional(),
  featured: z.boolean(),
  seo: pageSeoSchema.optional(),
});

export const industrySchema = z.strictObject({
  slug,
  name: text,
  icon: iconName,
  summary: text.max(260),
  image: imageSchema.optional(),
  /** Typical jobs for this industry. */
  points: z.array(text).max(5),
  featured: z.boolean(),
});

export const brochureSchema = z.strictObject({
  slug,
  title: text,
  description: text.max(200),
  /** File in /public, e.g. /brochures/vt-250.pdf. */
  file: imageSrc,
  /** Display string, e.g. "1.2 MB". */
  size: text,
  pages: z.number().int().positive(),
  /** Display string, e.g. "PDF". */
  format: text,
  featured: z.boolean(),
});

export const certificationSchema = z.strictObject({
  name: text,
  /** Short mark shown on the badge, e.g. "ISO 9001". */
  code: text,
  issuer: text,
  scope: text,
  certificateNo: text.optional(),
  /** Display date, e.g. "Mar 2028". */
  validUntil: text.optional(),
  icon: iconName,
  sample,
});

export const facilitySchema = z.strictObject({
  slug,
  name: text,
  location: text,
  /** Display string, e.g. "1,20,000 sq ft". */
  area: text,
  summary: text.max(300),
  image: imageSchema,
  capabilities: z.array(text).max(8),
});

export const equipmentSchema = z.strictObject({
  name: text,
  /** e.g. "CNC" or "Fabrication". */
  group: text,
  capacity: text,
  count: z.number().int().positive(),
});

export const clientSchema = z.strictObject({
  name: text,
  industry: text,
  /** Wordmark style for the typographic logo tile (no real logos are shipped). */
  style: z.enum(["serif", "sans", "mono", "wide"]),
  sample,
});

export const caseStudySchema = z.strictObject({
  slug,
  client: text,
  industry: text,
  title: text,
  challenge: text,
  solution: text,
  result: text,
  /** Product slugs used. */
  products: z.array(slug),
  metric: z.strictObject({ value: text, label: text }).optional(),
  sample,
});

export const milestoneSchema = z.strictObject({ year: text, title: text, description: text });

export const openingSchema = z.strictObject({
  slug,
  title: text,
  department: text,
  location: text,
  /** e.g. "Full-time". */
  type: text,
  experience: text,
  summary: text.max(300),
  responsibilities: z.array(text).min(1),
  requirements: z.array(text).min(1),
});

export const OFFICE_KINDS = ["headquarters", "plant", "office", "warehouse"] as const;
export const officeSchema = z.strictObject({
  name: text,
  kind: z.enum(OFFICE_KINDS),
  address: text,
  phone: text.regex(/^\+?[\d\s\-()]{7,20}$/),
  email: z.email().optional(),
  hours: text.optional(),
  geo,
});

export const PRESENCE_KINDS = ["headquarters", "plant", "office", "dealer", "export"] as const;
export const presencePointSchema = z.strictObject({
  name: text,
  kind: z.enum(PRESENCE_KINDS),
  geo,
});

export const teamMemberSchema = z.strictObject({
  name: text,
  role: text,
  bio: text.optional(),
  image: imageSchema.optional(),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  /** Company + designation line, e.g. "Plant Head, a Tier-1 auto supplier". */
  company: text.optional(),
  location: text.optional(),
  quote: text,
  rating: z.number().int().min(1).max(5),
  /** Optional product slug. */
  product: slug.optional(),
  date: text.optional(),
  sample,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
  /** Product slugs this question also appears on. */
  products: z.array(slug).optional(),
});

export const trustBadgeSchema = z.strictObject({
  icon: iconName,
  title: text,
  detail: text.optional(),
});

export const processStepSchema = z.strictObject({
  icon: iconName,
  title: text,
  description: text,
});

/** Animated number. `value` counts up from 0; prefix/suffix are static. */
export const statSchema = z.strictObject({
  value: z.number().nonnegative(),
  decimals: z.number().int().min(0).max(2).optional(),
  prefix: z.string().optional(),
  suffix: z.string().optional(),
  label: text,
  sample,
});

export const productsSchema = z.array(productSchema);
export const categoriesSchema = z.array(categorySchema);
export const industriesSchema = z.array(industrySchema);
export const brochuresSchema = z.array(brochureSchema);
export const certificationsSchema = z.array(certificationSchema);
export const facilitiesSchema = z.array(facilitySchema);
export const equipmentListSchema = z.array(equipmentSchema);
export const clientsSchema = z.array(clientSchema);
export const caseStudiesSchema = z.array(caseStudySchema);
export const timelineSchema = z.array(milestoneSchema);
export const openingsSchema = z.array(openingSchema);
export const officesSchema = z.array(officeSchema);
export const presenceSchema = z.array(presencePointSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const faqsSchema = z.array(faqSchema);
export const statsSchema = z.array(statSchema);
export const trustBadgesSchema = z.array(trustBadgeSchema);
export const processSchema = z.array(processStepSchema);

export type Spec = z.infer<typeof specSchema>;
export type Product = z.infer<typeof productSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Industry = z.infer<typeof industrySchema>;
export type Brochure = z.infer<typeof brochureSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Facility = z.infer<typeof facilitySchema>;
export type Equipment = z.infer<typeof equipmentSchema>;
export type Client = z.infer<typeof clientSchema>;
export type CaseStudy = z.infer<typeof caseStudySchema>;
export type Milestone = z.infer<typeof milestoneSchema>;
export type Opening = z.infer<typeof openingSchema>;
export type Office = z.infer<typeof officeSchema>;
export type PresencePoint = z.infer<typeof presencePointSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Stat = z.infer<typeof statSchema>;
export type TrustBadge = z.infer<typeof trustBadgeSchema>;
export type ProcessStep = z.infer<typeof processStepSchema>;

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z
    .array(
      z.strictObject({
        key: z.enum(LEGAL_KEYS),
        slug,
        title: text,
        description: text.max(300),
        intro: z.array(text),
        sections: z
          .array(
            z.strictObject({
              heading: text,
              paragraphs: z.array(text).default([]),
              list: z.array(text).default([]),
            }),
          )
          .min(1),
      }),
    )
    .refine(
      (pages) => LEGAL_KEYS.every((k) => pages.filter((p) => p.key === k).length === 1),
      `Exactly one page per key: ${LEGAL_KEYS.join(", ")}`,
    ),
});

export type Legal = z.infer<typeof legalSchema>;
export type LegalPage = Legal["pages"][number];

/* -------------------------------------------------------------------------- */
/* Forms                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Error messages are codes (keys of ui.form.errors in site.json), not text,
 * so the same schema works on client and server and copy stays in JSON.
 */
export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

const nameField = z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong"));
const phoneField = z
  .string()
  .trim()
  .min(1, err("required"))
  .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone"));
const consentField = z.boolean().refine((v) => v, err("consent"));

export const contactFormSchema = z.object({
  name: nameField,
  phone: phoneField,
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  service: z.string().max(120, err("tooLong")),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: consentField,
  /** Honeypot: real users never fill this hidden field. */
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;

/**
 * Attached files (UI only). Only name/size/type travel with the mock submission;
 * a backend would upload the File objects themselves.
 */
export const fileMetaSchema = z.object({ name: z.string(), size: z.number(), type: z.string() });
export type FileMeta = z.infer<typeof fileMetaSchema>;

/** Upload limits shared by the RFQ and job application forms. */
export const UPLOAD_LIMITS = {
  rfq: { accept: [".pdf", ".dwg", ".dxf", ".step", ".stp", ".jpg", ".png"], maxBytes: 10 * 1024 * 1024, maxFiles: 5 },
  resume: { accept: [".pdf", ".doc", ".docx"], maxBytes: 5 * 1024 * 1024, maxFiles: 1 },
} as const;

export const rfqFormSchema = z.object({
  companyName: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(120, err("tooLong")),
  name: nameField,
  designation: z.string().trim().max(80, err("tooLong")),
  email: z.email(err("invalidEmail")).max(120, err("tooLong")),
  phone: phoneField,
  city: z.string().trim().min(1, err("required")).max(80, err("tooLong")),
  product: z.string().min(1, err("required")),
  quantity: z.string().trim().regex(/^[1-9]\d{0,3}$/, err("required")),
  requiredBy: z.string(),
  requirements: z.string().trim().min(1, err("required")).min(20, err("tooShort")).max(3000, err("tooLong")),
  files: z.array(fileMetaSchema).max(UPLOAD_LIMITS.rfq.maxFiles, err("fileCount")),
  consent: consentField,
  company: z.string().max(0).optional(),
});

export type RfqFormInput = z.input<typeof rfqFormSchema>;
export type RfqFormValues = z.output<typeof rfqFormSchema>;

export const applyFormSchema = z.object({
  role: z.string().min(1),
  name: nameField,
  email: z.email(err("invalidEmail")).max(120, err("tooLong")),
  phone: phoneField,
  experience: z.string().trim().min(1, err("required")).max(40, err("tooLong")),
  note: z.string().trim().max(1500, err("tooLong")),
  files: z.array(fileMetaSchema).min(1, err("required")).max(1, err("fileCount")),
  consent: consentField,
  company: z.string().max(0).optional(),
});

export type ApplyFormInput = z.input<typeof applyFormSchema>;
export type ApplyFormValues = z.output<typeof applyFormSchema>;

export type FormKind = "contact" | "rfq" | "apply";
export type SubmitFormResult =
  | { ok: true; reference: string }
  | { ok: false; error: "invalid" | "network" };
