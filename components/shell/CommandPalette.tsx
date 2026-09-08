"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { KeyCap } from "@/components/ui/primitives";
import { useDialog } from "@/hooks/useDialog";
import { contact } from "@/lib/content";
import { projects } from "@/lib/projects";
import { requestDemo } from "@/lib/demo-events";
import { sections, scrollToSection } from "@/lib/sections";
import { useShell } from "@/components/shell/ShellProvider";

type Command = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  run: () => void;
};

/**
 * Subsequence match with bonuses for consecutive hits and word starts, so
 * "c2c" finds "run cap2cook.demo" and "gh" finds the GitHub entries.
 */
function fuzzyScore(query: string, target: string): number | null {
  if (!query) return 0;
  const needle = query.toLowerCase();
  const hay = target.toLowerCase();
  let score = 0;
  let cursor = 0;
  let streak = 0;

  for (const char of needle) {
    if (char === " ") continue;
    const found = hay.indexOf(char, cursor);
    if (found === -1) return null;
    if (found === cursor) {
      streak += 1;
      score += 3 + streak;
    } else {
      streak = 0;
      score += 1;
    }
    const previous = hay[found - 1];
    if (found === 0 || (previous && /[\s/._-]/.test(previous))) score += 4;
    cursor = found + 1;
  }

  return score - hay.length * 0.05;
}

export function CommandPalette() {
  const { closePalette, openShortcuts, announce } = useShell();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useDialog({ open: true, onClose: closePalette, containerRef });

  const openExternal = useCallback((href: string) => {
    window.open(href, "_blank", "noopener,noreferrer");
  }, []);

  // Built group by group so each header appears exactly once.
  const commands = useMemo<Command[]>(() => {
    const go: Command[] = sections.map((section) => ({
      id: `go-${section.id}`,
      group: "go",
      label: `cd ~/${section.id === "top" ? "" : section.label}`,
      hint: `g ${section.key}`,
      keywords: `${section.label} jump scroll navigate`,
      run: () => scrollToSection(section.id),
    }));

    const run: Command[] = projects.map((project) => ({
      id: `demo-${project.slug}`,
      group: "run",
      label: `run ${project.slug}.demo`,
      hint: "live",
      keywords: `${project.title} ${project.tagline} demo simulate`,
      run: () => {
        scrollToSection(project.slug);
        requestDemo(project.slug);
      },
    }));

    const open: Command[] = projects.flatMap((project) =>
      project.links.map((link) => ({
        id: `open-${project.slug}-${link.href}`,
        group: "open",
        label: `open ${project.slug} · ${link.kind === "live" ? "site" : "repo"}`,
        hint: new URL(link.href).host.replace(/^www\./, ""),
        keywords: `${project.title} ${link.label} github external`,
        run: () => openExternal(link.href),
      }))
    );

    open.push(
      {
        id: "mail",
        group: "open",
        label: "compose mail",
        hint: contact.email,
        keywords: "email contact hire",
        run: () => window.location.assign(`mailto:${contact.email}`),
      },
      {
        id: "linkedin",
        group: "open",
        label: "open linkedin",
        hint: "linkedin.com",
        keywords: "profile social cv",
        run: () => openExternal(contact.linkedin),
      }
    );

    const rest: Command[] = [
      {
        id: "copy-email",
        group: "copy",
        label: "copy email",
        hint: contact.email,
        keywords: "mail contact address clipboard",
        run: async () => {
          try {
            await navigator.clipboard.writeText(contact.email);
            announce(`copied ${contact.email}`);
          } catch {
            announce("clipboard blocked - select the address instead");
          }
        },
      },
      {
        id: "shortcuts",
        group: "help",
        label: "show keyboard shortcuts",
        hint: "?",
        keywords: "help keys bindings",
        run: () => openShortcuts(),
      },
    ];

    return [...go, ...run, ...open, ...rest];
  }, [announce, openExternal, openShortcuts]);

  const results = useMemo(() => {
    const scored = commands
      .map((command) => ({
        command,
        score: fuzzyScore(query, `${command.label} ${command.keywords ?? ""}`),
      }))
      .filter((entry): entry is { command: Command; score: number } => entry.score !== null);

    if (query) scored.sort((a, b) => b.score - a.score);
    return scored.map((entry) => entry.command);
  }, [commands, query]);

  useEffect(() => {
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const node = listRef.current?.querySelector<HTMLElement>('[data-selected="true"]');
    node?.scrollIntoView({ block: "nearest" });
  }, [selected, results.length]);

  const runSelected = () => {
    const command = results[selected];
    if (!command) return;
    closePalette();
    command.run();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || (event.key === "n" && event.ctrlKey)) {
      event.preventDefault();
      setSelected((index) => (results.length ? (index + 1) % results.length : 0));
    } else if (event.key === "ArrowUp" || (event.key === "p" && event.ctrlKey)) {
      event.preventDefault();
      setSelected((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      runSelected();
    }
  };

  let lastGroup = "";

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={closePalette}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="h-fit w-full max-w-xl border border-border-hover bg-background shadow-2xl shadow-black/60"
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="text-accent">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            placeholder="type a command"
            spellCheck={false}
            autoComplete="off"
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted/70 focus:outline-none"
          />
        </div>

        <div ref={listRef} className="max-h-[46vh] overflow-y-auto py-1" role="listbox">
          {results.length === 0 && (
            <p className="px-4 py-6 text-xs text-muted">
              no match for <span className="text-miss">{query}</span>
            </p>
          )}
          {results.map((command, index) => {
            // Ranked results interleave groups, so headers only make sense unfiltered.
            const showGroup = !query && command.group !== lastGroup;
            lastGroup = command.group;
            const isSelected = index === selected;
            return (
              <div key={command.id}>
                {showGroup && (
                  <p className="px-4 pb-1 pt-3 text-[10px] tracking-[0.2em] text-muted/70">
                    {command.group}
                  </p>
                )}
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  data-selected={isSelected}
                  onMouseMove={() => setSelected(index)}
                  onClick={runSelected}
                  className={`flex w-full items-center justify-between gap-4 border-l-2 px-4 py-1.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "border-accent bg-accent-soft text-foreground"
                      : "border-transparent text-muted hover:text-foreground"
                  }`}
                >
                  <span className="truncate">{command.label}</span>
                  {command.hint && (
                    <span className="shrink-0 text-[11px] text-muted/70">{command.hint}</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-4 border-t border-border px-4 py-2 text-[10px] text-muted">
          <span className="flex items-center gap-1">
            <KeyCap>↑</KeyCap>
            <KeyCap>↓</KeyCap> move
          </span>
          <span className="flex items-center gap-1">
            <KeyCap>↵</KeyCap> run
          </span>
          <span className="flex items-center gap-1">
            <KeyCap>esc</KeyCap> close
          </span>
        </div>
      </div>
    </div>
  );
}
