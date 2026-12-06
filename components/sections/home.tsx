"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { images } from "@/data/images";
import { company } from "@/data/company";
import { processSteps } from "@/data/approach";
import { projects } from "@/data/projects";
import { serviceHref, services } from "@/data/services";
import { Button, ConceptTag, Container, Label, TextLink } from "@/components/ui";
import { LOADER_DONE_EVENT } from "@/components/layout/SiteLoader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EASE = "power4.out";
const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── shared GSAP helpers ───────────────────────────────────────────── */

/** Masked headline lines. Animate `.gs-line` children with yPercent. */
function Lines({ lines, className = "", as: Tag = "h2" }: { lines: string[]; className?: string; as?: "h1" | "h2" }) {
  return (
    <Tag className={className}>
      {lines.map((l) => (
        <span key={l} className="block overflow-hidden pb-[0.1em]">
          <span className="gs-line block">{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Generic in-scope reveals: [data-rv] fade up, .gs-line headline lines, [data-img] image wipes. */
function useSectionReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.utils.toArray<HTMLElement>(".gs-heading").forEach((h) => {
        gsap.from(h.querySelectorAll(".gs-line"), {
          yPercent: 110,
          duration: 1.2,
          ease: EASE,
          stagger: 0.12,
          scrollTrigger: { trigger: h, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-rv]").forEach((el) => {
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          delay: Number(el.dataset.rv) || 0,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-img]").forEach((wrap) => {
        const img = wrap.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 85%" } });
        tl.fromTo(wrap, { clipPath: "inset(18% 12% 18% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.out" });
        if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);
      });
    },
    { scope },
  );
}

/* ═════════ 01 · Hero ═════════ */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const heroEls = gsap.utils.toArray<HTMLElement>("[data-gs-hero]");
      gsap.set(heroEls, { visibility: "visible" });
      if (reduced()) return;

      const tl = gsap.timeline({ defaults: { ease: EASE }, paused: true });
      tl.fromTo(".hero-img", { scale: 1.25 }, { scale: 1, duration: 2.6, ease: "expo.out" })
        .from(".hero-label", { y: 20, autoAlpha: 0, duration: 1 }, 0.5)
        .from(".hero-title .gs-line", { yPercent: 110, duration: 1.4, stagger: 0.14 }, 0.6)
        .from(".hero-copy", { y: 30, autoAlpha: 0, duration: 1.1 }, 1.1)
        .from(".hero-cta > *", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.25)
        .from(".hero-meta > *", { autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.5);

      // Start the intro once the first-visit brand loader has lifted.
      const play = () => tl.play();
      if (document.documentElement.classList.contains("loader-active")) {
        window.addEventListener(LOADER_DONE_EVENT, play, { once: true });
      } else {
        play();
      }

      // Scroll: image drifts and zooms, content lifts away.
      gsap.to(".hero-media", {
        yPercent: 18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content", {
        y: -120,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "20% top", end: "80% top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-charcoal text-white">
      <div className="hero-media absolute inset-0 will-change-transform">
        <div className="hero-img absolute inset-0">
          <Image src={images.heroBoulevard.src} alt={images.heroBoulevard.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/35" />

      <div className="hero-content relative flex h-full flex-col justify-end">
        <Container className="pb-14 md:pb-20">
          <div data-gs-hero className="hero-label">
            <Label light>Infrastructure. Innovation. Progress.</Label>
          </div>
          <div data-gs-hero>
            <Lines as="h1" className="hero-title t-display mt-8 max-w-5xl" lines={company.taglineLines} />
          </div>
          <div className="mt-10 grid gap-8 border-t border-white/20 pt-8 md:grid-cols-12 md:items-center">
            <p data-gs-hero className="hero-copy max-w-md text-base leading-relaxed text-white/80 md:col-span-6">
              We develop innovative infrastructure and intelligent urban solutions that transform public spaces,
              strengthen communities and create a more sustainable future.
            </p>
            <div data-gs-hero className="hero-cta flex flex-wrap gap-3 md:col-span-6 md:justify-end">
              <Button href="/services/">Explore Our Solutions</Button>
              <Button href="/start-a-project/" variant="light">
                Start a Project
              </Button>
            </div>
          </div>
          <div data-gs-hero className="hero-meta mt-10 hidden items-center justify-between text-[0.7rem] tracking-[0.2em] text-white/50 md:flex">
            <span>SMART INFRASTRUCTURE</span>
            <span>URBAN DEVELOPMENT</span>
            <span>SUSTAINABLE ENERGY</span>
            <a href="#who-we-are" className="flex items-center gap-3 text-white/70 hover:text-gold-light">
              SCROLL <span className="block h-px w-10 bg-gold-light" />
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}

/* ═════════ 02 · Who we are — uniform split ═════════ */
export function HomeIntro() {
  const ref = useRef<HTMLElement>(null);
  useSectionReveals(ref);
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo(
        ".intro-parallax img",
        { yPercent: -8 },
        { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".intro-parallax", start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.from(".focus-row", {
        x: -30,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".focus-list", start: "top 85%" },
      });
    },
    { scope: ref },
  );

  const focus = ["Smart public infrastructure", "Digital advertising", "Sustainable energy", "Urban development", "Intelligent public facilities"];

  return (
    <section ref={ref} id="who-we-are" className="py-24 md:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-6">
          <div data-img className="intro-parallax relative aspect-[4/5] overflow-hidden">
            <Image src={images.stoneFacade.src} alt={images.stoneFacade.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="scale-[1.18] object-cover" />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <div data-rv>
            <Label index="01">Who We Are</Label>
          </div>
          <Lines className="gs-heading t-h2 mt-7" lines={["Transforming Infrastructure.", "Elevating Everyday Life."]} />
          <p data-rv="0.1" className="mt-8 text-lg leading-relaxed text-ink">
            {company.intro[0]}
          </p>
          <p data-rv="0.15" className="t-lead mt-5">
            {company.intro[1]}
          </p>
          <ul className="focus-list mt-10 border-t border-line">
            {focus.map((f, i) => (
              <li key={f} className="focus-row flex items-center justify-between border-b border-line py-3.5 text-sm">
                <span>{f}</span>
                <span className="t-label text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
          <div data-rv="0.2" className="mt-10">
            <TextLink href="/about-us/">Discover Our Company</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ═════════ 03 · Services — pinned horizontal track (desktop), uniform cards ═════════ */
export function HomeServices() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useSectionReveals(ref);

  useGSAP(
    () => {
      if (reduced()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current!;
        const distance = () => track.scrollWidth - window.innerWidth + 56;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".svc-pin",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(".svc-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".svc-pin", start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
        // Each card's image drifts against the horizontal movement.
        gsap.utils.toArray<HTMLElement>(".svc-card img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -7, scale: 1.2 },
            {
              xPercent: 7,
              scale: 1.2,
              ease: "none",
              scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.from(".svc-card", {
          y: 60,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: trackRef.current, start: "top 85%" },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-cream">
      <div className="svc-pin flex flex-col justify-center overflow-hidden py-24 md:py-32 lg:h-screen lg:py-0 lg:pt-[72px]">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div data-rv>
                <Label index="02">Our Solutions & Services</Label>
              </div>
              <Lines className="gs-heading t-h2 mt-7" lines={["Intelligent Solutions", "for a Changing World."]} />
            </div>
            <p data-rv="0.1" className="t-lead lg:col-span-4 lg:col-start-9">
              From modern public infrastructure to sustainable urban environments, our solutions are designed to improve
              the way communities live, move and connect.
            </p>
          </div>
        </Container>

        <div
          ref={trackRef}
          className="mt-14 grid gap-x-6 gap-y-12 px-6 sm:grid-cols-2 sm:px-8 lg:mt-16 lg:flex lg:w-max lg:gap-8 lg:px-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]"
        >
          {services.map((s) => (
            <Link key={s.id} href={serviceHref(s.id)} className="svc-card group block lg:w-[25vw] lg:max-w-[400px]">
              <div className="relative aspect-[4/3] overflow-hidden bg-line lg:aspect-[4/5] lg:max-h-[46vh] lg:w-full">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="object-cover"
                />
                <span className="t-label absolute left-4 top-4 bg-white px-3 py-2 text-gold-deep">{s.number}</span>
              </div>
              <div className="relative mt-5 border-t border-line pt-5">
                <span aria-hidden className="absolute left-0 top-[-1px] h-px w-0 bg-gold transition-[width] duration-700 group-hover:w-full" />
                <div className="flex items-start justify-between gap-4">
                  <h3 className="t-h3 transition-colors group-hover:text-gold-deep">{s.title}</h3>
                  <ArrowUpRight aria-hidden strokeWidth={1.25} className="mt-1 size-5 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{s.short}</p>
              </div>
            </Link>
          ))}
          {/* Closing card — same footprint */}
          <Link
            href="/services/"
            className="svc-card group flex aspect-[4/3] flex-col justify-between bg-charcoal p-8 text-white sm:col-span-2 lg:aspect-auto lg:w-[25vw] lg:max-w-[400px]"
          >
            <span className="t-label text-gold">All services</span>
            <span>
              <span className="t-h2 block">Seven disciplines. One vision.</span>
              <span className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-gold-light">
                Explore Services <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        </div>

        <Container className="mt-12 hidden lg:block">
          <div className="relative h-px w-full bg-line">
            <span className="svc-progress absolute inset-0 origin-left scale-x-0 bg-gold" />
          </div>
        </Container>
      </div>
    </section>
  );
}

/* ═════════ 04 · Vision & Mission — expanding image panels ═════════ */
export function HomeVision() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  useSectionReveals(ref);

  const panels = [
    {
      num: "01",
      label: "Our Vision",
      title: company.vision.title,
      excerpt: company.vision.excerpt,
      more: company.vision.body[1],
      image: images.skylineDusk,
    },
    {
      num: "02",
      label: "Our Mission",
      title: company.mission.title,
      excerpt: company.mission.excerpt,
      more: company.mission.body[1],
      image: images.urbanPlaza,
    },
  ];

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.utils.toArray<HTMLElement>(".vm-panel").forEach((panel, i) => {
        const img = panel.querySelector(".vm-img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".vm-panels", start: "top 80%" } });
        tl.fromTo(
          panel,
          { clipPath: "inset(50% 50% 50% 50%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay: i * 0.18 },
        ).from(panel.querySelectorAll(".vm-rise"), { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "power3.out" }, "-=0.6");
        if (img)
          gsap.fromTo(
            img,
            { scale: 1.3, yPercent: -6 },
            {
              scale: 1.1,
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="py-24 md:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-rv>
              <Label index="03">Vision & Mission</Label>
            </div>
            <Lines className="gs-heading t-h2 mt-7" lines={["Driven by Purpose.", "Designed for the Future."]} />
          </div>
          <div data-rv="0.1" className="lg:col-span-4 lg:col-start-9">
            <p className="t-lead">The two commitments that guide every infrastructure concept we develop.</p>
            <TextLink href="/vision-mission/" className="mt-6">
              Explore Our Vision & Mission
            </TextLink>
          </div>
        </div>

        <div className="vm-panels mt-16 flex flex-col gap-5 md:mt-20 lg:h-[78vh] lg:max-h-[760px] lg:min-h-[560px] lg:flex-row">
          {panels.map((p, i) => {
            const isOpen = open === i;
            return (
              <article
                key={p.label}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                tabIndex={0}
                className={`vm-panel group relative h-[72vh] min-h-[480px] overflow-hidden bg-charcoal text-white outline-none transition-[flex-grow] duration-700 ease-[var(--ease-lux)] lg:h-auto lg:min-h-0 ${
                  isOpen ? "lg:flex-[1.55]" : "lg:flex-1"
                }`}
              >
                <div className="vm-img absolute inset-0">
                  <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
                </div>
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/20" />

                <div className="relative flex h-full flex-col justify-between p-7 md:p-10">
                  <div className="vm-rise flex items-center justify-between">
                    <span className="t-label text-gold-light">{p.label}</span>
                    <span className="t-num text-6xl text-white/80 md:text-7xl">{p.num}</span>
                  </div>

                  <div className="max-w-xl">
                    <h3 className="vm-rise t-h2 text-white">{p.title}</h3>
                    <span aria-hidden className="vm-rise mt-6 block h-px w-16 bg-gold" />
                    <p className="vm-rise mt-6 max-w-md text-[0.95rem] leading-relaxed text-white/75">{p.excerpt}</p>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-lux)] max-lg:grid-rows-[1fr] max-lg:opacity-100 ${
                        isOpen ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden">
                        <span className="mt-4 block max-w-md text-sm leading-relaxed text-white/55">{p.more}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ═════════ 05 · Ideas That Shape Tomorrow — sticky showcase ═════════ */
const featuredIds = ["next-gen-smart-shelter", "integrated-ad-panel", "solar-public-facility", "solar-recycling-station", "green-boulevard"];

export function HomeConcepts() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const featured = featuredIds.map((id) => projects.find((p) => p.id === id)!);
  useSectionReveals(ref);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".concept-panel").forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
        if (reduced()) return;
        const img = panel.querySelector("img");
        gsap.fromTo(panel, { clipPath: "inset(10% 8% 10% 8%)" }, {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: panel, start: "top bottom", end: "top 35%", scrub: true },
        });
        if (img)
          gsap.fromTo(img, { scale: 1.25 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
          });
      });
    },
    { scope: ref },
  );

  const current = featured[active];

  return (
    <section ref={ref} className="bg-charcoal py-24 text-white md:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-0">
        {/* Sticky narrative */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-[72px]">
            <div data-rv>
              <Label light index="04">
                Featured Projects & Concepts
              </Label>
            </div>
            <Lines className="gs-heading t-h2 mt-7" lines={["Ideas That Shape", "Tomorrow."]} />

            <ol className="mt-10 hidden border-t border-white/10 lg:block">
              {featured.map((p, i) => (
                <li key={p.id} className="border-b border-white/10">
                  <div className="flex items-center gap-5 py-4">
                    <span className={`t-label transition-colors duration-500 ${i === active ? "text-gold" : "text-white/30"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`font-serif text-lg transition-all duration-500 ${i === active ? "translate-x-2 text-white" : "text-white/40"}`}>
                      {p.title}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 hidden min-h-24 lg:block" aria-live="polite">
              <p key={current.id} className="animate-[fadeUp_0.6s_ease_both] max-w-sm text-sm leading-relaxed text-white/60">
                <span className="t-label mb-2 block text-gold">{current.category}</span>
                {current.details}
              </p>
            </div>

            <div data-rv="0.1" className="mt-8">
              <TextLink href="/projects/" light>
                View All Concepts
              </TextLink>
            </div>
          </div>
        </div>

        {/* Scrolling visuals */}
        <div className="space-y-10 lg:col-span-6 lg:col-start-7 lg:space-y-[18vh] lg:py-[20vh]">
          {featured.map((p, i) => (
            <figure key={p.id}>
              <div className="concept-panel relative aspect-[4/5] overflow-hidden">
                <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                <div className="absolute left-5 top-5">
                  <ConceptTag light />
                </div>
                <span className="t-num absolute bottom-5 right-6 text-6xl text-white/85">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <figcaption className="mt-5 lg:hidden">
                <p className="t-label text-gold">{p.category}</p>
                <p className="t-h3 mt-2">{p.title}</p>
                <p className="mt-2 text-sm text-white/55">{p.summary}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ═════════ 06 · Approach — scrubbed progress timeline ═════════ */
export function HomeApproach() {
  const ref = useRef<HTMLElement>(null);
  useSectionReveals(ref);

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>(".step");
      if (reduced()) {
        steps.forEach((s) => s.classList.add("is-on"));
        return;
      }
      const st = { trigger: ".steps", start: "top 75%", end: "bottom 45%", scrub: 0.6 };
      gsap.fromTo(".steps-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: st });
      gsap.fromTo(".steps-progress-v", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: st });
      gsap.from(steps, {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".steps", start: "top 85%" },
      });
      // Light each stage as the progress line reaches it (works in both scroll directions).
      ScrollTrigger.create({
        trigger: ".steps",
        start: "top 75%",
        end: "bottom 45%",
        onUpdate: (self) => {
          const n = Math.ceil(self.progress * steps.length);
          steps.forEach((s, i) => s.classList.toggle("is-on", i < n));
        },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-cream py-24 md:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-rv>
              <Label index="05">Our Approach</Label>
            </div>
            <Lines className="gs-heading t-h2 mt-7" lines={["From Vision to", "Real-World Impact."]} />
          </div>
          <p data-rv="0.1" className="t-lead lg:col-span-4 lg:col-start-9">
            A clear, five-stage development process that moves every idea from understanding to delivery.
          </p>
        </div>

        <div className="steps relative mt-16 md:mt-20">
          <div aria-hidden className="absolute inset-x-0 top-[7px] hidden h-px bg-line md:block" />
          <div aria-hidden className="steps-progress absolute inset-x-0 top-[7px] hidden h-px origin-left bg-gold md:block" />
          <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:hidden" />
          <div aria-hidden className="steps-progress-v absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gold md:hidden" />
          <ol className="grid gap-12 md:grid-cols-5 md:gap-8">
            {processSteps.map((s) => (
              <li key={s.number} className="step group relative pl-10 md:pl-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-0 block size-[15px] rounded-full border border-line bg-cream transition-colors duration-500 group-[.is-on]:border-gold group-[.is-on]:bg-gold"
                />
                <p className="t-num text-5xl text-ink/15 transition-colors duration-500 group-[.is-on]:text-gold md:mt-10">{s.number}</p>
                <h3 className="t-h3 mt-4">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div data-rv className="mt-14">
          <TextLink href="/our-approach/">See Our Full Process</TextLink>
        </div>
      </Container>
    </section>
  );
}

/* ═════════ 07 · Sustainability — zooming image band ═════════ */
export function HomeSustainability() {
  const ref = useRef<HTMLElement>(null);
  useSectionReveals(ref);

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo(
        ".sus-frame",
        { clipPath: "inset(12% 10% 12% 10% round 2px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: ".sus-frame", start: "top 90%", end: "top 20%", scrub: true },
        },
      );
      gsap.fromTo(
        ".sus-frame img",
        { scale: 1.3 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: ".sus-frame", start: "top bottom", end: "bottom top", scrub: true } },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="py-24 md:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-rv>
              <Label index="06">Sustainability & Innovation</Label>
            </div>
            <Lines className="gs-heading t-h2 mt-7" lines={["Progress with Purpose."]} />
          </div>
          <p data-rv="0.1" className="t-lead lg:col-span-4 lg:col-start-9">
            {company.sustainability}
          </p>
        </div>
      </Container>
      <div className="sus-frame relative mt-16 aspect-[4/3] overflow-hidden sm:aspect-[16/9] md:mt-20 lg:aspect-[21/9]">
        <Image src={images.solarPavilion.src} alt={images.solarPavilion.alt} fill sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}
