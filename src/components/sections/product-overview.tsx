import { Badge, Button, Heading, Icon, Image, Section, SmartLink } from "@/components/primitives";
import type { Brochure, Category, Product, UiStrings } from "@/lib/schema";
import { rfqPath } from "@/lib/routes";

import type { SectionBaseProps } from "./types";

type ProductOverviewProps = SectionBaseProps & {
  product: Product;
  category?: Category;
  brochure?: Brochure;
  labels: UiStrings["products"];
  quoteNote: string;
};

/** Product page top: image, description, key features, price / lead time and the two CTAs. */
export function ProductOverview({ product, category, brochure, labels, quoteNote, tone, id }: ProductOverviewProps) {
  const facts = [
    { label: labels.model, value: product.model },
    product.price ? { label: labels.priceFrom, value: product.price } : null,
    product.leadTime ? { label: labels.leadTime, value: product.leadTime } : null,
  ].filter((f): f is { label: string; value: string } => f !== null);

  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative">
          <Image
            image={product.image}
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] h-auto w-full rounded-2xl border border-glass-border object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full border border-stage-foreground/15 bg-stage/85 px-3 py-1 font-mono text-sm font-semibold text-stage-accent">
            {product.model}
          </span>
        </div>
        <div className="flex flex-col gap-6">
          {category ? <Badge variant="secondary" className="self-start">{category.name}</Badge> : null}
          <div className="flex flex-col gap-4">
            {product.description.map((p) => (
              <p key={p} className="text-lg text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
          {product.highlights.length > 0 ? (
            <div>
              <Heading id={id} level={2} size="sm" className="mb-3">
                {labels.highlights}
              </Heading>
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-highlight" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <h2 id={id} className="sr-only">
              {product.title}
            </h2>
          )}
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 rounded-xl border border-glass-border bg-glass p-4">
                <dt className="text-xs text-muted-foreground">{f.label}</dt>
                <dd className="font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 px-6">
              <SmartLink href={rfqPath(product.slug)}>
                {labels.requestQuote}
                <Icon name="arrow-right" className="size-4" />
              </SmartLink>
            </Button>
            {brochure ? (
              <Button asChild size="lg" variant="outline" className="h-12 px-6">
                <a href={brochure.file} download>
                  <Icon name="download" className="size-4" />
                  {labels.downloadBrochure}
                  <span className="sr-only"> ({brochure.format}, {brochure.size})</span>
                </a>
              </Button>
            ) : null}
          </div>
          <p className="text-xs text-muted-foreground">{quoteNote}</p>
        </div>
      </div>
    </Section>
  );
}
