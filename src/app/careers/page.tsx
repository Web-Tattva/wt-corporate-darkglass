import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { OpeningsSection } from "@/components/sections/form-sections";
import { ValuesSection } from "@/components/sections/values-section";
import { getLegalPages, getOpenings, getSite } from "@/lib/data";
import { privacyHref } from "@/lib/site-utils";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/careers";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.careers;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function CareersPage() {
  const [site, shared, openings, legalPages] = await Promise.all([getSite(), sharedSections(), getOpenings(), getLegalPages()]);
  const { ui } = site;
  const page = site.pages.careers;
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
          perks: (ctx) => <ValuesSection {...ctx} values={page.perks} />,
          openings: (ctx) => (
            <OpeningsSection
              {...ctx}
              copy={page.openings}
              openings={openings}
              site={site}
              privacyHref={privacyHref(legalPages)}
              openApplication={page.openApplication}
            />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
