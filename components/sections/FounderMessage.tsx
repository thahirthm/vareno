import Image from "next/image";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { Container, Label } from "@/components/ui";
import { GoldLine, MaskReveal, Parallax, Reveal } from "@/components/animations/Reveal";
import { ScrollWords } from "@/components/animations/ScrollWords";

/** Founder's message — dark editorial letter with a sticky portrait and a scroll-lit quote. */
export function FounderMessage({ index }: { index?: string }) {
  const { founder } = company;
  const signature = founder.name ?? founder.title;
  const role = founder.name ? `${founder.title} · ${company.name}` : company.name;

  return (
    <section className="relative overflow-clip bg-charcoal py-24 text-white md:py-32" aria-labelledby="founder-heading">
      {/* Oversized quotation mark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-16 right-[4%] select-none font-serif text-[22rem] leading-none text-gold/[0.07] md:text-[30rem]"
      >
        &ldquo;
      </span>

      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-0">
        {/* Portrait — stays in view while the letter scrolls */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="relative mx-auto max-w-md lg:mx-0">
              {/* Offset gold frame */}
              <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6">
                <Reveal delay={0.3} className="size-full">
                  <span className="block size-full border border-gold/45" />
                </Reveal>
              </div>
              <Parallax className="relative aspect-[3/4] w-full" strength={4}>
                <MaskReveal className="h-full w-full" from="bottom">
                  <Image
                    src={images.founder.src}
                    alt={images.founder.alt}
                    fill
                    sizes="(min-width:1024px) 34vw, 90vw"
                    className="object-cover object-top"
                  />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-charcoal/80 to-transparent" />
                </MaskReveal>
              </Parallax>
              <Reveal delay={0.2} className="absolute bottom-6 left-6 right-6">
                <p className="font-serif text-2xl text-white">{signature}</p>
                <p className="t-label mt-1.5 text-gold-light">{role}</p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Letter */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <Label light index={index}>
              Founder&rsquo;s Message
            </Label>
          </Reveal>
          <h2 id="founder-heading" className="sr-only">
            Founder&rsquo;s Message
          </h2>

          <ScrollWords text={founder.quote} className="t-h2 mt-8 text-white" />

          <GoldLine className="mt-10 w-24" />

          <div className="mt-10 space-y-6">
            {founder.message.map((p, i) => (
              <Reveal key={i} delay={0.05}>
                <p className={i === 0 ? "text-lg leading-relaxed text-white/85" : "leading-relaxed text-white/60"}>{p}</p>
              </Reveal>
            ))}
          </div>

          {/* Signature */}
          <Reveal className="mt-12 flex items-center gap-5">
            <span aria-hidden className="h-px w-12 bg-gold" />
            <div>
              <p className="font-serif text-2xl text-white">{signature}</p>
              <p className="t-label mt-1.5 text-white/45">{role}</p>
            </div>
          </Reveal>

          {/* Vision · Mission · Promise */}
          <ul className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
            {founder.pillars.map((p, i) => (
              <li key={p.title} className="bg-charcoal">
                <Reveal delay={i * 0.1} className="h-full p-6 transition-colors duration-500 hover:bg-white/[0.04]">
                  <p className="t-label text-gold">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-4 font-serif text-xl text-white">{p.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
