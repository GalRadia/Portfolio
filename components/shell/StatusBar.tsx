"use client";

import { useEffect, useRef } from "react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { KeyCap } from "@/components/ui/primitives";
import { contact } from "@/lib/content";
import { sections } from "@/lib/sections";
import { useModKey } from "@/hooks/useModKey";
import { useShell } from "@/components/shell/ShellProvider";

export function StatusBar() {
  const { activeId, notice, openPalette } = useShell();
  const modKey = useModKey();
  const progressRef = useRef<HTMLDivElement>(null);

  const active = sections.find((section) => section.id === activeId) ?? sections[0];
  const path = active.id === "top" ? "~" : `~/${active.label}`;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-5 text-xs">
        <a href="#top" className="flex items-center gap-0 whitespace-nowrap">
          <span className="text-accent">gal@radia</span>
          <span className="text-muted">:</span>
          <span className="text-foreground">{path}</span>
          <span className="text-muted">$</span>
        </a>

        <div className="flex items-center gap-3">
          {notice ? (
            <span className="truncate text-accent" role="status">
              {notice}
            </span>
          ) : (
            <button
              type="button"
              onClick={openPalette}
              className="flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
              aria-label="Open command palette"
            >
              <span className="hidden sm:inline">commands</span>
              <KeyCap>{modKey}</KeyCap>
              <KeyCap>K</KeyCap>
            </button>
          )}
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <GithubIcon size={15} />
          </a>
        </div>
      </div>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-px origin-left bg-accent/70"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
