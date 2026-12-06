"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteImage } from "@/types";

/**
 * Drag/keyboard comparison between a technical "blueprint" rendering
 * and the full visualization of the same concept.
 */
export function ImageCompare({ image }: { image: SiteImage }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-[4/5] w-full select-none overflow-hidden bg-charcoal">
      {/* Visualization (base) */}
      <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-cover" />

      {/* Blueprint (overlay, clipped) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
        <div className="absolute inset-0 bg-charcoal" />
        <Image
          src={image.src}
          alt=""
          fill
          sizes="(min-width:1024px) 70vw, 100vw"
          className="object-cover opacity-70 mix-blend-screen [filter:grayscale(1)_invert(1)_contrast(2.2)_brightness(0.75)]"
        />
        <div className="bg-blueprint absolute inset-0" />
        <span className="t-label absolute left-5 top-5 text-gold-light">Blueprint</span>
      </div>
      <span className="t-label absolute right-5 top-5 text-white" aria-hidden>
        Visualization
      </span>

      {/* Handle */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-gold-light" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold-light bg-charcoal/70 text-xs text-gold-light backdrop-blur">
          ⟷
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare blueprint and visualization"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
