import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { serviceHref, services } from "@/data/services";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/animations/Reveal";
import { FounderMessage } from "@/components/sections/FounderMessage";
import { Block, CardGrid, ClosingCTA, InfoCard, PageHero, SectionHeading, SplitFeature } from "@/components/sections/shared";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "VARENO DEVELOPERS is an infrastructure and urban development company combining creative design, intelligent technology and sustainable practice to improve public environments.",
  alternates: { canonical: "/about-us/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        label="About Us"
        title={["Developing Infrastructure.", "Creating Possibilities."]}
        description="A forward-thinking approach to smarter cities, sustainable environments and better-connected communities."
        image={images.publicGarden}
      />

      <SplitFeature image={images.architecturalModel} label="Company Overview" index="01" title={["Who we are,", "and what we do."]}>
        <p className="text-lg leading-relaxed text-ink">{company.overview[0]}</p>
        {company.overview.slice(1).map((p) => (
          <p key={p} className="t-lead mt-5">
            {p}
          </p>
        ))}
      </SplitFeature>

      <SplitFeature
        reverse
        tone="cream"
        image={images.landscapedRoad}
        label="Our Philosophy"
        index="02"
        title={["Infrastructure with a", "Greater Purpose."]}
      >
        <p className="t-lead">{company.philosophy.body}</p>
      </SplitFeature>

      <FounderMessage index="03" />

      <Block>
        <Container>
          <SectionHeading
            index="04"
            label="Our Core Values"
            title={["Principles that guide", "every decision."]}
            description="Six values shape how we plan, design and collaborate on every infrastructure concept."
          />
          <CardGrid>
            {company.values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.1}>
                <InfoCard number={String(i + 1).padStart(2, "0")} title={v.title} text={v.description} />
              </Reveal>
            ))}
          </CardGrid>
        </Container>
      </Block>

      <Block tone="dark">
        <Container>
          <SectionHeading
            light
            index="05"
            label="Areas of Focus"
            title={["Seven disciplines.", "One integrated approach."]}
          />
          <ul className="mt-16 border-t border-white/10 md:mt-20">
            {services.map((s, i) => (
              <li key={s.id} className="border-b border-white/10">
                <Reveal delay={i * 0.04}>
                  <Link href={serviceHref(s.id)} className="group grid grid-cols-12 items-center gap-4 py-6">
                    <span className="t-label col-span-2 text-gold md:col-span-1">{s.number}</span>
                    <span className="t-h3 col-span-9 text-white transition-transform duration-500 group-hover:translate-x-2 md:col-span-5">
                      {s.title}
                    </span>
                    <span className="hidden text-sm text-white/50 md:col-span-5 md:block">{s.short}</span>
                    <ArrowUpRight aria-hidden strokeWidth={1.25} className="col-span-1 size-5 justify-self-end text-gold" />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Block>

      <ClosingCTA />
    </>
  );
}
