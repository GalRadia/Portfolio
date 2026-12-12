export type Bar = {
  label: string;
  /** A single value, or give min and max for a measured range. */
  value?: number;
  min?: number;
  max?: number;
};

/**
 * Horizontal bars (or ranges) from zero, one hue, values labelled on the bar.
 * Hover any bar for its exact value; an optional reference line marks a target.
 * Bar colour comes from --chart-1, set per design.
 */
export function BarChart({
  title,
  unit = "",
  bars,
  max,
  reference,
  note,
}: {
  title: string;
  unit?: string;
  bars: Bar[];
  /** Axis maximum. Defaults to the largest value. */
  max?: number;
  reference?: { value: number; label: string };
  note?: string;
}) {
  const top = max ?? Math.max(...bars.map((bar) => bar.max ?? bar.value ?? 0));
  const pct = (value: number) => `${(value / top) * 100}%`;
  const fmt = (value: number) => `${value}${unit}`;

  return (
    <figure className="chart my-8 border border-border bg-surface/40 p-4 sm:p-5">
      <figcaption className="text-sm text-foreground">{title}</figcaption>
      {reference && (
        <p className="mt-2 flex items-center gap-2 text-[11px] text-muted">
          <span aria-hidden="true" className="h-3 border-l border-dashed border-foreground/60" />
          {reference.label}
        </p>
      )}

      <div className="mt-5 space-y-3">
        {bars.map((bar) => {
          const start = bar.min ?? 0;
          const end = bar.max ?? bar.value ?? 0;
          const text = bar.min !== undefined ? `${bar.min}–${fmt(end)}` : fmt(end);
          return (
            <div key={bar.label} className="grid grid-cols-[1fr_4.5rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[9.5rem_1fr_4.5rem]">
              <span className="col-span-2 truncate text-xs text-muted sm:col-span-1" title={bar.label}>
                {bar.label}
              </span>
              <div className="relative h-6">
                {reference && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-[-6px] w-px border-l border-dashed border-foreground/50"
                    style={{ left: pct(reference.value) }}
                  />
                )}
                <span
                  title={`${bar.label}: ${text}`}
                  className="rule-draw absolute inset-y-1 rounded-r-[3px] bg-chart-1"
                  style={{
                    left: pct(start),
                    width: `max(3px, ${pct(end - start)})`,
                  }}
                />
              </div>
              <span className="whitespace-nowrap text-right text-xs text-foreground">{text}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-[1fr_4.5rem] gap-3 text-[11px] text-muted sm:grid-cols-[9.5rem_1fr_4.5rem]">
        <span className="hidden sm:block" />
        <span className="flex justify-between border-t border-border pt-1.5">
          <span>0</span>
          <span>{fmt(top)}</span>
        </span>
        <span />
      </div>

      {note && <p className="mt-4 font-sans text-xs leading-relaxed text-muted">{note}</p>}
    </figure>
  );
}
