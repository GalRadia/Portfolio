"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { RUN_DEMO_EVENT } from "@/lib/demo-events";
import type { DemoSlug } from "@/lib/demos";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex h-56 items-center justify-center border border-border bg-background text-[11px] text-muted/50">
      {label}
    </div>
  );
}

const demos: Record<DemoSlug, React.ComponentType<{ autoRun: number }>> = {
  cap2cook: dynamic(
    () => import("@/components/demos/DemoCap2Cook").then((mod) => mod.DemoCap2Cook),
    { ssr: false, loading: () => <Placeholder label="loading demo" /> }
  ),
  receipto: dynamic(
    () => import("@/components/demos/DemoReceipto").then((mod) => mod.DemoReceipto),
    { ssr: false, loading: () => <Placeholder label="loading demo" /> }
  ),
  "artificial-scheduler": dynamic(
    () => import("@/components/demos/DemoScheduler").then((mod) => mod.DemoScheduler),
    { ssr: false, loading: () => <Placeholder label="loading demo" /> }
  ),
};

/**
 * Mounts a project's demo once it scrolls near the viewport, and re-runs it when
 * the command palette asks for it by slug.
 */
export function ProjectDemo({ slug }: { slug: DemoSlug }) {
  const [visible, setVisible] = useState(false);
  const [autoRun, setAutoRun] = useState(0);
  const holderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = holderRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onRun = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== slug) return;
      setVisible(true);
      // No need to wait for the demo to mount: it reads autoRun on its first
      // render, so a bump that lands before the lazy chunk arrives still runs.
      setAutoRun((count) => count + 1);
    };
    window.addEventListener(RUN_DEMO_EVENT, onRun);
    return () => window.removeEventListener(RUN_DEMO_EVENT, onRun);
  }, [slug]);

  const Demo = demos[slug];

  return (
    <div ref={holderRef}>
      {visible ? <Demo autoRun={autoRun} /> : <Placeholder label="demo idle" />}
    </div>
  );
}
