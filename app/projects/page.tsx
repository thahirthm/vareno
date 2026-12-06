import type { Metadata } from "next";
import { projectStatuses } from "@/data/projects";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/animations/Reveal";
import { Block, ClosingCTA, PageHero } from "@/components/sections/shared";
import { ProjectsGallery } from "@/components/sections/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore VARENO DEVELOPERS infrastructure concepts across smart public facilities, digital advertising, solar solutions, waste management and urban beautification.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        index="06"
        label="Projects"
        title={["Infrastructure Ideas.", "Real Possibilities."]}
        description="Explore our infrastructure development concepts and project opportunities across intelligent public facilities, digital advertising and sustainable urban environments."
      />

      <Block className="!pt-0">
        <Container>
          {/* Status legend */}
          <Reveal>
            <dl className="mb-14 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
              {projectStatuses.map((s) => (
                <div key={s.status} className="flex items-start gap-3 bg-white p-5">
                  <span
                    aria-hidden
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${s.status === "Concept" ? "bg-gold" : "border border-muted"}`}
                  />
                  <div>
                    <dt className="text-sm font-semibold">{s.status}</dt>
                    <dd className="mt-1 text-xs text-muted">{s.note}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <ProjectsGallery />

          <p className="mt-20 max-w-xl text-xs leading-relaxed text-muted">
            All items shown are design concepts presented with concept visualizations. Project statuses will be updated
            only with verified information.
          </p>
        </Container>
      </Block>

      <ClosingCTA />
    </>
  );
}
