"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DemoButton, DemoFrame } from "@/components/demos/DemoFrame";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cap2cookSources, type Cap2CookSource } from "@/lib/demo-data";

const traceTone = {
  out: "text-muted",
  dim: "text-muted/55",
  hit: "text-accent",
  miss: "text-miss",
} as const;

/** How many recipe fields have materialised, in reveal order. */
const FIELD_COUNT = 5;

export function DemoCap2Cook({ autoRun }: { autoRun: number }) {
  const reducedMotion = usePrefersReducedMotion();
  const [source, setSource] = useState<Cap2CookSource>(cap2cookSources[0]);
  const [steps, setSteps] = useState(0);
  const [fields, setFields] = useState(0);
  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  // Starts at 0, not at `autoRun`: the lazy chunk can mount *after* the palette
  // has already bumped the counter, and that request must still fire.
  const startedRef = useRef(0);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const run = useCallback(
    (target: Cap2CookSource) => {
      clearTimers();
      setSource(target);

      if (reducedMotion) {
        setSteps(target.trace.length);
        setFields(FIELD_COUNT);
        setRunning(false);
        return;
      }

      setSteps(0);
      setFields(0);
      setRunning(true);

      // Trace lines land on their own simulated latency, then the parsed
      // recipe fills in field by field.
      let elapsed = 0;
      target.trace.forEach((step, index) => {
        elapsed += Math.max(120, step.ms * 0.55);
        timers.current.push(setTimeout(() => setSteps(index + 1), elapsed));
      });

      for (let index = 0; index < FIELD_COUNT; index += 1) {
        timers.current.push(
          setTimeout(() => setFields(index + 1), elapsed + 220 + index * 160)
        );
      }
      timers.current.push(
        setTimeout(() => setRunning(false), elapsed + 260 + FIELD_COUNT * 160)
      );
    },
    [clearTimers, reducedMotion]
  );

  useEffect(() => {
    if (autoRun === startedRef.current) return;
    startedRef.current = autoRun;
    run(source);
  }, [autoRun, run, source]);

  const totalMs = source.trace.reduce((sum, step) => sum + step.ms, 0);
  const done = fields >= FIELD_COUNT;

  return (
    <DemoFrame
      label="pipeline.trace"
      statusTone={running ? "accent" : "muted"}
      status={done ? `resolved by ${source.resolvedBy}` : running ? "running" : "idle"}
      controls={
        <>
          <DemoButton onClick={() => run(source)} tone="accent" disabled={running}>
            {running ? "running" : "run"}
          </DemoButton>
          {cap2cookSources.map((candidate) => (
            <DemoButton
              key={candidate.id}
              onClick={() => run(candidate)}
              disabled={running}
            >
              {candidate.host}
            </DemoButton>
          ))}
        </>
      }
    >
      <label className="flex items-center gap-2 border border-border bg-surface/60 px-2 py-1.5 text-[11px]">
        <span className="shrink-0 text-accent">url</span>
        <input
          readOnly
          value={source.url}
          aria-label="Recipe URL to parse"
          className="w-full truncate bg-transparent text-foreground focus:outline-none"
        />
      </label>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="min-h-[9.5rem] border border-border/70 p-2 text-[10px] leading-relaxed">
          {steps === 0 && !running && (
            <p className="text-muted/50">press run to trace the parse</p>
          )}
          {source.trace.slice(0, steps).map((step) => (
            <p key={step.text} className={traceTone[step.tone]}>
              <span className="text-muted/40">{String(step.ms).padStart(4)}ms </span>
              {step.text}
            </p>
          ))}
          {running && steps < source.trace.length && (
            <p className="text-muted/50">
              <span className="caret text-accent">▊</span>
            </p>
          )}
          {done && (
            <p className="mt-1.5 border-t border-border/60 pt-1.5 text-muted">
              total <span className="text-foreground">{totalMs}ms</span> · llm cost{" "}
              <span className={source.costUsd > 0 ? "text-warn" : "text-accent"}>
                ${source.costUsd.toFixed(4)}
              </span>
            </p>
          )}
        </div>

        <div className="min-h-[9.5rem] border border-border/70 p-2 text-[10px] leading-relaxed">
          <p className="text-muted/50">recipe.json</p>
          {fields === 0 ? (
            <p className="mt-2 text-muted/40">waiting for parse</p>
          ) : (
            <div className="mt-1">
              <p className="text-muted/60">{"{"}</p>
              {fields >= 1 && (
                <Field name="title" value={`"${source.recipe.title}"`} highlight />
              )}
              {fields >= 2 && <Field name="lang" value={`"${source.recipe.lang}"`} />}
              {fields >= 3 && <Field name="servings" value={String(source.recipe.servings)} />}
              {fields >= 4 && <Field name="time" value={`"${source.recipe.time}"`} />}
              {fields >= 5 && (
                <>
                  <Field
                    name="ingredients"
                    value={`[${source.recipe.ingredients.length} items]`}
                  />
                  <Field name="steps" value={`[${source.recipe.steps} items]`} />
                  <ul className="ml-4 mt-1 space-y-0.5 text-muted/70">
                    {source.recipe.ingredients.slice(0, 3).map((ingredient) => (
                      <li key={ingredient}>· {ingredient}</li>
                    ))}
                    <li className="text-muted/40">
                      · +{source.recipe.ingredients.length - 3} more
                    </li>
                  </ul>
                </>
              )}
              <p className="text-muted/60">{"}"}</p>
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

function Field({
  name,
  value,
  highlight = false,
}: {
  name: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <p className="ml-3">
      <span className="text-muted">&quot;{name}&quot;</span>
      <span className="text-muted/50">: </span>
      <span className={highlight ? "text-accent" : "text-foreground"}>{value}</span>
      <span className="text-muted/50">,</span>
    </p>
  );
}
