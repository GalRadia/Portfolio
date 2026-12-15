"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * How long a step should hold so it can be read: a short pause to notice the change,
 * then a normal reading pace of about 4.5 words a second, within sensible bounds.
 */
export function readMs(text: string, extraWords = 0) {
  const words = text.split(/\s+/).filter(Boolean).length + extraWords;
  return Math.min(6500, Math.max(3000, 1200 + words * 220));
}

/**
 * Steps through a scripted loop: `durations[i]` is how long step i holds.
 * Plays only while at least a third of it is on screen and the tab is visible.
 * Reduced motion shows the last step, still, until `goTo` picks another.
 * Pass a module-level array.
 */
export function useLoop(durations: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(node);
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const running = onScreen && pageVisible && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => clearTimeout(timer);
  }, [running, step, durations]);

  return {
    ref,
    step: reduced && !chosen ? durations.length - 1 : step,
    paused: paused || reduced,
    reduced,
    toggle: () => setPaused((p) => !p),
    /** Jump to a step; the loop carries on from there unless paused. */
    goTo: (target: number) => {
      setChosen(true);
      setStep(target);
    },
  };
}
