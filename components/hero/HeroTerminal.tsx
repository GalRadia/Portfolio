"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Panel, PanelBar } from "@/components/ui/primitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { scrollToSection } from "@/lib/sections";
import { bootSequence, runCommand, type TerminalLine } from "@/lib/terminal-commands";

const lineTone: Record<TerminalLine["kind"], string> = {
  in: "text-foreground",
  out: "text-muted",
  err: "text-miss",
  dim: "text-muted/60",
  accent: "text-accent",
};

const PROMPT = "gal@radia:~$";

export function HeroTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [typed, setTyped] = useState("");
  const [value, setValue] = useState("");
  const [booted, setBooted] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const boot = bootSequence[0];

  // Type the opening `whoami` once, then hand the prompt over.
  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const finish = () => {
      setTyped(boot.input);
      setLines([{ kind: "in", text: boot.input }, ...boot.lines]);
      setBooted(true);
    };

    if (reducedMotion) {
      timer = setTimeout(finish, 0);
      return () => clearTimeout(timer);
    }

    const step = () => {
      index += 1;
      setTyped(boot.input.slice(0, index));
      if (index < boot.input.length) {
        timer = setTimeout(step, 55);
      } else {
        timer = setTimeout(finish, 260);
      }
    };

    timer = setTimeout(step, 500);
    return () => clearTimeout(timer);
  }, [boot, reducedMotion]);

  useEffect(() => {
    const node = outputRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines, typed]);

  const submit = useCallback(
    (raw: string) => {
      const result = runCommand(raw);

      setHistory((entries) => (raw.trim() ? [...entries, raw.trim()] : entries));
      setHistoryIndex(null);

      if (result.clear) {
        setLines([]);
      } else {
        setLines((current) => [...current, { kind: "in", text: raw }, ...result.lines]);
      }

      if (result.navigate) scrollToSection(result.navigate);
      if (result.open) window.open(result.open, "_blank", "noopener,noreferrer");
    },
    []
  );

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit(value);
      setValue("");
      return;
    }
    if (event.key === "ArrowUp") {
      if (history.length === 0) return;
      event.preventDefault();
      const next = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setValue(history[next]);
      return;
    }
    if (event.key === "ArrowDown") {
      if (historyIndex === null) return;
      event.preventDefault();
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(null);
        setValue("");
      } else {
        setHistoryIndex(next);
        setValue(history[next]);
      }
    }
  };

  return (
    <Panel className="w-full">
      <PanelBar label="sh" status={booted ? "type help" : "booting"} />
      <div
        ref={outputRef}
        onClick={() => inputRef.current?.focus()}
        className="h-56 overflow-y-auto p-3 text-[11px] leading-relaxed sm:h-64 sm:text-xs"
      >
        {!booted && (
          <p className="text-foreground">
            <span className="text-accent">{PROMPT}</span> {typed}
            <span className="caret text-accent">▊</span>
          </p>
        )}

        {lines.map((line, index) => (
          <p
            key={`${index}-${line.text.slice(0, 12)}`}
            className={`whitespace-pre-wrap break-words ${lineTone[line.kind]}`}
          >
            {line.kind === "in" ? (
              <>
                <span className="text-accent">{PROMPT}</span> {line.text}
              </>
            ) : (
              line.text || " "
            )}
          </p>
        ))}

        {booted && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              submit(value);
              setValue("");
            }}
            className="flex items-center gap-1.5"
          >
            <label htmlFor="hero-terminal" className="shrink-0 text-accent">
              {PROMPT}
            </label>
            <input
              id="hero-terminal"
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal input, type help for commands"
              className="w-full bg-transparent text-foreground caret-accent focus:outline-none"
            />
          </form>
        )}
      </div>
    </Panel>
  );
}
