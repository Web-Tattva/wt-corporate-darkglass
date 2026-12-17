import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { ProductOverview } from "@/components/sections/product-overview";
import { ProductsSection } from "@/components/sections/products-section";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { BrochuresSection, ChecklistSection, SpecsSection } from "@/components/sections/simple-sections";
import { getBrochure, getCategories, getFaqs, getItem, getProducts, getRelatedProducts, getSite } from "@/lib/data";
import { productPath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd, productJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

/** Only slugs from data/products.json exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return slugParams(products.map((p) => p.slug));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, product] = await Promise.all([getSite(), getItem("products", slug)]);
  if (!product) return {};
  return pageMetadata(site, {
    title: product.seo?.title ?? `${product.model} ${product.title}`,
    description: product.seo?.description ?? product.summary,
    path: productPath(product.slug),
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const [site, product, categories] = await Promise.all([getSite(), getItem("products", slug), getCategories()]);
  if (!product) notFound();

  const [shared, related, brochure, faqs] = await Promise.all([
    sharedSections({ product }),
    getRelatedProducts(product),
    product.brochure ? getBrochure(product.brochure) : Promise.resolve(undefined),
    getFaqs(product.slug),
  ]);
  const { ui } = site;
  const page = site.pages.products;
  const detail = page.detail;
  const path = productPath(product.slug);
  const category = categories.find((c) => c.slug === product.category);
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: "/products" },
    { name: product.title, path },
  ];

  return (
    <>
      <PageHeader title={`${product.model} ${product.title}`} subtitle={product.summary} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList
        order={detail.sections}
        sections={{
          ...shared,
          overview: (ctx) => (
            <ProductOverview {...ctx} product={product} category={category} brochure={brochure} labels={ui.products} quoteNote={detail.quoteNote} />
          ),
          specs: (ctx) => (
            <SpecsSection
              {...ctx}
              copy={{ title: detail.specsTitle, subtitle: detail.specsSubtitle }}
              specs={product.specs}
              labels={{ parameter: ui.products.parameter, value: ui.products.value }}
            />
          ),
          applications: (ctx) => <ChecklistSection {...ctx} copy={{ title: detail.applicationsTitle }} items={product.applications} />,
          brochure: (ctx) => (
            <BrochuresSection {...ctx} copy={{ title: detail.brochureTitle }} brochures={brochure ? [brochure] : []} labels={ui.brochure} />
          ),
          related: (ctx) => (
            <ProductsSection {...ctx} copy={{ title: detail.relatedTitle }} products={related} categories={categories} learnMoreLabel={ui.learnMore} />
          ),
        }}
      />
      <JsonLd data={[productJsonLd(site, product), breadcrumbJsonLd(site, crumbs), ...(faqs.length ? [faqJsonLd(faqs)] : [])]} />
    </>
  );
}
