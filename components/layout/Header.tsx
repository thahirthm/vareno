"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { allPages, ctaLink, mainNav } from "@/data/navigation";
import { Logo } from "./Logo";
import { company } from "@/data/company";

/** Routes whose hero is a full-bleed dark image — header starts transparent there. */
const OVERLAY_ROUTES = ["/", "/concept-innovation"];
const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = norm(usePathname() ?? "/");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change (adjust state during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDropOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDropOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!dropOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDropOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [dropOpen]);

  const overlay = OVERLAY_ROUTES.includes(pathname);
  const solid = !overlay || scrolled;
  const isActive = (href: string) => norm(href) === pathname;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,height] duration-500 ${
          solid
            ? "border-b border-line bg-white/90 backdrop-blur-md"
            : "border-b border-white/10 bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between px-6 transition-[height] duration-500 sm:px-8 lg:px-14 ${
            scrolled ? "h-[72px]" : "h-[88px]"
          }`}
        >
          <Logo variant={solid ? "dark" : "light"} className="h-11 md:h-12" />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {mainNav.map((item) =>
                item.children ? (
                  <li
                    key={item.label}
                    ref={dropRef}
                    className="relative"
                    onMouseEnter={() => setDropOpen(true)}
                    onMouseLeave={() => setDropOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={dropOpen}
                      aria-haspopup="true"
                      onClick={() => setDropOpen((v) => !v)}
                      className={`navlink flex items-center gap-1.5 py-3 text-[0.8125rem] font-medium tracking-wide transition-colors ${
                        item.children.some((c) => isActive(c.href))
                          ? solid
                            ? "text-gold-deep"
                            : "text-gold-light"
                          : solid
                            ? "text-ink hover:text-gold-deep"
                            : "text-white hover:text-gold-light"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        strokeWidth={1.5}
                        className={`size-3.5 transition-transform duration-300 ${dropOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {dropOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.3, ease }}
                          className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                        >
                          <ul className="border border-line bg-white p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.18)]">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  aria-current={isActive(child.href) ? "page" : undefined}
                                  className="group block px-4 py-3 transition-colors hover:bg-cream"
                                >
                                  <span
                                    className={`block font-serif text-lg ${isActive(child.href) ? "text-gold-deep" : "text-ink"}`}
                                  >
                                    {child.label}
                                  </span>
                                  <span className="block text-xs text-muted">{child.description}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`relative py-3 text-[0.8125rem] font-medium tracking-wide transition-colors ${
                        isActive(item.href)
                          ? solid
                            ? "text-gold-deep"
                            : "text-gold-light"
                          : solid
                            ? "text-ink hover:text-gold-deep"
                            : "text-white hover:text-gold-light"
                      }`}
                    >
                      {item.label}
                      {isActive(item.href) && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute -bottom-0.5 left-0 h-px w-full bg-gold"
                        />
                      )}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={ctaLink.href}
              className={`group hidden min-h-11 items-center gap-2.5 rounded-[2px] px-5 text-[0.8125rem] font-semibold tracking-wide transition-colors duration-500 md:inline-flex ${
                solid
                  ? "bg-gold text-charcoal hover:bg-charcoal hover:text-white"
                  : "border border-white/40 text-white hover:bg-white hover:text-charcoal"
              }`}
            >
              {ctaLink.label}
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`grid size-11 place-items-center lg:hidden ${solid ? "text-ink" : "text-white"}`}
            >
              <Menu strokeWidth={1.25} className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-[60] flex flex-col bg-white lg:hidden"
          >
            <div className="flex h-[88px] items-center justify-between border-b border-line px-6 sm:px-8">
              <Logo className="h-11" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center text-ink"
                autoFocus
              >
                <X strokeWidth={1.25} className="size-6" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-8 sm:px-8">
              <ul>
                {allPages.map((page, i) => (
                  <motion.li
                    key={page.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.04 }}
                    className="border-b border-line"
                  >
                    <Link
                      href={page.href}
                      aria-current={isActive(page.href) ? "page" : undefined}
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span className="w-6 font-serif text-sm text-gold-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-serif text-[1.75rem] leading-none ${isActive(page.href) ? "text-gold-deep" : "text-ink"}`}
                      >
                        {page.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-line px-6 py-6 text-xs text-muted sm:px-8">
              {company.tagline}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
