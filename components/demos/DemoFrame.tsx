"use client";

import type { ReactNode } from "react";

/**
 * Shared chrome for every project demo: a title bar, the stage, and a control
 * strip. Keeps the three demos visually identical so they read as one system.
 */
export function DemoFrame({
  label,
  status,
  statusTone = "muted",
  controls,
  children,
}: {
  label: string;
  status?: ReactNode;
  statusTone?: "muted" | "accent" | "warn";
  controls?: ReactNode;
  children: ReactNode;
}) {
  const tone =
    statusTone === "accent"
      ? "text-accent"
      : statusTone === "warn"
        ? "text-warn"
        : "text-muted";

  return (
    <div className="border border-border bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-1.5 text-[11px]">
        <span className="flex items-center gap-2 truncate">
          <span aria-hidden="true" className="text-accent">
            ▸
          </span>
          <span className="text-foreground">{label}</span>
          <span className="hidden text-muted/60 sm:inline">· simulation, canned data</span>
        </span>
        {status && <span className={`shrink-0 ${tone}`}>{status}</span>}
      </div>

      <div className="p-3">{children}</div>

      {controls && (
        <div className="flex flex-wrap items-center gap-2 border-t border-border px-3 py-2">
          {controls}
        </div>
      )}
    </div>
  );
}

const toneClass = {
  default: "border-border text-foreground hover:border-accent/60 hover:bg-accent-soft",
  accent: "border-accent bg-accent text-accent-foreground hover:bg-accent/85",
} as const;

export function DemoButton({
  children,
  onClick,
  tone = "default",
  disabled = false,
}: {
  children: ReactNode;
  onClick: () => void;
  tone?: keyof typeof toneClass;
  disabled?: boolean;
}) {
  const bracket = tone === "accent" ? "text-accent-foreground/45" : "text-muted/70";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] transition-colors disabled:opacity-40 disabled:hover:border-border disabled:hover:bg-transparent ${toneClass[tone]}`}
    >
      <span className={bracket}>[</span>
      <span>{children}</span>
      <span className={bracket}>]</span>
    </button>
  );
}
