import { Reveal } from "@/components/motion/reveal";
import { Grid, Section, SectionHeading } from "@/components/primitives";
import type { Category, Product, SectionCopy } from "@/lib/schema";

import { ProductCard } from "./product-card";
import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type ProductsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  products: Product[];
  categories: Category[];
  learnMoreLabel: string;
  viewAll?: ViewAllLink;
};

/** Grid of product cards (featured products on home, related products on a product page). */
export function ProductsSection({ copy, products, categories, learnMoreLabel, viewAll, tone, id }: ProductsSectionProps) {
  if (products.length === 0) return null;
  const names = Object.fromEntries(categories.map((c) => [c.slug, c.name]));
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} align="left" />
      <Grid cols={3}>
        {products.map((product) => (
          <Reveal key={product.slug} className="h-full">
            <ProductCard product={product} categoryName={names[product.category]} learnMoreLabel={learnMoreLabel} />
          </Reveal>
        ))}
      </Grid>
      <ViewAll link={viewAll} />
    </Section>
  );
}
