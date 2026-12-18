import Link from "next/link";

import { Icon, Image } from "@/components/primitives";
import type { Product } from "@/lib/schema";
import { productPath } from "@/lib/routes";

type ProductCardProps = {
  product: Product;
  categoryName?: string;
  learnMoreLabel: string;
  headingLevel?: 2 | 3;
};

/** Product tile: image, model code, title, summary, two key specs and price. */
export function ProductCard({ product, categoryName, learnMoreLabel, headingLevel = 3 }: ProductCardProps) {
  const Title = `h${headingLevel}` as const;
  const keySpecs = product.specs.slice(0, 2);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden glass-card glass-hover rounded-xl focus-within:ring-2 focus-within:ring-ring/60">
      <div className="relative overflow-hidden bg-muted">
        <Image
          image={product.image}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-full border border-stage-foreground/15 bg-stage/85 px-2.5 py-1 font-mono text-xs font-semibold text-stage-accent">
          {product.model}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {categoryName ? <p className="text-xs font-semibold tracking-wider text-highlight uppercase">{categoryName}</p> : null}
        <Title className="font-heading text-lg leading-snug font-bold">
          <Link href={productPath(product.slug)} className="after:absolute after:inset-0">
            {product.title}
          </Link>
        </Title>
        <p className="text-sm text-muted-foreground">{product.summary}</p>
        {keySpecs.length > 0 ? (
          <dl className="grid grid-cols-2 gap-2 border-t border-glass-border pt-3 text-xs">
            {keySpecs.map((s) => (
              <div key={s.label}>
                <dt className="text-muted-foreground">{s.label}</dt>
                <dd className="font-mono font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-3 pt-2 text-sm">
          {product.price ? <span className="font-semibold">{product.price}</span> : <span />}
          <span className="inline-flex items-center gap-1 font-medium text-primary" aria-hidden="true">
            {learnMoreLabel}
            <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
