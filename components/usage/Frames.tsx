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

/** The visual's stage: a tinted panel, the loop, and a pause button. */
export function Stage({
  loopRef,
  paused,
  reduced,
  onToggle,
  label,
  children,
  className = "",
}: {
  loopRef: RefObject<HTMLDivElement | null>;
  paused: boolean;
  reduced: boolean;
  onToggle: () => void;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div ref={loopRef} className={`visual-tint relative overflow-hidden ${className}`}>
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
