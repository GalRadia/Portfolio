"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useDialog } from "@/hooks/useDialog";

export function ProjectGallery({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  useDialog({ open: openIndex !== null, onClose: close, containerRef });

  const step = (direction: 1 | -1) => {
    setOpenIndex((index) =>
      index === null ? null : (index + direction + images.length) % images.length
    );
  };

  return (
    <>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`Open ${image.alt}`}
            className="relative h-24 w-14 shrink-0 overflow-hidden border border-border transition-colors hover:border-accent/60"
          >
            <Image src={image.src} alt={image.alt} fill sizes="56px" className="object-cover" />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
          onMouseDown={close}
        >
          <div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-label={images[openIndex].alt}
            className="relative flex h-full w-full max-w-sm flex-col items-center justify-center"
            onMouseDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
          >
            <div className="relative h-[78vh] w-full">
              <Image
                src={images[openIndex].src}
                alt={images[openIndex].alt}
                fill
                sizes="384px"
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex items-center gap-4 text-[11px] text-white/60">
              <button
                type="button"
                onClick={() => step(-1)}
                className="transition-colors hover:text-white"
              >
                ← prev
              </button>
              <span>
                {openIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                className="transition-colors hover:text-white"
              >
                next →
              </button>
            </div>
            <button
              type="button"
              onClick={close}
              className="absolute -top-2 right-0 border border-white/20 p-2 text-white/70 transition-colors hover:text-white"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
