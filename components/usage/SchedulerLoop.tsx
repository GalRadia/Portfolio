"use client";

import { Stage, Window } from "@/components/usage/Frames";
import { useLoop } from "@/components/usage/useLoop";
import { buildWorkload, simulate, type LaneResult } from "@/lib/scheduler-sim";

const workload = buildWorkload();
const baseline = simulate(workload, false);
const ml = simulate(workload, true);
const ticks = Math.max(baseline.frames.length, ml.frames.length);
// One step per scheduler tick, then hold the result.
const STEPS = [...Array.from({ length: ticks - 1 }, () => 95), 3200];
const SHOWN = 7;

/** The scheduler daemon at work: the same workload, stock CFS against ML-set nice values. */
export function SchedulerLoop({ className }: { className?: string }) {
  const { ref, step, paused, reduced, toggle } = useLoop(STEPS);
  const done = step === STEPS.length - 1;

  return (
    <Stage
      loopRef={ref}
      paused={paused}
      reduced={reduced}
      onToggle={toggle}
      className={className}
      label={`Artificial Scheduler, illustrated: the same ${workload.length} processes run under the stock scheduler and with predicted nice values, and finish sooner on average.`}
    >
      <div className="flex h-full items-center justify-center p-[5%]">
        <Window title="Artificial Scheduler, illustrated">
          <div className="grid grid-cols-2 gap-[1.2em] p-[1.2em]">
            <Lane title="Stock scheduler" lane={baseline} tick={step} showNice={false} />
            <Lane title="With predictions" lane={ml} tick={step} showNice />
          </div>
          <div className="grid grid-cols-2 gap-[1.2em] border-t border-black/5 px-[1.2em] py-[0.8em]">
            <Avg lane={baseline} done={done} />
            <Avg lane={ml} done={done} accent />
          </div>
          {/* The toy workload exaggerates the gain; the measured result is in the case study. */}
          <p className="px-[1.2em] pb-[0.9em] text-[0.8em] text-[#5d6a82]">Illustration on a toy workload, not a benchmark.</p>
        </Window>
      </div>
    </Stage>
  );
}

function Lane({ title, lane, tick, showNice }: { title: string; lane: LaneResult; tick: number; showNice: boolean }) {
  const frame = lane.frames[Math.min(tick, lane.frames.length - 1)];
  return (
    <div>
      <p className="mb-[0.5em] font-semibold">{title}</p>
      <ul className="space-y-[0.35em]">
        {lane.procs.slice(0, SHOWN).map((proc, i) => {
          const left = frame.remaining[i];
          const arrived = proc.arrival <= tick;
          const pct = ((proc.burst - left) / proc.burst) * 100;
          return (
            <li key={proc.id} className={`grid grid-cols-[3.6em_1fr_3.8em] items-center gap-[0.5em] ${arrived ? "" : "opacity-30"}`}>
              <span className="truncate font-mono text-[0.85em]">{proc.name}</span>
              <span className="h-[0.75em] overflow-hidden rounded-[0.25em] bg-[#eef1f6]">
                <span
                  className={`block h-full rounded-[0.25em] ${left === 0 ? "bg-[#9db3ee]" : frame.running === i ? "bg-[#1f4fd8]" : "bg-[#6f8fe6]"}`}
                  style={{ width: `${pct}%` }}
                />
              </span>
              <span className="whitespace-nowrap text-right font-mono text-[0.8em] text-[#5d6a82]">
                {showNice ? `nice ${proc.nice > 0 ? "+" : ""}${proc.nice}` : left === 0 ? "done" : ""}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Avg({ lane, done, accent = false }: { lane: LaneResult; done: boolean; accent?: boolean }) {
  return (
    <p className="text-[0.85em] text-[#5d6a82]">
      Average turnaround{" "}
      <span className={`font-semibold tabular-nums ${accent ? "text-[#1f4fd8]" : "text-[#1a2233]"}`}>
        {done ? `${lane.avgTurnaround.toFixed(1)} ticks` : "…"}
      </span>
    </p>
  );
}
