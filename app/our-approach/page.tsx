import type { Metadata } from "next";
import { approachIntro, approachPrinciples } from "@/data/approach";
import { images } from "@/data/images";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/animations/Reveal";
import { Block, CardGrid, ClosingCTA, InfoCard, PageHero, SectionHeading } from "@/components/sections/shared";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Discover, conceptualize, design, develop and deliver — the structured five-stage process VARENO DEVELOPERS uses to turn infrastructure ideas into practical solutions.",
  alternates: { canonical: "/our-approach/" },
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        index="04"
        label="Our Approach"
        title={["From Concept to", "Meaningful Development."]}
        description={approachIntro.description}
        image={images.siteSurvey}
      />

      <ProcessTimeline />

      <Block tone="dark">
        <Container>
          <SectionHeading
            light
            index="06"
            label="Guiding Principles"
            title={["How we think", "at every stage."]}
            description="Four principles keep every stage of the process grounded, practical and accountable."
          />
          <CardGrid cols={4}>
            {approachPrinciples.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <InfoCard light number={`P.${String(i + 1).padStart(2, "0")}`} title={p.title} text={p.description} />
              </Reveal>
            ))}
          </CardGrid>
        </Container>
      </Block>

      <ClosingCTA
        title={["Ready to Begin", "the Discovery Stage?"]}
        description="Share your infrastructure idea and we will start with understanding the place, the people and the opportunity."
      />
    </>
  );
}
