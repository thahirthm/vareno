import type { Metadata } from "next";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { Container, Label } from "@/components/ui";
import { PageHero } from "@/components/sections/shared";
import { ProjectForm } from "@/components/forms/ProjectForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Tell VARENO DEVELOPERS about your infrastructure idea, development requirements or potential collaboration.",
  alternates: { canonical: "/start-a-project/" },
};

const tips = [
  "Where the project is and who will use it",
  "Which of our services it relates to",
  "Any drawings, references or constraints you already have",
  "Your preferred timeline",
];

export default function StartProjectPage() {
  return (
    <>
      <PageHero
        index="08"
        label="Start a Project"
        title={["Your Vision.", "Our Next Possibility."]}
        description="Tell us about your infrastructure idea, development requirements or potential collaboration."
        image={images.designDrawings}
      />

      <section className="py-24 md:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Label index="01">Project Enquiry</Label>
              <h2 className="t-h2 mt-6">A few details help us understand your idea.</h2>
              <p className="t-label mt-12 text-ink/70">Useful to include</p>
              <ul className="mt-4 border-t border-line">
                {tips.map((t, i) => (
                  <li key={t} className="flex gap-4 border-b border-line py-4 text-sm">
                    <span className="font-serif text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="t-label mt-12 text-ink/70">Our services</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {services.map((s) => (
                  <li key={s.id}>{s.title}</li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <ProjectForm />
          </div>
        </Container>
      </section>
    </>
  );
}
