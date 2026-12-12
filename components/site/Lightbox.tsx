"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useDialog } from "@/hooks/useDialog";

type Shot = { src: string; alt: string };

/**
 * A grid of screenshots, cropped to fit. Clicking one opens it whole, full
 * screen, with arrows (and arrow keys) to step through the rest.
 */
export function Lightbox({ images, className, thumbClassName }: { images: Shot[]; className?: string; thumbClassName?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(null), []);
  useDialog({ open: open !== null, onClose: close, containerRef: dialogRef });

  const step = (by: 1 | -1) => setOpen((i) => (i === null ? null : (i + by + images.length) % images.length));
  const shot = open === null ? null : images[open];

  return (
    <>
      <div className={className}>
        {images.map((image, i) => (
          <figure key={image.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View full size: ${image.alt}`}
              className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-md bg-surface ring-1 ring-border hover:ring-accent ${thumbClassName ?? ""}`}
            >
              <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" />
            </button>
            <figcaption className="mt-2 text-sm leading-snug text-muted">{image.alt}</figcaption>
          </figure>
        ))}
      </div>

      {shot && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1530]/90 p-4 backdrop-blur-sm sm:p-8" onMouseDown={close}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={shot.alt}
            className="relative flex h-full w-full max-w-6xl flex-col"
            onMouseDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
          >
            <div className="flex items-center justify-between gap-4 pb-3 text-sm text-white/80">
              <p className="truncate">{shot.alt}</p>
              <button type="button" onClick={close} autoFocus aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1" onMouseDown={close}>
              <Image src={shot.src} alt={shot.alt} fill sizes="100vw" className="object-contain" />
            </div>
            {images.length > 1 && (
              <div className="flex items-center justify-center gap-4 pt-3 text-sm text-white/80">
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className="tabular-nums">
                  {(open ?? 0) + 1} of {images.length}
                </span>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
