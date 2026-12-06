import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { SiteImage } from "@/types";

/* ───────── Layout ───────── */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
  tone = "white",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "cream" | "dark";
}) {
  const tones = {
    white: "bg-white text-ink",
    cream: "bg-cream text-ink",
    dark: "bg-charcoal text-white",
  };
  return (
    <section id={id} className={`py-24 md:py-32 lg:py-40 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/* ───────── Typography ───────── */

export function Label({
  children,
  className = "",
  light = false,
  index,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
  index?: string;
}) {
  return (
    <p
      className={`t-label flex items-center gap-4 ${light ? "text-gold-light" : "text-gold-deep"} ${className}`}
    >
      {index ? <span className="font-serif text-sm tracking-normal">{index}</span> : null}
      <span aria-hidden className={`h-px w-10 ${light ? "bg-gold-light/70" : "bg-gold"}`} />
      <span>{children}</span>
    </p>
  );
}

/* ───────── Buttons ───────── */

type ButtonVariant = "primary" | "secondary" | "light" | "dark";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "bg-gold text-charcoal hover:bg-charcoal hover:text-white",
  secondary: "border border-ink/25 text-ink hover:border-gold hover:text-gold-deep",
  light: "border border-white/40 text-white hover:border-gold-light hover:bg-white hover:text-charcoal",
  dark: "bg-charcoal text-white hover:bg-gold hover:text-charcoal",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-3 rounded-[2px] px-7 text-[0.8125rem] font-semibold tracking-wide transition-colors duration-500 ${buttonStyles[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-x-1"
        strokeWidth={1.5}
      />
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className = "",
  light = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[0.8125rem] font-semibold tracking-wide ${light ? "text-white" : "text-ink"} ${className}`}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-lux)] group-hover:origin-left group-hover:scale-x-100"
        />
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-4 text-gold transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.5}
      />
    </Link>
  );
}

/* ───────── Media ───────── */

export function Photo({
  image,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  imgClassName = "",
}: {
  image: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-line ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function ConceptTag({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`t-label inline-flex items-center gap-2 rounded-full border px-3 py-1.5 !text-[0.625rem] backdrop-blur-sm ${
        light ? "border-white/40 bg-black/20 text-white" : "border-gold/50 bg-white/85 text-gold-deep"
      }`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-gold" />
      Concept
    </span>
  );
}
