import { clsx } from "clsx";

const variantClasses = {
  cap2cook: "border-accent-cap2cook/30 bg-accent-cap2cook-soft text-accent-cap2cook",
  receipto: "border-accent-receipto/30 bg-accent-receipto-soft text-accent-receipto",
  scheduler: "border-accent-scheduler/30 bg-accent-scheduler-soft text-accent-scheduler",
  neutral: "border-border bg-surface text-muted",
} as const;

export function TechBadge({
  label,
  variant = "neutral",
}: {
  label: string;
  variant?: keyof typeof variantClasses;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none whitespace-nowrap",
        variantClasses[variant]
      )}
    >
      {label}
    </span>
  );
}
