"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DemoButton, DemoFrame } from "@/components/demos/DemoFrame";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { buildWorkload, simulate, type LaneResult } from "@/lib/scheduler-sim";

/**
 * Averages only over processes both lanes have finished. Comparing each lane's
 * own completed set would be apples-to-oranges mid-run, since the lanes retire
 * work in a different order.
 */
function liveAverages(baseline: LaneResult, ml: LaneResult, tick: number) {
  const common = baseline.procs
    .map((_, index) => index)
    .filter(
      (index) =>
        baseline.completedAt[index] > 0 &&
        baseline.completedAt[index] <= tick &&
        ml.completedAt[index] > 0 &&
        ml.completedAt[index] <= tick
    );

  if (common.length === 0) return { baseline: null, ml: null, count: 0 };

  const average = (lane: LaneResult) =>
    common.reduce(
      (sum, index) => sum + (lane.completedAt[index] - lane.procs[index].arrival),
      0
    ) / common.length;

  return { baseline: average(baseline), ml: average(ml), count: common.length };
}

function Lane({
  title,
  subtitle,
  result,
  tick,
}: {
  title: string;
  subtitle: string;
  result: LaneResult;
  tick: number;
}) {
  const frame = result.frames[Math.min(tick, result.frames.length - 1)];

  return (
    <div className="min-w-0 border border-border/70">
      <div className="flex items-baseline justify-between gap-2 border-b border-border/70 px-2 py-1.5">
        <span className="text-[11px] text-foreground">{title}</span>
        <span className="text-[10px] text-muted/70">{subtitle}</span>
      </div>
      <div className="space-y-1 p-2">
        {result.procs.map((proc, index) => {
          const arrived = proc.arrival <= tick;
          const remaining = frame ? frame.remaining[index] : proc.burst;
          const done = arrived && remaining === 0;
          const running = frame?.running === index;
          const progress = ((proc.burst - remaining) / proc.burst) * 100;
          const turnaround = result.completedAt[index] - proc.arrival;

          return (
            <div key={proc.id} className="flex items-center gap-2 text-[10px]">
              <span
                className={`w-14 shrink-0 truncate ${
                  running ? "text-accent" : arrived ? "text-foreground" : "text-muted/40"
                }`}
              >
                {proc.name}
              </span>
              <span
                className={`w-7 shrink-0 text-right ${
                  proc.nice < 0 ? "text-accent/80" : proc.nice > 0 ? "text-warn/80" : "text-muted/60"
                }`}
              >
                {proc.nice > 0 ? `+${proc.nice}` : proc.nice}
              </span>
              <div className="h-1.5 min-w-0 flex-1 bg-surface">
                <div
                  className={`h-full ${
                    done ? "bg-accent/30" : running ? "bg-accent" : "bg-muted/35"
                  }`}
                  style={{ width: `${arrived ? progress : 0}%` }}
                />
              </div>
              <span className="w-8 shrink-0 text-right text-muted/70">
                {done ? `${turnaround}t` : arrived ? `${remaining}` : "·"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DemoScheduler({ autoRun }: { autoRun: number }) {
  const reducedMotion = usePrefersReducedMotion();
  const { baseline, ml, totalTicks } = useMemo(() => {
    const workload = buildWorkload(42);
    const baselineResult = simulate(workload, false);
    const mlResult = simulate(workload, true);
    return {
      baseline: baselineResult,
      ml: mlResult,
      totalTicks: Math.max(baselineResult.frames.length, mlResult.frames.length),
    };
  }, []);

  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  // Starts at 0, not at `autoRun`: the lazy chunk can mount *after* the palette
  // has already bumped the counter, and that request must still fire.
  const startedRef = useRef(0);

  const finished = tick >= totalTicks - 1;

  const start = () => {
    if (reducedMotion) {
      setTick(totalTicks - 1);
      setPlaying(false);
      return;
    }
    if (finished) setTick(0);
    setPlaying(true);
  };

  const reset = () => {
    setPlaying(false);
    setTick(0);
  };

  // Runs only when the palette bumps autoRun, never on mount.
  useEffect(() => {
    if (autoRun === startedRef.current) return;
    // Marked inside the timeout, not before it: StrictMode's double-invoke
    // clears the first timer, and the re-run must still be allowed to schedule.
    const timer = setTimeout(() => {
      startedRef.current = autoRun;
      if (reducedMotion) {
        setTick(totalTicks - 1);
        return;
      }
      setTick(0);
      setPlaying(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [autoRun, reducedMotion, totalTicks]);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setTick((current) => {
        if (current >= totalTicks - 1) {
          setPlaying(false);
          return totalTicks - 1;
        }
        return current + 1;
      });
    }, 38 / speed);
    return () => clearInterval(interval);
  }, [playing, speed, totalTicks]);

  const averages = liveAverages(baseline, ml, tick);
  const delta =
    averages.baseline && averages.ml
      ? ((averages.baseline - averages.ml) / averages.baseline) * 100
      : null;

  return (
    <DemoFrame
      label="scheduler.sim"
      statusTone={playing ? "accent" : "muted"}
      status={`tick ${tick}/${totalTicks - 1}`}
      controls={
        <>
          <DemoButton onClick={playing ? () => setPlaying(false) : start} tone="accent">
            {playing ? "pause" : finished ? "replay" : "run"}
          </DemoButton>
          <DemoButton onClick={reset} disabled={tick === 0 && !playing}>
            reset
          </DemoButton>
          <DemoButton onClick={() => setSpeed((value) => (value === 1 ? 4 : 1))}>
            {speed}×
          </DemoButton>
          <span className="ml-auto text-[10px] text-muted/70">
            eBPF exec/exit → XGBoost → k-means → nice
          </span>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <Lane
          title="baseline"
          subtitle="every process nice 0"
          result={baseline}
          tick={tick}
        />
        <Lane
          title="ml-scheduled"
          subtitle="nice from predicted burst"
          result={ml}
          tick={tick}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-border/70 pt-2.5 text-[11px]">
        <span className="text-muted">
          avg turnaround over {averages.count}/{baseline.procs.length} retired
        </span>
        <span className="text-muted">
          baseline <span className="text-foreground">{averages.baseline?.toFixed(1) ?? "—"}t</span>
        </span>
        <span className="text-muted">
          ml <span className="text-foreground">{averages.ml?.toFixed(1) ?? "—"}t</span>
        </span>
        {delta !== null && (
          <span className={delta > 0 ? "text-accent" : "text-miss"}>
            {delta > 0 ? "−" : "+"}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>
      <p className="mt-1.5 text-[10px] text-muted/60">
        Simulated CFS over a fixed workload. The real system measured over 5% off average
        turnaround against an unmodified kernel scheduler.
      </p>
    </DemoFrame>
  );
}
