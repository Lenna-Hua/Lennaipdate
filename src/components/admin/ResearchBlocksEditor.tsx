import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type {
  ComparisonCell,
  ComparisonColumn,
  ComparisonLevel,
  ComparisonRow,
  QuoteItem,
  StatItem,
} from "@/components/CaseStudyResearchBlocks";
import { TextInput, TextareaInput } from "./shared";

const iconBtn =
  "inline-flex items-center justify-center h-7 w-7 rounded-none text-[color:var(--adm-faint)] hover:bg-[color:var(--adm-subtle)] hover:text-[color:var(--adm-text)] transition-colors disabled:opacity-30 disabled:pointer-events-none";

const LEVELS: ComparisonLevel[] = ["none", "partial", "full"];

function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function moveItem<T>(items: T[], index: number, dir: -1 | 1): T[] {
  const to = index + dir;
  if (to < 0 || to >= items.length) return items;
  const next = [...items];
  [next[index], next[to]] = [next[to]!, next[index]!];
  return next;
}

export function StatsItemsEditor({
  items,
  columns = 2,
  onChange,
  onColumnsChange,
}: {
  items: StatItem[];
  columns?: 2 | 3 | 4;
  onChange: (items: StatItem[]) => void;
  onColumnsChange?: (columns: 2 | 3 | 4) => void;
}) {
  const update = (i: number, patch: Partial<StatItem>) =>
    onChange(items.map((item, j) => (j === i ? { ...item, ...patch } : item)));

  return (
    <div className="flex flex-col gap-3 border-t border-[color:var(--adm-line)] pt-3">
      {onColumnsChange && (
        <div className="flex flex-col gap-1.5">
          <span className="text-[color:var(--adm-muted)] text-xs uppercase tracking-widest">
            Grid columns
          </span>
          <div className="flex flex-wrap gap-2">
            {([2, 3, 4] as const).map((n) => {
              const active = columns === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => onColumnsChange(n)}
                  className={`text-xs uppercase tracking-widest px-3 py-1.5 border transition-colors cursor-pointer ${
                    active
                      ? "bg-[color:var(--adm-accent)] text-[color:var(--adm-on-accent)] border-[color:var(--adm-accent)] font-medium"
                      : "text-[color:var(--adm-muted)] border-[color:var(--adm-line-strong)] hover:border-[color:var(--adm-accent)]"
                  }`}
                >
                  {n} cols
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className="text-[color:var(--adm-muted)] text-[10px] uppercase tracking-widest">
        Highlight numbers · {items.length}
      </p>

      {items.map((item, i) => (
        <div
          key={i}
          className="flex flex-col gap-2.5 border border-[color:var(--adm-line-strong)] p-3 bg-[color:var(--adm-subtle)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[color:var(--adm-text)]">Stat {i + 1}</span>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => onChange(moveItem(items, i, -1))} disabled={i === 0} className={iconBtn} aria-label="Move stat up">
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => onChange(moveItem(items, i, 1))} disabled={i === items.length - 1} className={iconBtn} aria-label="Move stat down">
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className={`${iconBtn} hover:!text-red-600`} aria-label="Delete stat">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <TextInput label="Number / value" value={item.value} onChange={(v) => update(i, { value: v })} placeholder="31" />
          <TextInput label="Label" value={item.label} onChange={(v) => update(i, { label: v })} placeholder="literature sources synthesized" />
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...items, { value: "", label: "" }])}
        className="inline-flex w-max items-center gap-1 h-8 px-3 border border-[color:var(--adm-line-strong)] text-[13px] text-[color:var(--adm-text)] hover:border-[color:var(--adm-accent)] hover:text-[color:var(--adm-accent)] transition-colors"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden />
        Add stat
      </button>
    </div>
  );
}

export function QuotesItemsEditor({
  items,
  onChange,
}: {
  items: QuoteItem[];
  onChange: (items: QuoteItem[]) => void;
}) {
  const update = (i: number, patch: Partial<QuoteItem>) =>
    onChange(items.map((item, j) => (j === i ? { ...item, ...patch } : item)));

  return (
    <div className="flex flex-col gap-3 border-t border-[color:var(--adm-line)] pt-3">
      <p className="text-[color:var(--adm-muted)] text-[10px] uppercase tracking-widest">
        Research quotes · {items.length}
      </p>
      <p className="text-[color:var(--adm-faint)] text-xs leading-relaxed -mt-1">
        Uniform square border only — no left accent stripe.
      </p>

      {items.map((item, i) => (
        <div
          key={i}
          className="flex flex-col gap-2.5 border border-[color:var(--adm-line-strong)] p-3 bg-[color:var(--adm-subtle)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[color:var(--adm-text)]">Quote {i + 1}</span>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => onChange(moveItem(items, i, -1))} disabled={i === 0} className={iconBtn} aria-label="Move quote up">
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => onChange(moveItem(items, i, 1))} disabled={i === items.length - 1} className={iconBtn} aria-label="Move quote down">
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className={`${iconBtn} hover:!text-red-600`} aria-label="Delete quote">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <TextareaInput label="Quote" value={item.text} onChange={(v) => update(i, { text: v })} rows={3} />
          <TextInput label="Source (optional)" value={item.source ?? ""} onChange={(v) => update(i, { source: v })} placeholder="survey, p-10" />
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...items, { text: "", source: "" }])}
        className="inline-flex w-max items-center gap-1 h-8 px-3 border border-[color:var(--adm-line-strong)] text-[13px] text-[color:var(--adm-text)] hover:border-[color:var(--adm-accent)] hover:text-[color:var(--adm-accent)] transition-colors"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden />
        Add quote
      </button>
    </div>
  );
}

