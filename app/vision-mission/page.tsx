import type { Metadata } from "next";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/animations/Reveal";
import { Block, CardGrid, ClosingCTA, ImageBand, InfoCard, PageHero, SectionHeading, SplitFeature } from "@/components/sections/shared";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Building smarter cities and improving everyday life — the vision and mission behind VARENO DEVELOPERS' infrastructure and urban development work.",
  alternates: { canonical: "/vision-mission/" },
};

export default function VisionMissionPage() {
  const { vision, mission, commitments } = company;
  return (
    <>
      <PageHero
        index="02"
        label="Vision & Mission"
        title={["Driven by Purpose.", "Designed for the Future."]}
        description="The principles that define why we build, and how we intend to shape the public spaces of tomorrow."
      />

      <SplitFeature image={images.stoneFacade} label="Our Vision" index="I" title={["Building Smarter Cities.", "Creating Better Futures."]}>
        <p className="text-lg leading-relaxed text-ink">{vision.body[0]}</p>
        {vision.body.slice(1).map((p) => (
          <p key={p} className="t-lead mt-5">
            {p}
          </p>
        ))}
      </SplitFeature>

      <ImageBand
        image={images.skylineDusk}
        statement="Smarter, more connected and resilient urban environments that deliver lasting value for generations to come."
      />

      <SplitFeature
        reverse
        tone="cream"
        image={images.urbanPlaza}
        label="Our Mission"
        index="II"
        title={["Innovating Infrastructure.", "Improving Everyday Life."]}
      >
        <p className="text-lg leading-relaxed text-ink">{mission.body[0]}</p>
        {mission.body.slice(1).map((p) => (
          <p key={p} className="t-lead mt-5">
            {p}
          </p>
        ))}
      </SplitFeature>

      <Block>
        <Container>
          <SectionHeading
            index="III"
            label="Our Commitments"
            title={["What we stand behind."]}
            description="Six commitments that connect our vision and mission to every concept we develop."
          />
          <CardGrid>
            {commitments.map((c, i) => (
              <Reveal key={c} delay={(i % 3) * 0.1}>
                <InfoCard number={String(i + 1).padStart(2, "0")} title={c} />
              </Reveal>
            ))}
          </CardGrid>
        </Container>
      </Block>

      <ClosingCTA title={["Share the Vision.", "Build It With Us."]} />
    </>
  );
}
