"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Steps through a scripted loop: `durations[i]` is how long step i holds.
 * Plays only while at least a third of it is on screen and the tab is visible.
 * Reduced motion shows the last step, still. Pass a module-level array.
 */
export function useLoop(durations: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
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
    step: reduced ? durations.length - 1 : step,
    paused: paused || reduced,
    reduced,
    toggle: () => setPaused((p) => !p),
  };
}
