"use client";

import { useState } from "react";
import Image from "next/image";

// Main photo with thumbnails. With a single photo it is just the photo.
export default function ProductGallery({ images, title, soldOut = false }) {
  const [active, setActive] = useState(0);
  const current = images[active] || images[0];

  return (
    // min-w-0 lets the thumbnail row scroll instead of widening the page.
    <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <div className="arch bg-tint px-[10%] pb-[6%] pt-[14%]">
        <div className="relative aspect-square">
        {current ? (
          <Image
            key={current}
            src={current}
            alt={title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`cutout object-contain ${soldOut ? "opacity-70 grayscale" : ""}`}
          />
        ) : (
          <p className="grid h-full place-items-center text-muted">No photo yet</p>
        )}
        </div>
      </div>

      {images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-current={i === active}
              className={`relative aspect-square w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-tint transition-colors ${
                i === active ? "border-ink" : "border-transparent hover:border-slate-300"
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" className="cutout object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
