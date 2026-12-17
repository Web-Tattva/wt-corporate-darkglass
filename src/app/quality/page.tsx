import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { QualityIntro } from "@/components/sections/corporate-sections";
import { CertificationsSection } from "@/components/sections/simple-sections";
import { getCertifications, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/quality";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.quality;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function QualityPage() {
  const [site, shared, certifications] = await Promise.all([getSite(), sharedSections(), getCertifications()]);
  const { ui } = site;
  const page = site.pages.quality;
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
          qualityIntro: (ctx) => <QualityIntro {...ctx} intro={page.intro} />,
          certificationList: (ctx) => (
            <CertificationsSection
              {...ctx}
              copy={page.certifications}
              certifications={certifications}
              labels={ui.certifications}
              sampleLabel={ui.sampleBadge}
            />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
