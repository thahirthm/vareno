import type { Metadata } from "next";
import { services, servicesIntro } from "@/data/services";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/animations/Reveal";
import { ClosingCTA, PageHero, SplitFeature } from "@/components/sections/shared";
import { ServiceNav } from "@/components/sections/ServiceNav";

export const metadata: Metadata = {
  title: "Services & Solutions",
  description:
    "Smart public infrastructure, digital advertising, smart city development, solar solutions, smart waste management, urban landscaping and infrastructure design.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero index="03" label={servicesIntro.label} title={servicesIntro.heading} description={servicesIntro.description} />

      {/* Service index — uniform tiles */}
      <section className="pb-20 pt-4">
        <Container>
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <li key={s.id} className="bg-white">
                <Reveal delay={i * 0.05} className="h-full">
                  <a href={`#${s.id}`} className="group flex h-full min-h-40 flex-col justify-between p-6 transition-colors duration-500 hover:bg-cream">
                    <span className="t-label text-gold-deep">{s.number}</span>
                    <span className="t-h3 mt-8 transition-colors group-hover:text-gold-deep">{s.title}</span>
                  </a>
                </Reveal>
              </li>
            ))}
            <li className="flex items-end bg-charcoal p-6 text-sm leading-relaxed text-white/70">
              Seven integrated disciplines for smarter public environments.
            </li>
          </ol>
        </Container>
      </section>

      <ServiceNav />

      {services.map((s, i) => (
        <SplitFeature
          key={s.id}
          id={s.id}
          reverse={i % 2 === 1}
          tone={i % 2 === 1 ? "cream" : "white"}
          image={s.image}
          index={s.number}
          label={s.title}
          title={[s.headline]}
        >
          {s.description.map((p, j) => (
            <p key={p} className={j === 0 ? "text-lg leading-relaxed text-ink" : "t-lead mt-5"}>
              {p}
            </p>
          ))}
          <p className="t-label mt-10 text-gold-deep">Services include</p>
          <ul className="mt-4 border-t border-line">
            {s.items.map((item) => (
              <li key={item} className="flex items-center gap-4 border-b border-line py-3.5 text-sm">
                <span aria-hidden className="h-px w-4 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </SplitFeature>
      ))}

      <ClosingCTA
        title={["Have an Infrastructure", "Idea in Mind?"]}
        description="Tell us about your requirement — from a single smart shelter to a complete urban improvement concept."
      />
    </>
  );
}
