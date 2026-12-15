"use client";

import { Stage, StepNav } from "@/components/usage/Frames";
import { readMs, useLoop } from "@/components/usage/useLoop";

/* Three candidate visuals for the "great accelerator" post. Keep the one that's picked. */

// ---------------------------------------------------------------- 1. The long silence

/** RSA challenge records, from the RSA Factoring Challenge table on Wikipedia. */
const RECORDS = [
  { date: "2020-02-28", name: "RSA-250", who: "six researchers" },
  { date: "2026-09-03", name: "RSA-260", who: "one engineer, AI agents" },
  { date: "2026-09-19", name: "RSA-896", who: "one researcher, Claude" },
  { date: "2026-11-12", name: "RSA-270", who: "same engineer as RSA-260" },
] as const;

const T0 = Date.parse("2020-01-01");
const T1 = Date.parse("2027-01-01");
const pos = (date: string) => ((Date.parse(date) - T0) / (T1 - T0)) * 100;
// The zoom shows September 1 to November 30, 2026.
const Z0 = Date.parse("2026-09-01");
const Z1 = Date.parse("2026-11-30");
const zoomPos = (date: string) => ((Date.parse(date) - Z0) / (Z1 - Z0)) * 100;
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];

const SILENCE = [
  "February 2020: a team of six researchers sets the RSA record.",
  "Then nothing. For six and a half years, nobody beats it.",
  "September 2026: one engineer and a group of AI agents beat it in three weeks.",
  "And then two more fall, all within ten weeks.",
] as const;
const SILENCE_MS = SILENCE.map((caption, i) => readMs(caption, i === 1 ? 6 : 3));

