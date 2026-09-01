"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export function ProjectGallery({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="relative h-24 w-14 shrink-0 overflow-hidden rounded-lg border border-border transition-colors hover:border-border-hover"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="56px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            className="absolute right-6 top-6 rounded-full border border-white/20 p-2 text-white/80 transition-colors hover:text-white"
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-sm"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={images[openIndex].src}
              alt={images[openIndex].alt}
              fill
              sizes="384px"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
