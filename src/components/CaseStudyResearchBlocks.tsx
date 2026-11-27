import { BRAND } from "@/lib/brand";
import { renderRichText } from "@/lib/rich-text";

export type StatItem = {
  value: string;
  label: string;
};

export type QuoteItem = {
  text: string;
  source?: string;
};

export type ComparisonLevel = "none" | "partial" | "full";

export type ComparisonColumn = {
  id: string;
  label: string;
};

export type ComparisonCell = {
  level: ComparisonLevel;
  /** Optional override of the default none / partial / full label. */
  label?: string;
};

export type ComparisonRow = {
  id: string;
  label: string;
  cells: Record<string, ComparisonCell>;
};

const LEVEL_DEFAULT_LABEL: Record<ComparisonLevel, string> = {
  none: "none",
  partial: "partial",
  full: "full",
};

const LEVEL_DOT: Record<ComparisonLevel, string> = {
  none: "hsl(var(--muted-foreground) / 0.55)",
  partial: BRAND.blue,
  full: BRAND.teal,
};

export function StatsGrid({
  items,
  columns = 2,
}: {
  items: StatItem[];
  columns?: 2 | 3 | 4;
}) {
  const visible = items.filter((item) => item.value.trim() || item.label.trim());
  if (!visible.length) return null;

  const colClass =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 3
        ? "sm:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <div className={`grid grid-cols-1 gap-3 ${colClass}`}>
      {visible.map((item, i) => (
        <div
          key={`${item.value}-${item.label}-${i}`}
          className="flex flex-col items-center justify-center gap-2 border border-border bg-muted/60 dark:bg-card px-5 py-8 text-center rounded-none"
        >
          <p className="font-display font-black tracking-tight text-4xl md:text-5xl leading-none text-foreground tabular-nums">
            {item.value}
          </p>
          {item.label.trim() && (
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.14em] text-muted-foreground max-w-[14rem] leading-snug">
              {item.label}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export function ResearchQuotes({ items }: { items: QuoteItem[] }) {
  const visible = items.filter((item) => item.text.trim());
  if (!visible.length) return null;

  return (
    <div className="flex flex-col gap-3">
      {visible.map((item, i) => (
        <blockquote
          key={`${item.text.slice(0, 24)}-${i}`}
          className="border border-border bg-muted/50 dark:bg-card px-5 py-5 sm:px-6 sm:py-6 rounded-none"
        >
          <p className="text-foreground text-base md:text-[17px] leading-relaxed italic">
            “{renderRichText(item.text)}”
            {item.source?.trim() ? (
              <span className="not-italic text-muted-foreground">
                {" "}
                · <span className="font-mono text-sm tracking-tight">{item.source.trim()}</span>
              </span>
            ) : null}
          </p>
        </blockquote>
      ))}
    </div>
  );
}

function StatusCell({ cell }: { cell?: ComparisonCell }) {
  const level: ComparisonLevel = cell?.level ?? "none";
  const label = (cell?.label?.trim() || LEVEL_DEFAULT_LABEL[level]).toLowerCase();
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs md:text-[13px] text-muted-foreground lowercase tracking-tight">
      <span
        className="inline-block h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: LEVEL_DOT[level] }}
        aria-hidden
      />
      <span>{label}</span>
    </span>
  );
}

export function ComparisonTable({
  columns,
  rows,
  rowHeaderLabel = "platform",
}: {
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  rowHeaderLabel?: string;
}) {
  const visibleColumns = columns.filter((c) => c.label.trim() || c.id.trim());
  const visibleRows = rows.filter((r) => r.label.trim());
  if (!visibleColumns.length || !visibleRows.length) return null;

  return (
    <div className="w-full overflow-x-auto border border-border rounded-none">
      <table className="w-full min-w-[36rem] border-collapse text-left">
        <thead>
          <tr className="bg-primary text-primary-foreground">
            <th className="px-4 py-3 font-mono text-[11px] md:text-xs font-medium lowercase tracking-[0.08em] whitespace-nowrap">
              {rowHeaderLabel}
            </th>
            {visibleColumns.map((col) => (
              <th
                key={col.id}
                className="px-4 py-3 font-mono text-[11px] md:text-xs font-medium lowercase tracking-[0.08em] whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((row) => (
            <tr key={row.id} className="border-t border-border bg-background">
              <th
                scope="row"
                className="px-4 py-3.5 font-mono text-sm font-medium text-foreground lowercase tracking-tight whitespace-nowrap text-left"
              >
                {row.label}
              </th>
              {visibleColumns.map((col) => (
                <td key={col.id} className="px-4 py-3.5 align-middle">
                  <StatusCell cell={row.cells?.[col.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
