"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Label } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Labels sit outside the dial: wrapper handles position, inner .cp-point is animated. */
const points = [
  {
    dir: "N",
    value: "Innovation",
    note: "New ideas and intelligent technology",
    pos: "bottom-full left-1/2 mb-6 w-64 -translate-x-1/2 text-center",
  },
  {
    dir: "E",
    value: "Sustainability",
    note: "Responsible, energy-efficient development",
    pos: "left-full top-1/2 ml-10 w-52 -translate-y-1/2 text-left",
  },
  {
    dir: "S",
    value: "Community",
    note: "Public convenience and everyday experience",
    pos: "top-full left-1/2 mt-6 w-64 -translate-x-1/2 text-center",
  },
  {
    dir: "W",
    value: "Quality",
    note: "Thoughtful design and professional execution",
    pos: "right-full top-1/2 mr-10 w-52 -translate-y-1/2 text-right",
  },
];

const shineMask = {
  backgroundImage: "linear-gradient(100deg, transparent 40%, rgba(255,250,235,0.95) 50%, transparent 60%)",
  backgroundSize: "300% 100%",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "100% 0",
  WebkitMaskImage: "url(/logo/vareno-mark-transparent.png)",
  maskImage: "url(/logo/vareno-mark-transparent.png)",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
} as const;

/** Pinned, scroll-scrubbed compass built from the VARENO mark — centred on black. */
export function HomeCompass() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top top", end: "+=280%", pin: true, scrub: 0.8 },
      });

      tl
        // Heading
        .from(".cp-head > *", { y: 30, autoAlpha: 0, stagger: 0.15, duration: 0.6 }, 0)
        // Dial draws and turns
        .fromTo(".cp-dial", { rotate: -180, scale: 0.7, autoAlpha: 0 }, { rotate: 0, scale: 1, autoAlpha: 1, duration: 2.4, ease: "power2.out" }, 0)
        .fromTo(".cp-ring", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2 }, 0)
        .fromTo(".cp-ring-inner", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2 }, 0.3)
        .fromTo(".cp-tick", { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.01, duration: 0.2 }, 0.2)
        // Glow blooms, mark spins in
        .fromTo(".cp-glow", { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 2.6, ease: "power2.out" }, 0.4)
        .fromTo(".cp-mark", { rotate: -540, scale: 0.15, autoAlpha: 0 }, { rotate: 0, scale: 1, autoAlpha: 1, duration: 3, ease: "power3.out" }, 0.4)
        // Needle sweeps the four directions
        .fromTo(".cp-needle", { rotate: 0 }, { rotate: 360, duration: 3.8 }, 2.6);

      // Each value lights as the needle reaches it (N → E → S → W)
      gsap.utils.toArray<HTMLElement>(".cp-point").forEach((pt, i) => {
        const at = 2.6 + i * 0.95;
        tl.fromTo(pt, { autoAlpha: 0.12, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 }, at);
      });

      tl
        // Highlight: light sweep + glow pulse
        .fromTo(".cp-shine", { backgroundPosition: "100% 0" }, { backgroundPosition: "0% 0", duration: 1.4, ease: "power2.inOut" }, 6.5)
        .to(".cp-glow", { scale: 1.25, autoAlpha: 0.9, duration: 0.7, yoyo: true, repeat: 1 }, 6.5)
        .to(".cp-mark", { scale: 1.05, duration: 0.7, yoyo: true, repeat: 1 }, 6.5)
        // Hold the finished compass before the page continues scrolling
        .to({}, { duration: 2.5 });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-black text-white">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col items-center justify-center px-6 pb-24 pt-[104px] sm:px-8 lg:px-14">
        {/* Heading — centred */}
        <div className="cp-head text-center">
          <Label light className="justify-center">
            Our Direction
          </Label>
          <h2 className="t-h2 mt-5">Every direction. One vision.</h2>
        </div>

        {/* Compass — centred, labels outside the ring */}
        <div className="relative mt-28 size-[min(72vw,20rem)] lg:mt-32 lg:size-[min(38vh,23rem)]">
          {/* Highlight glow */}
          <div
            aria-hidden
            className="cp-glow absolute inset-[-10%] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(214,170,98,0.38) 0%, rgba(192,144,74,0.12) 38%, transparent 68%)" }}
          />

          <svg aria-hidden viewBox="0 0 200 200" className="cp-dial absolute inset-0 size-full">
            <circle className="cp-ring" cx="100" cy="100" r="98" fill="none" stroke="var(--color-gold)" strokeWidth="0.5" pathLength={1} strokeDasharray="1" />
            <circle
              className="cp-ring-inner"
              cx="100"
              cy="100"
              r="84"
              fill="none"
              stroke="var(--color-gold)"
              strokeOpacity="0.35"
              strokeWidth="0.4"
              pathLength={1}
              strokeDasharray="1"
            />
            {Array.from({ length: 72 }).map((_, i) => (
              <line
                key={i}
                className="cp-tick"
                x1="100"
                y1="2"
                x2="100"
                y2={i % 18 === 0 ? 12 : i % 6 === 0 ? 8 : 5}
                stroke="var(--color-gold)"
                strokeOpacity={i % 6 === 0 ? 0.9 : 0.4}
                strokeWidth={i % 18 === 0 ? 0.9 : 0.4}
                transform={`rotate(${i * 5} 100 100)`}
              />
            ))}
          </svg>

          <div aria-hidden className="cp-needle absolute inset-0">
            <span className="absolute left-1/2 top-[1%] h-[49%] w-px -translate-x-1/2 bg-linear-to-t from-transparent to-gold-light" />
          </div>

          {/* Mark */}
          <div className="cp-mark absolute inset-[14%] overflow-hidden">
            <Image
              src="/logo/vareno-mark-transparent.png"
              alt="VARENO DEVELOPERS compass mark"
              width={425}
              height={425}
              className="size-full [filter:drop-shadow(0_0_22px_rgba(233,200,140,0.45))]"
            />
            <div aria-hidden className="cp-shine absolute inset-0" style={shineMask} />
          </div>

          {/* Values outside the dial (desktop) */}
          {points.map((p) => (
            <div key={p.dir} className={`absolute hidden lg:block ${p.pos}`}>
              <div className="cp-point">
                <p className="t-label text-gold">{p.dir}</p>
                <p className="mt-2 font-serif text-xl text-white">{p.value}</p>
                <p className="mt-1 text-xs leading-snug text-white/45">{p.note}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Values (mobile / tablet) */}
        <ul className="mt-16 grid w-full max-w-md grid-cols-2 gap-x-6 gap-y-8 lg:hidden">
          {points.map((p) => (
            <li key={p.dir} className="border-t border-white/15 pt-4">
              <p className="t-label text-gold">{p.dir}</p>
              <p className="mt-2 font-serif text-lg text-white">{p.value}</p>
              <p className="mt-1 text-xs leading-snug text-white/45">{p.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