function emptyCell(): ComparisonCell {
  return { level: "none" };
}

export function ComparisonTableEditor({
  columns,
  rows,
  rowHeaderLabel = "platform",
  onColumnsChange,
  onRowsChange,
  onRowHeaderLabelChange,
}: {
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  rowHeaderLabel?: string;
  onColumnsChange: (columns: ComparisonColumn[]) => void;
  onRowsChange: (rows: ComparisonRow[]) => void;
  onRowHeaderLabelChange?: (label: string) => void;
}) {
  const updateColumn = (i: number, label: string) =>
    onColumnsChange(columns.map((col, j) => (j === i ? { ...col, label } : col)));

  const removeColumn = (i: number) => {
    const col = columns[i];
    if (!col) return;
    onColumnsChange(columns.filter((_, j) => j !== i));
    onRowsChange(
      rows.map((row) => {
        const nextCells = { ...row.cells };
        delete nextCells[col.id];
        return { ...row, cells: nextCells };
      }),
    );
  };

  const addColumn = () => {
    const col: ComparisonColumn = { id: newId("col"), label: "new category" };
    onColumnsChange([...columns, col]);
    onRowsChange(
      rows.map((row) => ({
        ...row,
        cells: { ...row.cells, [col.id]: emptyCell() },
      })),
    );
  };

  const updateRowLabel = (i: number, label: string) =>
    onRowsChange(rows.map((row, j) => (j === i ? { ...row, label } : row)));

  const updateCell = (rowIndex: number, colId: string, patch: Partial<ComparisonCell>) => {
    onRowsChange(
      rows.map((row, j) => {
        if (j !== rowIndex) return row;
        const prev = row.cells?.[colId] ?? emptyCell();
        return {
          ...row,
          cells: {
            ...row.cells,
            [colId]: { ...prev, ...patch },
          },
        };
      }),
    );
  };

  const addRow = () => {
    const cells: Record<string, ComparisonCell> = {};
    for (const col of columns) cells[col.id] = emptyCell();
    onRowsChange([...rows, { id: newId("row"), label: "", cells }]);
  };

  return (
    <div className="flex flex-col gap-4 border-t border-[color:var(--adm-line)] pt-3">
      {onRowHeaderLabelChange && (
        <TextInput
          label="First column header"
          value={rowHeaderLabel}
          onChange={onRowHeaderLabelChange}
          placeholder="platform"
        />
      )}

      <div className="flex flex-col gap-2">
        <p className="text-[color:var(--adm-muted)] text-[10px] uppercase tracking-widest">
          Categories (columns) · {columns.length}
        </p>
        {columns.map((col, i) => (
          <div key={col.id} className="flex items-center gap-2">
            <input
              type="text"
              value={col.label}
              onChange={(e) => updateColumn(i, e.target.value)}
              className="flex-1 bg-[color:var(--adm-input)] border border-[color:var(--adm-line-strong)] px-2 py-1.5 text-sm text-[color:var(--adm-text)] focus:outline-none focus:border-[color:var(--adm-accent)]"
              placeholder="category label"
            />
            <button type="button" onClick={() => onColumnsChange(moveItem(columns, i, -1))} disabled={i === 0} className={iconBtn} aria-label="Move column left">
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => onColumnsChange(moveItem(columns, i, 1))} disabled={i === columns.length - 1} className={iconBtn} aria-label="Move column right">
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => removeColumn(i)} className={`${iconBtn} hover:!text-red-600`} aria-label="Delete column">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addColumn}
          className="inline-flex w-max items-center gap-1 h-8 px-3 border border-[color:var(--adm-line-strong)] text-[13px] text-[color:var(--adm-text)] hover:border-[color:var(--adm-accent)] hover:text-[color:var(--adm-accent)] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden />
          Add category
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-[color:var(--adm-muted)] text-[10px] uppercase tracking-widest">
          Rows · {rows.length}
        </p>
        {rows.map((row, rowIndex) => (
          <div
            key={row.id}
            className="flex flex-col gap-2.5 border border-[color:var(--adm-line-strong)] p-3 bg-[color:var(--adm-subtle)]"
          >
            <div className="flex items-center justify-between gap-2">
              <TextInput
                label="Row label"
                value={row.label}
                onChange={(v) => updateRowLabel(rowIndex, v)}
                placeholder="trevorspace"
              />
              <div className="flex items-center gap-1 pt-5">
                <button type="button" onClick={() => onRowsChange(moveItem(rows, rowIndex, -1))} disabled={rowIndex === 0} className={iconBtn} aria-label="Move row up">
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => onRowsChange(moveItem(rows, rowIndex, 1))} disabled={rowIndex === rows.length - 1} className={iconBtn} aria-label="Move row down">
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => onRowsChange(rows.filter((_, j) => j !== rowIndex))} className={`${iconBtn} hover:!text-red-600`} aria-label="Delete row">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {columns.map((col) => {
              const cell = row.cells?.[col.id] ?? emptyCell();
              return (
                <div key={col.id} className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-2 items-end">
                  <div className="flex flex-col gap-1">
                    <span className="text-[color:var(--adm-muted)] text-[10px] uppercase tracking-widest">
                      {col.label || "category"}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {LEVELS.map((level) => {
                        const active = cell.level === level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => updateCell(rowIndex, col.id, { level })}
                            className={`text-[11px] lowercase tracking-wide px-2.5 py-1 border transition-colors ${
                              active
                                ? "bg-[color:var(--adm-accent)] text-[color:var(--adm-on-accent)] border-[color:var(--adm-accent)]"
                                : "text-[color:var(--adm-muted)] border-[color:var(--adm-line-strong)] hover:border-[color:var(--adm-accent)]"
                            }`}
                          >
                            {level}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={cell.label ?? ""}
                    onChange={(e) => updateCell(rowIndex, col.id, { label: e.target.value || undefined })}
                    placeholder={`label override (${cell.level})`}
                    className="bg-[color:var(--adm-input)] border border-[color:var(--adm-line-strong)] px-2 py-1.5 text-xs font-mono text-[color:var(--adm-text)] focus:outline-none focus:border-[color:var(--adm-accent)] sm:col-span-2"
                  />
                </div>
              );
            })}
          </div>
        ))}

        <button
          type="button"
          onClick={addRow}
          className="inline-flex w-max items-center gap-1 h-8 px-3 border border-[color:var(--adm-line-strong)] text-[13px] text-[color:var(--adm-text)] hover:border-[color:var(--adm-accent)] hover:text-[color:var(--adm-accent)] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden />
          Add row
        </button>
      </div>
    </div>
  );
}
