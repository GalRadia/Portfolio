"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DemoButton, DemoFrame } from "@/components/demos/DemoFrame";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { receipt, receiptTotal } from "@/lib/demo-data";

const STEP_MS = 260;

function money(value: number) {
  return `${receipt.currency}${value.toFixed(2)}`;
}

export function DemoReceipto({ autoRun }: { autoRun: number }) {
  const reducedMotion = usePrefersReducedMotion();
  const [read, setRead] = useState(0);
  const [running, setRunning] = useState(false);
  const [saved, setSaved] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  // Starts at 0, not at `autoRun`: the lazy chunk can mount *after* the palette
  // has already bumped the counter, and that request must still fire.
  const startedRef = useRef(0);

  const totalSteps = receipt.lines.length + 1;

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const run = useCallback(() => {
    clearTimers();
    setSaved(false);

    if (reducedMotion) {
      setRead(totalSteps);
      setRunning(false);
      return;
    }

    setRead(0);
    setRunning(true);
    for (let step = 1; step <= totalSteps; step += 1) {
      timers.current.push(setTimeout(() => setRead(step), step * STEP_MS));
    }
    timers.current.push(setTimeout(() => setRunning(false), totalSteps * STEP_MS + 120));
  }, [clearTimers, reducedMotion, totalSteps]);

  useEffect(() => {
    if (autoRun === startedRef.current) return;
    startedRef.current = autoRun;
    run();
  }, [autoRun, run]);

  const done = read >= totalSteps;
  const elapsed = ((read / totalSteps) * 4.1).toFixed(1);

  const categories = useMemo(() => {
    const totals = new Map<string, number>();
    for (const line of receipt.lines.slice(0, Math.max(0, read))) {
      totals.set(line.category, (totals.get(line.category) ?? 0) + line.price);
    }
    const max = Math.max(1, ...totals.values());
    return [...totals.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => ({ name, value, ratio: value / max }));
  }, [read]);

  return (
    <DemoFrame
      label="ocr.pipeline"
      statusTone={running ? "accent" : done ? "muted" : "muted"}
      status={done ? `read in ${elapsed}s` : running ? `${elapsed}s` : "idle"}
      controls={
        <>
          <DemoButton onClick={run} tone="accent" disabled={running}>
            {running ? "reading" : done ? "scan again" : "scan receipt"}
          </DemoButton>
          <DemoButton onClick={() => setSaved(true)} disabled={!done || saved}>
            {saved ? "saved" : "confirm & save"}
          </DemoButton>
          <span className="ml-auto text-[10px] text-muted/70">
            gemini 2.5 flash-lite + cloud vision
          </span>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="relative overflow-hidden border border-border/70 bg-surface/60 p-3 text-[10px] leading-[1.6] text-muted">
          <pre className="whitespace-pre font-mono">{`      ${receipt.shop}
      ${receipt.branch}
   ${receipt.date}  ${receipt.time}
------------------------------`}</pre>
          {receipt.lines.map((line, index) => (
            <pre
              key={line.name}
              className={`whitespace-pre font-mono transition-colors ${
                index < read ? "text-foreground" : "text-muted/45"
              }`}
            >
              {`${line.name.padEnd(18)}${String(line.qty).padStart(4)} ${money(line.price).padStart(7)}`}
            </pre>
          ))}
          <pre className="whitespace-pre font-mono text-muted/70">{`------------------------------
${receipt.discounts[0].label.padEnd(22)}${money(receipt.discounts[0].amount).padStart(8)}
${"TOTAL".padEnd(22)}${money(receiptTotal).padStart(8)}`}</pre>

          {running && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 h-6 bg-accent/10 transition-[top] duration-200 ease-linear"
              style={{ top: `${2.6 + (read / totalSteps) * 82}%` }}
            >
              <div className="h-px w-full bg-accent/70" />
            </div>
          )}
        </div>

        <div className="min-h-[12rem] border border-border/70 p-2 text-[10px] leading-relaxed">
          <p className="text-muted/50">receipt.json</p>
          {read === 0 ? (
            <p className="mt-2 text-muted/40">nothing read yet</p>
          ) : (
            <div className="mt-1 space-y-0.5">
              <p className="text-muted">
                shop <span className="text-foreground">{receipt.shop}</span>
              </p>
              <p className="text-muted">
                date <span className="text-foreground">{receipt.date}</span>
              </p>
              <p className="text-muted">
                items{" "}
                <span className="text-foreground">
                  {Math.min(read, receipt.lines.length)}/{receipt.lines.length}
                </span>
              </p>
              {done && (
                <p className="text-muted">
                  total <span className="text-accent">{money(receiptTotal)}</span>
                </p>
              )}

              <div className="mt-2 space-y-1 border-t border-border/60 pt-2">
                {categories.map((category) => (
                  <div key={category.name} className="flex items-center gap-2">
                    <span className="w-14 shrink-0 text-muted">{category.name}</span>
                    <div className="h-1.5 min-w-0 flex-1 bg-surface">
                      <div
                        className="h-full bg-accent/60 transition-[width] duration-300"
                        style={{ width: `${category.ratio * 100}%` }}
                      />
                    </div>
                    <span className="w-12 shrink-0 text-right text-foreground">
                      {money(category.value)}
                    </span>
                  </div>
                ))}
              </div>

              <p className="pt-2 text-muted/60">
                {saved
                  ? "saved to history"
                  : done
                    ? "nothing is saved until you confirm"
                    : "reading…"}
              </p>
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
