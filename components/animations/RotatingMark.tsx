"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Decorative compass watermark that turns and drifts as its section scrolls by. */
export function RotatingMark({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ref.current,
        { rotate: -90, yPercent: 15, scale: 0.85 },
        {
          rotate: 90,
          yPercent: -15,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: ref.current?.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none ${className}`}>
      <Image src="/logo/vareno-mark-transparent.png" alt="" width={425} height={425} className="size-full" />
    </div>
  );
}
