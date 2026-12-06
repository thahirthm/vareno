"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/data/approach";
import { Container, Label, Photo } from "@/components/ui";
import { MaskReveal, Reveal } from "@/components/animations/Reveal";

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ref.current?.querySelectorAll("[data-index]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32">
      <Container>
        <div ref={ref} className="grid gap-12 lg:grid-cols-12">
          {/* Sticky rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <Label index="05">Our Development Process</Label>
              <div className="mt-10 hidden items-end gap-4 lg:flex" aria-hidden>
                <span className="t-num text-[8rem] text-gold">{processSteps[active].number}</span>
                <span className="mb-4 font-serif text-2xl text-muted">/ 05</span>
              </div>
              <ol className="mt-10 hidden lg:block">
                {processSteps.map((s, i) => (
                  <li key={s.number} className="relative flex items-center gap-5 py-3 pl-8">
                    <span
                      aria-hidden
                      className={`absolute left-0 top-1/2 size-[9px] -translate-y-1/2 rounded-full border transition-colors duration-500 ${
                        i <= active ? "border-gold bg-gold" : "border-line bg-white"
                      }`}
                    />
                    <a
                      href={`#step-${s.number}`}
                      className={`font-serif text-2xl transition-colors duration-500 ${i === active ? "text-ink" : "text-muted/60 hover:text-ink"}`}
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
              <div aria-hidden className="relative mt-8 hidden h-px w-full bg-line lg:block">
                <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-gold" />
              </div>
            </div>
          </aside>

          {/* Steps */}
          <div className="relative lg:col-span-7 lg:col-start-6">
            <span aria-hidden className="absolute left-[11px] top-2 bottom-2 w-px bg-line lg:hidden" />
            <motion.span
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gold lg:hidden"
            />
          <ol className="relative">
            {processSteps.map((s, i) => (
              <li
                key={s.number}
                id={`step-${s.number}`}
                data-index={i}
                className="relative pb-24 pl-12 last:pb-0 lg:pl-0 lg:pb-36"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-gold bg-white text-[0.6rem] font-semibold text-gold-deep lg:hidden"
                >
                  {i + 1}
                </span>
                <MaskReveal className="aspect-[16/10] w-full">
                  <Photo image={s.image} className="h-full w-full" sizes="(min-width:1024px) 55vw, 100vw" />
                </MaskReveal>
                <div className="mt-10 grid gap-8 md:grid-cols-7">
                  <Reveal className="md:col-span-4">
                    <p className="t-label text-gold-deep">Stage {s.number}</p>
                    <h2 className="t-h1 mt-4">{s.title}</h2>
                    <p className="t-lead mt-6">{s.description}</p>
                  </Reveal>
                  <Reveal delay={0.15} className="md:col-span-3 md:pt-10">
                    <ul className="border-t border-line">
                      {s.focus.map((f) => (
                        <li key={f} className="flex items-center justify-between border-b border-line py-3 text-sm">
                          {f}
                          <span aria-hidden className="text-xs text-gold">+</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
