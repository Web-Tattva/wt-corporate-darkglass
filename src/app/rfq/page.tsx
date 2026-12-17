import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { RfqSection } from "@/components/sections/form-sections";
import { getLegalPages, getProducts, getSite } from "@/lib/data";
import { privacyHref } from "@/lib/site-utils";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/rfq";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.rfq;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function RfqPage() {
  const [site, shared, products, legalPages] = await Promise.all([getSite(), sharedSections(), getProducts(), getLegalPages()]);
  const { ui } = site;
  const page = site.pages.rfq;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          rfqForm: (ctx) => (
            <RfqSection
              {...ctx}
              site={site}
              products={products.map((p) => ({ value: p.slug, label: `${p.model} · ${p.title}` }))}
              privacyHref={privacyHref(legalPages)}
            />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
