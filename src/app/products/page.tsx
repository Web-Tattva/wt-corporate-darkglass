import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { ProductCatalog } from "@/components/sections/product-catalog";
import { getCategories, getProducts, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/products";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.products;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function ProductsPage() {
  const [site, shared, products, categories] = await Promise.all([getSite(), sharedSections({ showAll: true }), getProducts(), getCategories()]);
  const { ui } = site;
  const page = site.pages.products;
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
          catalog: (ctx) => (
            <ProductCatalog
              {...ctx}
              products={products}
              categories={categories}
              labels={{ allCategories: ui.products.allCategories, learnMore: ui.learnMore, empty: ui.products.empty }}
            />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
