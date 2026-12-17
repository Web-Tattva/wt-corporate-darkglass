import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { CaseStudiesSection } from "@/components/sections/corporate-sections";
import { ClientLogoWall } from "@/components/features/client-logo-wall";
import { Section } from "@/components/primitives";
import { getCaseStudies, getClients, getProducts, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/clients";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.clients;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function ClientsPage() {
  const [site, shared, clients, studies, products] = await Promise.all([getSite(), sharedSections(), getClients(), getCaseStudies(), getProducts()]);
  const { ui } = site;
  const page = site.pages.clients;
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
          clientWall: ({ tone, id }) => (
            <Section tone={tone} aria-label={page.header.title} id={id}>
              <ClientLogoWall clients={clients} sampleLabel={ui.sampleBadge} showIndustry />
            </Section>
          ),
          caseStudies: (ctx) => (
            <CaseStudiesSection
              {...ctx}
              copy={page.caseStudies}
              studies={studies}
              products={products}
              labels={ui.clients}
              sampleLabel={ui.sampleBadge}
            />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