export function LongSilence() {
  const { ref, step, paused, reduced, toggle, goTo } = useLoop(SILENCE_MS);
  const silence = pos(RECORDS[1].date) - pos(RECORDS[0].date);

  return (
    <Stage
      loopRef={ref}
      paused={paused}
      reduced={reduced}
      onToggle={toggle}
      className="my-10 rounded-xl"
      controls={<StepNav captions={SILENCE} current={step} onPick={goTo} />}
      label="A timeline of RSA records, to scale. RSA-250 in February 2020, then nothing for six and a half years, then RSA-260 on September 3, RSA-896 on September 19 and RSA-270 on November 12, 2026."
    >
      <div className="px-4 pb-14 pt-3 sm:px-6">
        <p key={step} className="usage-rise min-h-[3.5rem] font-display text-lg font-semibold leading-snug text-foreground">
          {SILENCE[step]}
        </p>

        <div className="mt-4 rounded-lg border border-border bg-white px-4 pb-4 pt-8 sm:px-6">
          {/* Timeline, to scale */}
          <div className="relative h-10">
            <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
            {step >= 1 && (
              <span
                className="usage-grow absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-muted/50"
                style={{ left: `${pos(RECORDS[0].date)}%`, width: `${silence}%`, animationDuration: reduced ? "0s" : "4s", animationTimingFunction: "linear" }}
              />
            )}
            {step >= 1 && (
              <span
                className="usage-rise absolute -top-6 -translate-x-1/2 whitespace-nowrap text-xs text-muted"
                style={{ left: `${pos(RECORDS[0].date) + silence / 2}%`, animationDelay: reduced ? "0s" : "1.2s" }}
              >
                six and a half years of nothing
              </span>
            )}
            {RECORDS.map((record, i) => {
              const shown = i === 0 ? true : i === 1 ? step >= 2 : step >= 3;
              return shown ? (
                <span
                  key={record.name}
                  className={`usage-pop absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${i === 0 ? "bg-foreground" : "bg-accent"}`}
                  style={{ left: `${pos(record.date)}%`, animationDelay: i > 1 && !reduced ? `${(i - 2) * 0.5}s` : undefined }}
                />
              ) : null;
            })}
          </div>
          <div className="relative h-5 text-[11px] text-muted" aria-hidden="true">
            {YEARS.map((year) => (
              <span key={year} className="absolute -translate-x-1/2 tabular-nums" style={{ left: `${pos(`${year}-01-01`)}%` }}>
                {year}
              </span>
            ))}
          </div>

          {/* Zoom on autumn 2026, where the last three dots overlap at full scale */}
          <div className={`mt-4 border-t border-dashed border-border pt-3 transition-opacity duration-500 ${step >= 2 ? "opacity-100" : "opacity-0"}`}>
            <p className="text-xs text-muted">Zoomed in: September to November 2026</p>
            <div className="relative mt-3 h-14">
              <span className="absolute inset-x-0 top-2 h-px bg-border" />
              {RECORDS.slice(1).map((record, i) =>
                (i === 0 ? step >= 2 : step >= 3) ? (
                  <div
                    key={record.name}
                    className="usage-pop absolute top-0 -translate-x-1/2 text-center"
                    style={{ left: `${Math.min(92, Math.max(8, zoomPos(record.date)))}%`, animationDelay: i > 0 && !reduced ? `${(i - 1) * 0.5}s` : undefined }}
                  >
                    <span className="mx-auto block size-3.5 rounded-full bg-accent ring-2 ring-white" />
                    <span className="mt-1 block whitespace-nowrap text-xs font-semibold text-foreground">{record.name}</span>
                    <span className="block whitespace-nowrap text-[11px] text-muted">
                      {new Date(record.date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}
                    </span>
                  </div>
                ) : null,
              )}
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">Source: the RSA Factoring Challenge table on Wikipedia.</p>
      </div>
    </Stage>
  );
}

// ---------------------------------------------------------------- 2. Where the time goes

/** Illustrative shares of one project, not measurements. Before totals 100, after 60. */
const SHIFT = [
  { label: "Before AI", caption: "Before: most of a project goes into building it.", parts: { decide: 15, build: 65, check: 20 } },
  {
    label: "With AI",
    caption: "With AI: building shrinks. Checking becomes the biggest part, and the whole project ends sooner.",
    parts: { decide: 15, build: 10, check: 35 },
  },
] as const;
const PARTS = [
  { key: "decide", name: "Decide", tone: "bg-foreground/80 text-white" },
  { key: "build", name: "Build", tone: "bg-accent text-white" },
  { key: "check", name: "Check", tone: "bg-warn text-white" },
] as const;
const SHIFT_MS = SHIFT.map((s) => readMs(s.caption, 6));

export function TimeShift() {
  const { ref, step, paused, reduced, toggle, goTo } = useLoop(SHIFT_MS);
  const now = SHIFT[step];

  return (
    <Stage
      loopRef={ref}
      paused={paused}
      reduced={reduced}
      onToggle={toggle}
      className="my-10 rounded-xl"
      controls={
        <div role="group" aria-label="Show the project" className="flex gap-1.5 px-4 pt-4 sm:px-6 sm:pt-6">
          {SHIFT.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => goTo(i)}
              aria-pressed={i === step}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                i === step ? "bg-accent text-white" : "bg-white text-muted ring-1 ring-border hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      }
      label="An illustration of one project's time. Before AI: decide, a long build, then a short check. With AI: the build shrinks, checking becomes the biggest part, and the project ends sooner."
    >
      <div className="px-4 pb-14 pt-3 sm:px-6">
        <p key={step} className="usage-rise min-h-[3.5rem] font-display text-lg font-semibold leading-snug text-foreground">
          {now.caption}
        </p>
        <div className="mt-4 rounded-lg border border-border bg-white p-4 sm:p-5">
          <p className="text-xs text-muted">One project, from idea to release</p>
          <div className="mt-3 flex h-12 gap-1">
            {PARTS.map((part) => (
              <div
                key={part.key}
                className={`flex items-center justify-center overflow-hidden rounded-md text-xs font-semibold transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${part.tone}`}
                style={{ width: `${now.parts[part.key]}%` }}
              >
                <span className="truncate px-1">{part.name}</span>
              </div>
            ))}
            <div className="flex flex-1 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted">
              {step === 1 && <span className="usage-rise truncate px-1">time saved</span>}
            </div>
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-muted" aria-hidden="true">
            <span>Start</span>
            <span>Where the old plan ended</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">An illustration of the idea, not measured data.</p>
      </div>
    </Stage>
  );
}

// ---------------------------------------------------------------- 3. The moving deadline

const D0 = 2026;
const D1 = 2036;
const yearPos = (year: number) => ((year - D0) / (D1 - D0)) * 100;
const DEADLINES = [
  { year: 2035, caption: "US standards: stop using the old encryption by 2035.", who: "US standards" },
  { year: 2029, caption: "Earlier this year: Cloudflare plans to finish by 2029.", who: "Cloudflare, early 2026" },
  { year: 2027, caption: "December: Cloudflare moves it to 2027, and names AI as a reason.", who: "Cloudflare, Dec 2026" },
] as const;
const DEADLINE_MS = DEADLINES.map((d) => readMs(d.caption, 3));

export function MovingDeadline() {
  const { ref, step, paused, reduced, toggle, goTo } = useLoop(DEADLINE_MS);
  const now = DEADLINES[step];

  return (
    <Stage
      loopRef={ref}
      paused={paused}
      reduced={reduced}
      onToggle={toggle}
      className="my-10 rounded-xl"
      controls={<StepNav captions={DEADLINES.map((d) => d.caption)} current={step} onPick={goTo} />}
      label="The deadline to replace the old encryption, moving toward today: 2035 in the US standards, 2029 in Cloudflare's first plan, then 2027 after AI-accelerated research."
    >
      <div className="px-4 pb-14 pt-3 sm:px-6">
        <p key={step} className="usage-rise min-h-[3.5rem] font-display text-lg font-semibold leading-snug text-foreground">
          {now.caption}
        </p>
        <div className="mt-4 rounded-lg border border-border bg-white px-4 pb-4 pt-16 sm:px-6">
          <div className="relative h-3">
            <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
            {/* Time left until the deadline */}
            <span
              className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-accent/25 transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ width: `${yearPos(now.year)}%` }}
            />
            {/* Earlier deadlines stay as faint marks */}
            {DEADLINES.slice(0, step).map((d) => (
              <span key={d.year} className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted/40" style={{ left: `${yearPos(d.year)}%` }} />
            ))}
            <span
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ left: `${yearPos(now.year)}%` }}
            >
              <span className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-miss px-2 py-1 text-xs font-semibold text-white">
                Deadline {now.year}
              </span>
              <span className="block size-3.5 rounded-full bg-miss ring-2 ring-white" />
            </span>
            <span className="absolute left-0 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
          </div>
          <div className="relative mt-3 h-5 text-[11px] text-muted" aria-hidden="true">
            {[2026, 2028, 2030, 2032, 2034, 2036].map((year) => (
              <span key={year} className="absolute -translate-x-1/2 tabular-nums" style={{ left: `${yearPos(year)}%` }}>
                {year === 2026 ? "Today" : year}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-foreground">
            Time left: <span className="font-semibold tabular-nums">{now.year - D0} {now.year - D0 === 1 ? "year" : "years"}</span>
            <span className="text-muted"> · {now.who}</span>
          </p>
        </div>
        <p className="mt-3 text-xs text-muted">Sources: NIST IR 8547 and Cloudflare. 2035 is the US standards date. 2029 and 2027 are Cloudflare&apos;s own plans.</p>
      </div>
    </Stage>
  );
}
