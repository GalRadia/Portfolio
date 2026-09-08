"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently occupying the top of the viewport.
 * Tracks every observed entry rather than reacting to the newest one, so fast
 * scrolling that fires several entries at once still resolves to the topmost.
 */
export function useScrollSpy(ids: string[], offset = 56) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    const visible = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting);
        }
        const current = ids.filter((id) => visible.get(id));
        if (current.length > 0) {
          setActiveId(current[current.length - 1]);
        }
      },
      { rootMargin: `-${offset}px 0px -70% 0px`, threshold: 0 }
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [ids, offset]);

  return activeId;
}
