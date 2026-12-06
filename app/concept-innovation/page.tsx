import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { projects } from "@/data/projects";
import { ConceptTag, Container, Label } from "@/components/ui";
import { GoldLine, LineReveal, Reveal } from "@/components/animations/Reveal";
import { Block, CardGrid, ClosingCTA, InfoCard, MediaCard, SectionHeading } from "@/components/sections/shared";
import { ImageCompare } from "@/components/sections/ImageCompare";

export const metadata: Metadata = {
  title: "Concept & Innovation",
  description:
    "Exploring intelligent technologies, sustainable strategies and innovative design concepts that shape the future of public infrastructure.",
  alternates: { canonical: "/concept-innovation/" },
};

const annotations = [
  { label: "Solar canopy", x: "30%", y: "14%" },
  { label: "Indirect LED lighting", x: "8%", y: "26%" },
  { label: "Information totem", x: "64%", y: "30%" },
];

const featuredIds = [
  "next-gen-smart-shelter",
  "facade-led-display",
  "solar-public-facility",
  "solar-recycling-station",
  "green-boulevard",
  "pedestrian-plaza",
];

const featuredLabels = [
  "Next-generation smart bus shelters",
  "Integrated digital advertising structures",
  "Solar-powered public facilities",
  "Intelligent waste management systems",
  "Sustainable streetscapes",
  "Modern urban public spaces",
];


export default function ConceptPage() {
  const featured = featuredIds.map((id) => projects.find((p) => p.id === id)!);
  return (
    <>
      {/* Experimental dark hero */}
      <section className="relative min-h-[100svh] overflow-hidden bg-charcoal text-white">
        <Image
          src={images.conceptShelterNight.src}
          alt={images.conceptShelterNight.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div aria-hidden className="bg-blueprint absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/30 to-charcoal/50" />

        {/* Technical annotations */}
        <div aria-hidden className="absolute inset-0 hidden md:block">
          {annotations.map((a) => (
            <div key={a.label} className="absolute flex items-center gap-3" style={{ left: a.x, top: a.y }}>
              <span className="relative grid size-4 place-items-center rounded-full border border-gold-light">
                <span className="size-1 rounded-full bg-gold-light" />
              </span>
              <span className="h-px w-16 bg-gold-light/60" />
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-gold-light">{a.label}</span>
            </div>
          ))}
        </div>

        <Container className="relative flex min-h-[100svh] flex-col justify-end pb-16 pt-40 md:pb-24">
          <div className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.2em] text-white/50">
            <span>FIG. 00 — CONCEPT STUDY</span>
            <span className="hidden md:block">SCALE 1:50 · NOT AN INSTALLATION</span>
          </div>
          <GoldLine className="mt-4 bg-gold-light/50" />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Label light index="05">
                Concept & Innovation
              </Label>
              <LineReveal
                as="h1"
                animateOnMount
                delay={0.2}
                lines={["Ideas Today.", "Infrastructure for Tomorrow."]}
                className="t-display mt-8"
              />
            </div>
            <Reveal delay={0.6} className="lg:col-span-4">
              <p className="text-lg leading-relaxed text-white/70">
                Exploring intelligent technologies, sustainable strategies and innovative design concepts that shape
                the future of public infrastructure.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Statement */}
      <Block>
        <Container>
          <SectionHeading
            index="01"
            label="Our Thinking"
            title={["Innovation begins with understanding", "how infrastructure improves everyday life."]}
            description={company.innovation.supporting[1]}
          />
        </Container>
      </Block>

      {/* Focus areas — uniform cards on blueprint grid */}
      <Block tone="cream" className="relative overflow-hidden">
        <div aria-hidden className="bg-blueprint-fine absolute inset-0" />
        <Container className="relative">
          <SectionHeading
            index="02"
            label="Innovation Focus Areas"
            title={["Six fields of", "exploration."]}
            description="The technologies and design priorities we explore when developing new infrastructure concepts."
          />
          <CardGrid>
            {company.innovation.focusAreas.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.1}>
                <InfoCard
                  number={`${String.fromCharCode(65 + (i % 3))}${Math.floor(i / 3) + 1}`}
                  title={f.title}
                  text={f.note}
                />
              </Reveal>
            ))}
          </CardGrid>
        </Container>
      </Block>

      {/* Compare — same split rhythm as every page */}
      <Block>
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-6">
            <ImageCompare image={images.smartBusShelter} />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Label index="03">From Line to Life</Label>
            </Reveal>
            <LineReveal lines={["Every concept starts", "as a drawing."]} className="t-h2 mt-7" />
            <Reveal delay={0.15}>
              <p className="t-lead mt-8">
                Drag the divider to move between the technical study and the finished visualization of a smart shelter
                concept.
              </p>
              <p className="t-label mt-8 text-muted">Fig. 01 — Smart shelter</p>
            </Reveal>
          </div>
        </Container>
      </Block>

      {/* Featured concepts — uniform card grid */}
      <Block tone="dark">
        <Container>
          <SectionHeading
            light
            index="04"
            label="Featured Concepts"
            title={["Concepts in", "development."]}
            description="All imagery on this page shows concept visualizations, not completed installations."
          />
          <CardGrid>
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.1}>
                <MediaCard
                  light
                  href="/projects/"
                  image={p.image}
                  meta={`Fig. ${String(i + 2).padStart(2, "0")} · ${p.category}`}
                  title={featuredLabels[i]}
                  text={p.summary}
                  badge={<ConceptTag light />}
                />
              </Reveal>
            ))}
          </CardGrid>
        </Container>
      </Block>

      <ClosingCTA
        title={["Have a Concept", "Worth Exploring?"]}
        description="We welcome conversations about new infrastructure ideas, pilots and collaborations."
      />
    </>
  );
}
