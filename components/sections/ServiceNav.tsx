"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";

/** Sticky in-page service navigation that tracks the section in view. */
export function ServiceNav() {
  const [active, setActive] = useState(services[0].id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    services.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Keep the active pill visible on small screens
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (list && el) {
      list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav aria-label="Services" className="sticky top-[72px] z-30 border-y border-line bg-white/90 backdrop-blur-md">
      <ul ref={listRef} className="no-scrollbar mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-6 sm:px-8 lg:px-14">
        {services.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id} data-id={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={`relative flex items-center gap-2 px-3 py-4 text-xs font-medium tracking-wide transition-colors ${
                  on ? "text-gold-deep" : "text-muted hover:text-ink"
                }`}
              >
                <span className="font-serif text-sm">{s.number}</span>
                <span className="whitespace-nowrap">{s.title}</span>
                <span
                  aria-hidden
                  className={`absolute inset-x-3 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
