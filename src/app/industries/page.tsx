import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { IndustryList } from "@/components/sections/corporate-sections";
import { getIndustries, getProducts, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/industries";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.industries;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function IndustriesPage() {
  const [site, shared, industries, products] = await Promise.all([getSite(), sharedSections({ showAll: true }), getIndustries(), getProducts()]);
  const { ui } = site;
  const page = site.pages.industries;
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
          industryList: (ctx) => <IndustryList {...ctx} industries={industries} products={products} productsLabel={page.productsLabel} />,
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
