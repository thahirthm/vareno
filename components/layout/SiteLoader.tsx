"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { company } from "@/data/company";

gsap.registerPlugin(useGSAP);

export const LOADER_DONE_EVENT = "vareno:loader-done";
const SESSION_KEY = "vareno-loaded";

/**
 * First-visit brand loader. Rendered in the server HTML so it covers the page
 * before hydration; an inline script in <head> hides it on repeat visits
 * (sessionStorage) and when JavaScript is unavailable.
 */
export function SiteLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const root = document.documentElement;
      if (!root.classList.contains("loader-active")) {
        setGone(true);
        return;
      }

      const finish = () => {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {}
        root.classList.remove("loader-active");
        window.dispatchEvent(new Event(LOADER_DONE_EVENT));
        setGone(true);
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(ref.current, { autoAlpha: 0, duration: 0.4, delay: 0.6, onComplete: finish });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl
        // Compass ring draws itself
        .fromTo(".ld-ring", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, 0)
        .fromTo(".ld-ring-wrap", { rotate: -120 }, { rotate: 0, duration: 1.5, ease: "expo.out" }, 0)
        // Mark spins into place like a settling compass needle
        .fromTo(
          ".ld-mark",
          { autoAlpha: 0, scale: 0.6, rotate: -45, filter: "blur(8px)" },
          { autoAlpha: 1, scale: 1, rotate: 0, filter: "blur(0px)", duration: 1.4, ease: "expo.out" },
          0.35,
        )
        // Gold light sweep across the mark
        .fromTo(".ld-shine", { backgroundPosition: "100% 0" }, { backgroundPosition: "0% 0", duration: 1.1, ease: "power2.inOut" }, 1.1)
        // Ring fades as the mark takes over
        .to(".ld-ring-wrap", { autoAlpha: 0, scale: 1.25, duration: 0.9, ease: "power2.out" }, 1.4)
        // Wordmark
        .from(".ld-letter", { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "power4.out" }, 1.2)
        .from(".ld-sub", { autoAlpha: 0, letterSpacing: "0.2em", duration: 1 }, 1.6)
        .from(".ld-tag", { autoAlpha: 0, y: 8, duration: 0.8 }, 1.8)
        .fromTo(".ld-progress", { scaleX: 0 }, { scaleX: 1, duration: 2.3, ease: "power1.inOut" }, 0.2)
        // Exit: content lifts, curtain wipes upward
        .to(".ld-content", { y: -40, autoAlpha: 0, duration: 0.7, ease: "power3.in" }, 2.8)
        .to(ref.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "expo.inOut" }, 3.1)
        .add(finish, 3.55);
    },
    { scope: ref },
  );

  if (gone) return null;

  return (
    <div
      id="site-loader"
      ref={ref}
      role="status"
      aria-label="Loading VARENO DEVELOPERS"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-white"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="ld-content flex flex-col items-center">
        {/* Mark + compass ring */}
        <div className="relative size-36 md:size-44">
          <svg aria-hidden viewBox="0 0 100 100" className="ld-ring-wrap absolute -inset-5 size-[calc(100%+2.5rem)]">
            <circle
              className="ld-ring"
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="0.4"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
            />
            {[0, 90, 180, 270].map((d) => (
              <line
                key={d}
                x1="50"
                y1="0.5"
                x2="50"
                y2="4.5"
                stroke="var(--color-gold)"
                strokeWidth="0.4"
                transform={`rotate(${d} 50 50)`}
              />
            ))}
          </svg>
          <div className="ld-mark invisible relative size-full overflow-hidden">
            <Image src="/logo/vareno-mark-transparent.png" alt="" width={425} height={425} priority className="size-full" />
            {/* Light sweep, masked to the mark's shape */}
            <div
              aria-hidden
              className="ld-shine absolute inset-0"
              style={{
                backgroundImage: "linear-gradient(100deg, transparent 40%, rgba(255,250,235,0.95) 50%, transparent 60%)",
                backgroundSize: "300% 100%",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "100% 0",
                WebkitMaskImage: "url(/logo/vareno-mark-transparent.png)",
                maskImage: "url(/logo/vareno-mark-transparent.png)",
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
            />
          </div>
        </div>

        {/* Wordmark */}
        <p className="mt-10 flex overflow-hidden font-serif text-4xl font-normal tracking-[0.06em] text-brown md:text-5xl" aria-hidden>
          {"VARENO".split("").map((l, i) => (
            <span key={i} className="ld-letter inline-block">
              {l}
            </span>
          ))}
        </p>
        <p className="ld-sub mt-3 text-[0.7rem] tracking-[0.62em] text-brown/80" aria-hidden>
          DEVELOPERS
        </p>
        <p className="ld-tag t-label mt-8 text-gold-deep">{company.tagline}</p>

        <div aria-hidden className="mt-8 h-px w-40 overflow-hidden bg-line">
          <span className="ld-progress block h-full w-full origin-left scale-x-0 bg-gold" />
        </div>
      </div>
    </div>
  );
}
