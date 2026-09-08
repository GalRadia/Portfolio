import { schedulerBinaries } from "@/lib/demo-data";

/**
 * A small CFS-flavoured scheduler simulation, used by the Artificial Scheduler
 * demo. Both lanes run the same virtual-runtime policy over the same workload;
 * the only difference is that the ML lane sets each process's nice value from a
 * predicted burst time before it competes for CPU. Fully deterministic.
 */

export type Proc = {
  id: number;
  name: string;
  arrival: number;
  burst: number;
  /** What the model thought the burst would be. Baseline ignores this. */
  predicted: number;
  nice: number;
};

export type Frame = {
  remaining: number[];
  running: number | null;
};

export type LaneResult = {
  procs: Proc[];
  frames: Frame[];
  /** Tick at which each process finished, or -1 if it never did. */
  completedAt: number[];
  avgTurnaround: number;
};

const NICE_0_LOAD = 1024;

function weightFor(nice: number) {
  return NICE_0_LOAD / Math.pow(1.25, nice);
}

/** mulberry32 - tiny seeded PRNG so every replay is identical. */
function rng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Maps a predicted burst to a nice value, standing in for the k-means classes. */
export function niceForPrediction(predicted: number) {
  if (predicted < 4) return -10;
  if (predicted < 8) return -6;
  if (predicted < 16) return 0;
  if (predicted < 28) return 6;
  return 12;
}

export function buildWorkload(seed = 42): Proc[] {
  const random = rng(seed);
  return schedulerBinaries.map((binary, index) => {
    // The model is good but not perfect: +/-15% on the burst estimate.
    const error = (random() - 0.5) * 0.3;
    const predicted = Math.max(1, Math.round(binary.burst * (1 + error)));
    return {
      id: index,
      name: binary.name,
      arrival: index * 2,
      burst: binary.burst,
      predicted,
      nice: 0,
    };
  });
}

export function simulate(workload: Proc[], useMl: boolean): LaneResult {
  const procs = workload.map((proc) => ({
    ...proc,
    nice: useMl ? niceForPrediction(proc.predicted) : 0,
  }));

  const remaining = procs.map((proc) => proc.burst);
  const vruntime = procs.map(() => 0);
  const started = procs.map(() => false);
  const completedAt = procs.map(() => -1);
  // frames[i] is the state after i ticks, so frames[0] is the untouched queue.
  const frames: Frame[] = [{ remaining: [...remaining], running: null }];

  const totalWork = procs.reduce((sum, proc) => sum + proc.burst, 0);
  const lastArrival = Math.max(...procs.map((proc) => proc.arrival));
  const maxTicks = totalWork + lastArrival + 2;

  for (let tick = 0; tick < maxTicks; tick += 1) {
    const runnable = procs
      .map((proc, index) => index)
      .filter((index) => procs[index].arrival <= tick && remaining[index] > 0);

    // A process joining the queue inherits the current minimum so it is not
    // instantly starved by everything that has already accrued runtime.
    const minVruntime = runnable.length
      ? Math.min(...runnable.filter((index) => started[index]).map((i) => vruntime[i]), Infinity)
      : 0;
    for (const index of runnable) {
      if (!started[index]) {
        vruntime[index] = Number.isFinite(minVruntime) ? minVruntime : 0;
        started[index] = true;
      }
    }

    let running: number | null = null;
    if (runnable.length > 0) {
      running = runnable.reduce((best, index) =>
        vruntime[index] < vruntime[best] ? index : best
      );
      remaining[running] -= 1;
      vruntime[running] += NICE_0_LOAD / weightFor(procs[running].nice);
      if (remaining[running] === 0) completedAt[running] = tick + 1;
    }

    frames.push({ remaining: [...remaining], running });

    if (remaining.every((value) => value === 0)) break;
  }

  const turnarounds = procs.map((proc, index) => completedAt[index] - proc.arrival);
  const avgTurnaround =
    turnarounds.reduce((sum, value) => sum + value, 0) / turnarounds.length;

  return { procs, frames, completedAt, avgTurnaround };
}
