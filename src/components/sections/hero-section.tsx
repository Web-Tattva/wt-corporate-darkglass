import { HeroShowcase } from "@/components/features/hero-showcase";
import { HeavyEffect } from "@/components/motion/heavy-effect";
import { Button, Container, Heading, Icon, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

type HeroSectionProps = {
  hero: Site["pages"]["home"]["hero"];
  externalLabel: string;
  /** site.json features.heroGlow (and not lite): animate the glow with Framer Motion. */
  animateGlow: boolean;
};

/** Static glow, server-rendered: the poster of the animated glow and the lite-mode backdrop. */
function StaticGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -top-32 left-[8%] h-[26rem] w-[26rem] rounded-full md:h-[34rem] md:w-[34rem]"
        style={{ background: "radial-gradient(circle, var(--glow-1) 0%, transparent 68%)" }}
      />
      <div
        className="absolute top-[18%] right-[4%] h-[22rem] w-[22rem] rounded-full md:h-[30rem] md:w-[30rem]"
        style={{ background: "radial-gradient(circle, var(--glow-2) 0%, transparent 68%)" }}
      />
    </div>
  );
}

/**
 * Home hero, SaaS style: centred headline with a glowing accent phrase, two CTAs and
 * highlights, then the glass dashboard showcase. The h1 is the LCP element (text, no image).
 * The glow is static on the server; <HeavyEffect> swaps in the Framer Motion version after
 * the first interaction, unless lite / reduced motion / data saver / heroGlow false.
 */
export function HeroSection({ hero, externalLabel, animateGlow }: HeroSectionProps) {
  const accent = hero.titleAccent;
  const [before, after] = accent ? hero.title.split(accent) : [hero.title, ""];

  return (
    <section
      aria-labelledby="hero-title"
      className="bg-grid-glow relative overflow-hidden border-b border-glass-border bg-gradient-to-b from-hero-from via-background to-background"
    >
      <HeavyEffect
        effect="glow"
        props={{}}
        poster={<StaticGlow />}
        trigger="interaction"
        idleMs={2500}
        disabled={!animateGlow}
        className="pointer-events-none absolute inset-0"
      />

      <Container className="relative flex flex-col items-center gap-10 pt-12 pb-14 sm:pt-16 lg:gap-14 lg:pt-20 lg:pb-20">
        <div className="flex max-w-3xl flex-col items-center gap-5 text-center sm:gap-6">
          {hero.eyebrow ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3.5 py-1 text-xs font-semibold tracking-wider text-highlight uppercase sm:text-sm sm:normal-case sm:tracking-normal">
              <Icon name="sparkles" className="size-4" />
              {hero.eyebrow}
            </p>
          ) : null}
          <Heading level={1} id="hero-title" className="text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.75rem]">
            {before}
            {accent ? <span className="text-glow">{accent}</span> : null}
            {after}
          </Heading>
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">{hero.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel}>
                {hero.primaryCta.label}
                <Icon name="arrow-right" className="size-4" />
              </SmartLink>
            </Button>
            {hero.secondaryCta ? (
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel}>
                  {hero.secondaryCta.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>
          {hero.highlights.length > 0 ? (
            <ul className="flex flex-col items-center gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
              {hero.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="circle-check" className="size-4 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <HeroShowcase showcase={hero.showcase} />
      </Container>
    </section>
  );
}
