import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { SiteImage } from "@/types";
import { Button, Container, Label, Photo } from "@/components/ui";
import { GoldLine, LineReveal, MaskReveal, Parallax, Reveal } from "@/components/animations/Reveal";
import { RotatingMark } from "@/components/animations/RotatingMark";

/* ════════════════════════════════════════════════════════════════════
   Uniform layout system
   - Every section: label → heading (left 7 cols) + description (right 4 cols)
   - Split sections: image 6 cols @ 4:5, text 5 cols, vertically centred
   - Cards: 3-column grid, identical structure, 4:3 images
   - Full-width imagery: one wide band per page section, 21:9
   ════════════════════════════════════════════════════════════════════ */

/** Section spacing wrapper with consistent rhythm. */
export function Block({
  children,
  tone = "white",
  id,
  className = "",
}: {
  children: ReactNode;
  tone?: "white" | "cream" | "dark";
  id?: string;
  className?: string;
}) {
  const tones = { white: "bg-white", cream: "bg-cream", dark: "bg-charcoal text-white" };
  return (
    <section id={id} className={`py-24 md:py-32 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/** Page hero — identical on every inner page. */
export function PageHero({
  label,
  index,
  title,
  description,
  image,
}: {
  label: string;
  index?: string;
  title: string[];
  description: string;
  image?: SiteImage;
}) {
  return (
    <section className="pt-36 md:pt-48">
      <Container>
        <Reveal>
          <Label index={index}>{label}</Label>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <LineReveal as="h1" lines={title} animateOnMount className="t-h1 lg:col-span-8" />
          <Reveal delay={0.35} className="lg:col-span-4">
            <p className="t-lead">{description}</p>
          </Reveal>
        </div>
      </Container>
      {image ? (
        <Container className="mt-16 md:mt-24">
          <MaskReveal className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
            <Photo image={image} className="h-full w-full" sizes="100vw" priority />
          </MaskReveal>
        </Container>
      ) : (
        <Container>
          <GoldLine className="mt-16 md:mt-24" delay={0.4} />
        </Container>
      )}
    </section>
  );
}

/** Section heading — identical structure everywhere. */
export function SectionHeading({
  label,
  index,
  title,
  description,
  light = false,
  className = "",
}: {
  label: string;
  index?: string;
  title: string[];
  description?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        <Reveal>
          <Label light={light} index={index}>
            {label}
          </Label>
        </Reveal>
        <LineReveal lines={title} className={`t-h2 mt-7 ${light ? "text-white" : ""}`} />
      </div>
      {description ? (
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <p className={`t-lead ${light ? "!text-white/60" : ""}`}>{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

/** Split feature — image and text side by side, alternating with `reverse`. */
export function SplitFeature({
  image,
  label,
  index,
  title,
  children,
  reverse = false,
  light = false,
  id,
  tone = "white",
}: {
  image: SiteImage;
  label: string;
  index?: string;
  title: string[];
  children: ReactNode;
  reverse?: boolean;
  light?: boolean;
  id?: string;
  tone?: "white" | "cream" | "dark";
}) {
  return (
    <Block tone={tone} id={id}>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
        <div className={`lg:col-span-6 ${reverse ? "lg:order-2 lg:col-start-7" : ""}`}>
          <Parallax className="aspect-[4/5] w-full" strength={5}>
            <MaskReveal className="h-full w-full" from={reverse ? "right" : "left"}>
              <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </MaskReveal>
          </Parallax>
        </div>
        <div className={`lg:col-span-5 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
          <Reveal>
            <Label light={light} index={index}>
              {label}
            </Label>
          </Reveal>
          <LineReveal lines={title} className={`t-h2 mt-7 ${light ? "text-white" : ""}`} />
          <Reveal delay={0.15} className="mt-8">
            {children}
          </Reveal>
        </div>
      </Container>
    </Block>
  );
}

/** Full-width image band with optional overlaid statement. */
export function ImageBand({ image, statement }: { image: SiteImage; statement?: string }) {
  return (
    <section className="relative">
      <Parallax className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]" strength={7}>
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
      </Parallax>
      {statement ? (
        <>
          <div aria-hidden className="absolute inset-0 bg-black/40" />
          <Container className="absolute inset-0 flex items-center justify-center text-center">
            <Reveal>
              <p className="t-h2 mx-auto max-w-4xl text-white">{statement}</p>
            </Reveal>
          </Container>
        </>
      ) : null}
    </section>
  );
}

/** Uniform text card used for values, commitments, principles, focus areas. */
export function InfoCard({
  number,
  title,
  text,
  light = false,
}: {
  number: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div
      className={`group relative h-full border-t pt-8 pb-2 ${light ? "border-white/15" : "border-line"}`}
    >
      <span
        aria-hidden
        className="absolute left-0 top-[-1px] h-px w-0 bg-gold transition-[width] duration-700 ease-[var(--ease-lux)] group-hover:w-full"
      />
      <p className="t-label text-gold-deep">{number}</p>
      <h3 className={`t-h3 mt-6 ${light ? "text-white" : ""}`}>{title}</h3>
      {text ? <p className={`mt-3 text-sm leading-relaxed ${light ? "text-white/55" : "text-muted"}`}>{text}</p> : null}
    </div>
  );
}

export function CardGrid({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 | 4 }) {
  const c = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={`mt-16 grid gap-x-8 gap-y-14 md:mt-20 ${c}`}>{children}</div>;
}

/** Uniform image card: 4:3 image, meta, title, text, link arrow. */
export function MediaCard({
  image,
  meta,
  title,
  text,
  href,
  badge,
  light = false,
}: {
  image: SiteImage;
  meta: string;
  title: string;
  text: string;
  href: string;
  badge?: ReactNode;
  light?: boolean;
}) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-line">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
        />
        {badge ? <div className="absolute left-4 top-4">{badge}</div> : null}
      </div>
      <div className={`mt-6 flex items-start justify-between gap-6 border-t pt-5 ${light ? "border-white/15" : "border-line"}`}>
        <div>
          <p className={`t-label ${light ? "text-gold" : "text-gold-deep"}`}>{meta}</p>
          <h3 className={`t-h3 mt-3 transition-colors ${light ? "text-white" : "group-hover:text-gold-deep"}`}>{title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${light ? "text-white/55" : "text-muted"}`}>{text}</p>
        </div>
        <ArrowUpRight
          aria-hidden
          strokeWidth={1.25}
          className="mt-1 size-5 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}

/** Closing call-to-action — identical on every page. */
export function ClosingCTA({
  title = ["Let's Build a", "Better Tomorrow."],
  description = "Partner with VARENO DEVELOPERS to explore innovative infrastructure opportunities and create meaningful developments for the future.",
  buttonLabel = "Start a Project",
  href = "/start-a-project/",
}: {
  title?: string[];
  description?: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-cream py-28 md:py-36">
      <RotatingMark className="absolute -right-24 top-1/2 -mt-[220px] size-[440px] opacity-[0.09]" />
      <Container className="relative text-center">
        <Reveal>
          <Label className="justify-center">Begin a conversation</Label>
        </Reveal>
        <LineReveal lines={title} className="t-h1 mx-auto mt-8 max-w-4xl" />
        <Reveal delay={0.2}>
          <p className="t-lead mx-auto mt-8 max-w-xl">{description}</p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button href={href}>{buttonLabel}</Button>
            <Button href="/contact-us/" variant="secondary">
              Contact Us
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export { Photo };
