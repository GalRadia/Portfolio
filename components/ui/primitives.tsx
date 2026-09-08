import { clsx } from "clsx";
import type { ReactNode } from "react";

/**
 * Replaces the old eyebrow + display-heading pair: a numbered marker with a
 * hairline rule running to the edge of the container.
 */
export function SectionMarker({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta?: string;
}) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="text-accent">{index}</span>
      <h2 className="tracking-[0.18em] text-foreground">{title}</h2>
      <span className="h-px flex-1 bg-border" />
      {meta && <span className="hidden text-muted sm:inline">{meta}</span>}
    </div>
  );
}

/** Hairline box with accent corner ticks. No rounding anywhere. */
export function Panel({
  children,
  className,
  ticks = true,
}: {
  children: ReactNode;
  className?: string;
  ticks?: boolean;
}) {
  return (
    <div className={clsx("relative border border-border bg-surface/40", className)}>
      {ticks && (
        <>
          <Tick className="-left-px -top-px border-l border-t" />
          <Tick className="-right-px -top-px border-r border-t" />
          <Tick className="-bottom-px -left-px border-b border-l" />
          <Tick className="-bottom-px -right-px border-b border-r" />
        </>
      )}
      {children}
    </div>
  );
}

function Tick({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx("pointer-events-none absolute z-10 h-2 w-2 border-accent/45", className)}
    />
  );
}

/** Title bar for a Panel: `label` on the left, optional status on the right. */
export function PanelBar({
  index,
  label,
  status,
  statusTone = "muted",
}: {
  index?: string;
  label: string;
  status?: ReactNode;
  statusTone?: "muted" | "accent";
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border bg-background/40 px-4 py-2 text-[11px]">
      <span className="flex items-center gap-2 truncate">
        {index && <span className="text-accent">{index}</span>}
        <span className="text-foreground">{label}</span>
      </span>
      {status && (
        <span className={statusTone === "accent" ? "text-accent" : "text-muted"}>{status}</span>
      )}
    </div>
  );
}

export function KeyCap({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex min-w-[1.4rem] items-center justify-center border border-border bg-surface px-1.5 py-0.5 text-[10px] leading-none text-muted">
      {children}
    </kbd>
  );
}

const controlBase =
  "group inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors";

const controlTone = {
  default: "border-border text-foreground hover:border-accent/50 hover:bg-accent-soft",
  accent: "border-accent bg-accent text-accent-foreground hover:bg-accent/85",
} as const;

/** Bracketed control: the terminal replacement for pill buttons. */
export function Control({
  href,
  children,
  tone = "default",
  external = false,
  icon,
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof controlTone;
  external?: boolean;
  icon?: ReactNode;
}) {
  const bracket = tone === "accent" ? "text-accent-foreground/45" : "text-muted/70";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={clsx(controlBase, controlTone[tone])}
    >
      <span className={bracket}>[</span>
      {icon}
      <span>{children}</span>
      <span className={bracket}>]</span>
    </a>
  );
}

/** Same shape as Control, for in-page actions rather than navigation. */
export function ControlButton({
  children,
  onClick,
  tone = "default",
  disabled,
  icon,
  ariaLabel,
}: {
  children: ReactNode;
  onClick: () => void;
  tone?: keyof typeof controlTone;
  disabled?: boolean;
  icon?: ReactNode;
  ariaLabel?: string;
}) {
  const bracket = tone === "accent" ? "text-accent-foreground/45" : "text-muted/70";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={clsx(controlBase, controlTone[tone], "disabled:opacity-40")}
    >
      <span className={bracket}>[</span>
      {icon}
      <span>{children}</span>
      <span className={bracket}>]</span>
    </button>
  );
}
