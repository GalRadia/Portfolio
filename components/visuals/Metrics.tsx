import type { Project } from "@/lib/projects";

/** The hard numbers for a project, big value over a short label. */
export function Metrics({ metrics }: { metrics: Project["metrics"] }) {
  return (
    <dl className="mt-5 grid grid-cols-3 gap-px border border-border bg-border">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col-reverse justify-end bg-background px-3 py-3 sm:px-4"
        >
          <dt className="mt-1 font-sans text-[11px] leading-snug text-muted sm:text-xs">
            {metric.label}
          </dt>
          <dd className="text-lg leading-tight text-foreground sm:text-2xl">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}
