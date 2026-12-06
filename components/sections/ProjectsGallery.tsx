"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { projectCategories, projects } from "@/data/projects";
import type { Project } from "@/types";
import { Button, ConceptTag } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1] as const;
type Filter = (typeof projectCategories)[number];


export function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <>
      {/* Filters */}
      <div role="toolbar" aria-label="Filter projects by category" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:px-0">
        {projectCategories.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          const on = c === filter;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-300 ${
                on ? "border-charcoal bg-charcoal text-white" : "border-line text-ink hover:border-gold hover:text-gold-deep"
              }`}
            >
              {c}
              <sup className={`ml-1 ${on ? "text-gold-light" : "text-gold-deep"}`}>{count}</sup>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      {/* Grid */}
      <LayoutGroup>
        <motion.ul layout className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => {
              return (
                <motion.li
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.6, ease }}
                  
                >
                  <button type="button" onClick={() => setOpen(p)} className="group block w-full text-left" aria-haspopup="dialog">
                    <div className="relative aspect-[4/3] overflow-hidden bg-line">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        fill
                        loading="lazy"
                        sizes="(min-width:768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.04]"
                      />
                      <div className="absolute left-4 top-4">
                        <ConceptTag />
                      </div>
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-white px-4 py-2.5 text-xs font-semibold tracking-wide opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                        View Details <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 text-gold" />
                      </span>
                    </div>
                    <div className="mt-6 flex items-start justify-between gap-6 border-t border-line pt-5">
                      <div>
                        <p className="t-label text-gold-deep">{p.category}</p>
                        <h3 className="t-h3 mt-2 transition-colors group-hover:text-gold-deep">{p.title}</h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{p.summary}</p>
                      </div>
                      <span className="shrink-0 pt-1 text-xs text-muted">Status: {p.status}</span>
                    </div>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/70 backdrop-blur-sm md:items-center md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.5, ease }}
        className="relative grid max-h-[92svh] w-full max-w-6xl overflow-y-auto bg-white md:grid-cols-2"
      >
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[560px]">
          <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute left-4 top-4">
            <ConceptTag />
          </div>
        </div>
        <div className="p-8 md:p-12">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 grid size-11 place-items-center bg-white text-ink transition-colors hover:text-gold-deep"
          >
            <X strokeWidth={1.25} className="size-6" />
          </button>
          <p className="t-label text-gold-deep">{project.category}</p>
          <h2 id="project-title" className="t-h2 mt-4">
            {project.title}
          </h2>
          <dl className="mt-8 grid grid-cols-2 border-y border-line text-sm">
            <div className="border-r border-line py-4 pr-4">
              <dt className="text-xs text-muted">Status</dt>
              <dd className="mt-1 font-medium">{project.status}</dd>
            </div>
            <div className="py-4 pl-4">
              <dt className="text-xs text-muted">Type</dt>
              <dd className="mt-1 font-medium">Concept visualization</dd>
            </div>
          </dl>
          <p className="mt-8 leading-relaxed text-muted">{project.details}</p>
          <p className="t-label mt-10 text-gold-deep">Key features</p>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-3 border-b border-line py-3 text-sm">
                <span aria-hidden className="h-px w-3 bg-gold" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/start-a-project/">Discuss a Similar Project</Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
