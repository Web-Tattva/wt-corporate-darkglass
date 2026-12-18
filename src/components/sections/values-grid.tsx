import { Reveal } from "@/components/motion/reveal";
import { Grid, Icon, type IconName } from "@/components/primitives";

type Value = { icon: IconName; title: string; description: string };

export function ValuesGrid({ items }: { items: Value[] }) {
  return (
    <Grid cols={3}>
      {items.map((item) => (
        <Reveal
          key={item.title}
          className="glass-card glass-hover flex flex-col items-center gap-3 rounded-xl p-6 text-center"
        >
          <span className="flex size-14 items-center justify-center rounded-full border border-glass-border bg-accent text-primary">
            <Icon name={item.icon} className="size-7" />
          </span>
          <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
          <p className="text-muted-foreground">{item.description}</p>
        </Reveal>
      ))}
    </Grid>
  );
}
