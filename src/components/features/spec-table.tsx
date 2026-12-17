import type { Spec } from "@/lib/schema";
import { cn } from "@/lib/utils";

type SpecTableProps = {
  specs: Spec[];
  /** Accessible table caption (visually hidden unless `showCaption`). */
  caption: string;
  labels: { parameter: string; value: string };
  showCaption?: boolean;
  className?: string;
};

/**
 * Technical specification table. Rows with a `group` are split into titled blocks
 * (a header row per group), in the order the groups first appear. Server component.
 */
export function SpecTable({ specs, caption, labels, showCaption = false, className }: SpecTableProps) {
  const groups: { name?: string; rows: Spec[] }[] = [];
  for (const spec of specs) {
    const last = groups.at(-1);
    if (last && last.name === spec.group) last.rows.push(spec);
    else groups.push({ name: spec.group, rows: [spec] });
  }

  return (
    <div className={cn("overflow-x-auto glass-card rounded-xl", className)}>
      <table className="w-full border-collapse text-left text-sm">
        <caption className={showCaption ? "px-4 py-3 text-left font-semibold" : "sr-only"}>{caption}</caption>
        <thead className="bg-muted">
          <tr>
            <th scope="col" className="w-1/2 px-4 py-2.5 font-semibold">
              {labels.parameter}
            </th>
            <th scope="col" className="px-4 py-2.5 font-semibold">
              {labels.value}
            </th>
          </tr>
        </thead>
        {groups.map((group, gi) => (
          <tbody key={`${group.name ?? "rows"}-${gi}`}>
            {group.name ? (
              <tr className="border-t border-glass-border">
                <th
                  scope="colgroup"
                  colSpan={2}
                  className="bg-accent px-4 py-2 font-mono text-xs font-semibold tracking-wider text-highlight uppercase"
                >
                  {group.name}
                </th>
              </tr>
            ) : null}
            {group.rows.map((row) => (
              <tr key={`${row.group ?? ""}-${row.label}`} className="border-t border-glass-border">
                <th scope="row" className="px-4 py-2.5 font-normal text-muted-foreground">
                  {row.label}
                </th>
                <td className="px-4 py-2.5 font-medium tabular-nums">{row.value}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
