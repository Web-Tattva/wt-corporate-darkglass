import { Grid, Section } from "@/components/primitives";
import type { Category, Product } from "@/lib/schema";

import { ProductCard } from "./product-card";
import type { SectionBaseProps } from "./types";

type ProductCatalogProps = SectionBaseProps & {
  products: Product[];
  categories: Category[];
  labels: { allCategories: string; learnMore: string; empty: string };
};

/**
 * Products index: category chips (in-page links, no JavaScript) and one block per category.
 * Categories without products are skipped.
 */
export function ProductCatalog({ products, categories, labels, tone, id }: ProductCatalogProps) {
  const groups = categories
    .map((category) => ({ category, items: products.filter((p) => p.category === category.slug) }))
    .filter((g) => g.items.length > 0);
  if (groups.length === 0) {
    return (
      <Section tone={tone}>
        <p className="text-center text-muted-foreground">{labels.empty}</p>
      </Section>
    );
  }
  return (
    <Section tone={tone} aria-labelledby={id}>
      <h2 id={id} className="sr-only">
        {labels.allCategories}
      </h2>
      <nav aria-label={labels.allCategories} className="mb-10">
        <ul className="flex flex-wrap gap-2">
          {groups.map(({ category, items }) => (
            <li key={category.slug}>
              <a
                href={`#${category.slug}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-glass-border bg-glass px-3.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                {category.name}
                <span className="font-mono text-xs text-muted-foreground">{items.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-col gap-14">
        {groups.map(({ category, items }) => (
          <section key={category.slug} id={category.slug} aria-labelledby={`${id}-${category.slug}`} className="scroll-mt-24">
            <div className="mb-6 flex flex-col gap-1 border-l-4 border-highlight pl-4">
              <h3 id={`${id}-${category.slug}`} className="font-heading text-2xl font-bold">
                {category.name}
              </h3>
              <p className="text-muted-foreground">{category.summary}</p>
            </div>
            <Grid cols={3}>
              {items.map((product) => (
                // No <Reveal>: the first category is above the fold.
                <ProductCard key={product.slug} product={product} learnMoreLabel={labels.learnMore} headingLevel={3} />
              ))}
            </Grid>
          </section>
        ))}
      </div>
    </Section>
  );
}
