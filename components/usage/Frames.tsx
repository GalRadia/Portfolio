"use client";

import { Pause, Play } from "lucide-react";
import type { ReactNode, RefObject } from "react";

/**
 * A phone sized by its container's height. Everything inside is sized in `em`
 * off a font size in container-width units, so the screen scales as one picture.
 */
export function Phone({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className="relative aspect-[9/19] h-full shrink-0 overflow-hidden rounded-[1.6rem] shadow-[0_18px_40px_-18px_rgba(15,30,61,0.5)] ring-[5px] ring-[#1b2233] [container-type:inline-size]">
      <div className={`absolute inset-0 text-[6.4cqw] leading-snug ${dark ? "bg-[#111317] text-white" : "bg-white text-[#111]"}`}>
        {children}
      </div>
    </div>
  );
}

/** A desktop window with a title bar, same em-based scaling as Phone. */
export function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative w-full max-w-[42rem] overflow-hidden rounded-lg bg-white shadow-[0_18px_40px_-18px_rgba(15,30,61,0.45)] ring-1 ring-black/10 [container-type:inline-size]">
      <div className="flex items-center gap-[0.5em] border-b border-black/5 bg-[#f3f4f6] px-[1em] py-[0.55em] text-[1.6cqw] text-[#555]">
        <span className="size-[0.7em] rounded-full bg-black/15" />
        <span className="size-[0.7em] rounded-full bg-black/15" />
        <span className="size-[0.7em] rounded-full bg-black/15" />
        <span className="ml-[0.6em] font-medium">{title}</span>
      </div>
      <div className="text-[2cqw] leading-snug text-[#1a2233]">{children}</div>
    </div>
  );
}

/** Numbered step buttons for a scripted loop: click one to jump the animation there. */
export function StepNav({ captions, current, onPick }: { captions: readonly string[]; current: number; onPick: (index: number) => void }) {
  return (
    <nav aria-label="Animation steps" className="px-4 pt-4 sm:px-6 sm:pt-6">
      <ol className="flex flex-wrap items-center gap-1.5">
        {captions.map((caption, i) => {
          const state = i === current ? "now" : i < current ? "done" : "next";
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => onPick(i)}
                aria-label={`Step ${i + 1}: ${caption}`}
                aria-current={state === "now" ? "step" : undefined}
                title={caption}
                className={`grid size-8 place-items-center rounded-full text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  state === "now"
                    ? "bg-accent text-white"
                    : state === "done"
                      ? "bg-accent-soft text-accent hover:bg-accent/20"
                      : "bg-white text-muted ring-1 ring-border hover:text-foreground hover:ring-border-hover"
                }`}
              >
                {i + 1}
              </button>
            </li>
          );
        })}
        <li className="ml-1 text-xs text-muted">Click a step to jump to it</li>
      </ol>
    </nav>
  );
}

/** The visual's stage: a tinted panel, the loop, and a pause button. */
export function Stage({
  loopRef,
  paused,
  reduced,
  onToggle,
  label,
  children,
  controls,
  className = "",
}: {
  loopRef: RefObject<HTMLDivElement | null>;
  paused: boolean;
  reduced: boolean;
  onToggle: () => void;
  label: string;
  children: ReactNode;
  /** Interactive controls; they sit outside the role="img" picture so they stay reachable. */
  controls?: ReactNode;
  className?: string;
}) {
  return (
    <div ref={loopRef} className={`visual-tint relative overflow-hidden ${className}`}>
      {controls}
      <div role="img" aria-label={label} className="h-full w-full">
        {children}
      </div>
      {!reduced && (
        <button
          type="button"
          onClick={(event) => {
            // Cards wrap the visual in a link; the button must not navigate.
            event.preventDefault();
            event.stopPropagation();
            onToggle();
          }}
          aria-label={paused ? "Play animation" : "Pause animation"}
          className="absolute bottom-3 right-3 z-10 grid size-8 place-items-center rounded-full bg-white/90 text-foreground shadow ring-1 ring-black/5 hover:bg-white"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
