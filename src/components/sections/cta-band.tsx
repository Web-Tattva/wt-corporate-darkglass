import { Button, Heading, SmartLink } from "@/components/primitives";
import type { Link } from "@/lib/schema";

type CtaBandProps = {
  title: string;
  subtitle?: string;
  primary: Link;
  secondary?: Link;
  externalLabel: string;
};

/** Closing call-to-action panel. */
export function CtaBand({ title, subtitle, primary, secondary, externalLabel }: CtaBandProps) {
  return (
    <div className="bg-grid-glow glow-ring flex flex-col items-center gap-6 overflow-hidden rounded-3xl bg-stage px-6 py-12 text-center text-stage-foreground sm:px-12 sm:py-16">
      <Heading level={2} size="lg">
        {title}
      </Heading>
      {subtitle ? <p className="max-w-2xl text-lg opacity-90">{subtitle}</p> : null}
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="h-12 bg-stage-accent px-6 text-base text-stage shadow-[0_8px_32px_-8px_var(--stage-accent)] hover:bg-stage-accent/90">
          <SmartLink href={primary.href} externalLabel={externalLabel}>
            {primary.label}
          </SmartLink>
        </Button>
        {secondary ? (
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-stage-foreground/25 bg-stage-foreground/5 px-6 text-base text-stage-foreground hover:bg-stage-foreground/10 hover:text-stage-foreground"
          >
            <SmartLink href={secondary.href} externalLabel={externalLabel}>
              {secondary.label}
            </SmartLink>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
