"use client";

import { useRef } from "react";
import { KeyCap } from "@/components/ui/primitives";
import { useDialog } from "@/hooks/useDialog";
import { useModKey } from "@/hooks/useModKey";
import { sections } from "@/lib/sections";
import { useShell } from "@/components/shell/ShellProvider";

export function ShortcutsOverlay() {
  const { closeShortcuts } = useShell();
  const containerRef = useRef<HTMLDivElement>(null);
  const modKey = useModKey();

  useDialog({ open: true, onClose: closeShortcuts, containerRef });

  const rows: { keys: string[]; label: string }[] = [
    { keys: [modKey, "K"], label: "command palette" },
    { keys: ["/"], label: "command palette" },
    { keys: ["j"], label: "next section" },
    { keys: ["k"], label: "previous section" },
    ...sections.map((section) => ({
      keys: ["g", section.key],
      label: `go to ${section.label}`,
    })),
    { keys: ["?"], label: "this panel" },
    { keys: ["esc"], label: "close" },
  ];

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      onMouseDown={closeShortcuts}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard shortcuts"
        tabIndex={-1}
        className="w-full max-w-sm border border-border-hover bg-background shadow-2xl shadow-black/60"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
          <span className="tracking-[0.18em] text-foreground">keybindings</span>
          <button
            type="button"
            onClick={closeShortcuts}
            className="text-muted transition-colors hover:text-foreground"
          >
            close
          </button>
        </div>
        <dl className="divide-y divide-border/70">
          {rows.map((row) => (
            <div
              key={`${row.keys.join("-")}-${row.label}`}
              className="flex items-center justify-between gap-4 px-4 py-1.5 text-xs"
            >
              <dt className="flex items-center gap-1">
                {row.keys.map((key) => (
                  <KeyCap key={key}>{key}</KeyCap>
                ))}
              </dt>
              <dd className="text-muted">{row.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
