"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { contact } from "@/data/contact";

gsap.registerPlugin(useGSAP);

/** WhatsApp glyph (brand mark), drawn inline — lucide no longer ships brand icons. */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** Sticky WhatsApp chat button, bottom-right on every page. */
export function WhatsAppButton() {
  const ref = useRef<HTMLDivElement>(null);
  const { number, message } = contact.whatsapp;
  const href = number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "/contact-us/";

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(ref.current, { autoAlpha: 1 });
        return;
      }
      const start = () =>
        gsap
          .timeline()
          .fromTo(ref.current, { autoAlpha: 0, scale: 0.4, y: 20 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(2)" })
          // Three gentle pulses to draw attention, then rest.
          .fromTo(".wa-ping", { scale: 1, autoAlpha: 0.5 }, { scale: 1.8, autoAlpha: 0, duration: 1.4, ease: "power2.out", repeat: 2, repeatDelay: 0.6 }, 0.6);

      if (document.documentElement.classList.contains("loader-active")) {
        window.addEventListener("vareno:loader-done", start, { once: true });
      } else {
        start();
      }
    },
    { scope: ref },
  );

  const className =
    "group relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-300 hover:scale-105 md:size-16";

  const inner = (
    <>
      <span aria-hidden className="wa-ping absolute inset-0 rounded-full bg-[#25D366] opacity-0" />
      <WhatsAppIcon className="relative size-7 md:size-8" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-charcoal px-4 py-2 text-xs font-medium tracking-wide text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block md:translate-x-2">
        Chat with us
      </span>
    </>
  );

  return (
    <div ref={ref} className="invisible fixed bottom-5 right-5 z-40 md:bottom-8 md:right-8">
      {number ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with VARENO DEVELOPERS on WhatsApp" className={className}>
          {inner}
        </a>
      ) : (
        <Link href={href} aria-label="Contact VARENO DEVELOPERS" title="WhatsApp number to be added" className={className}>
          {inner}
        </Link>
      )}
    </div>
  );
}
