import { Icon } from "@/components/primitives";
import type { Brochure, UiStrings } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";

type BrochureCardProps = {
  brochure: Brochure;
  labels: UiStrings["brochure"];
  headingLevel?: 3 | 4;
  className?: string;
};

/** Downloadable brochure: file icon, title, description, format · pages · size and a download link. */
export function BrochureCard({ brochure, labels, headingLevel = 3, className }: BrochureCardProps) {
  const Title = `h${headingLevel}` as const;
  const meta = [brochure.format, fillTemplate(labels.pages, { count: String(brochure.pages) }), brochure.size];
  return (
    <article
      className={cn(
        "group relative flex h-full gap-4 glass-card glass-hover rounded-xl p-5",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative flex h-16 w-12 shrink-0 items-end justify-center rounded-sm border-2 border-primary/30 bg-accent pb-1.5 font-mono text-[10px] font-bold text-primary"
      >
        <span className="absolute -top-0.5 -right-0.5 size-3 border-b-2 border-l-2 border-primary/30 bg-card" />
        {brochure.format}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Title className="font-heading leading-snug font-semibold">{brochure.title}</Title>
        <p className="text-sm text-muted-foreground">{brochure.description}</p>
        <p className="font-mono text-xs text-muted-foreground">{meta.join(" · ")}</p>
        <a
          href={brochure.file}
          download
          className="mt-auto inline-flex min-h-10 items-center gap-1.5 self-start pt-1 text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-lg"
        >
          <Icon name="download" className="size-4 transition-transform group-hover:translate-y-0.5" />
          {labels.download}
          <span className="sr-only">: {brochure.title} ({meta.join(", ")})</span>
        </a>
      </div>
    </article>
  );
}
