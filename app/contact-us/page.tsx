import type { Metadata } from "next";
import type { ReactNode } from "react";
import { contact, socialLinks } from "@/data/contact";
import { images } from "@/data/images";
import { Container, Photo } from "@/components/ui";
import { MaskReveal, Reveal } from "@/components/animations/Reveal";
import { PageHero } from "@/components/sections/shared";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with VARENO DEVELOPERS to discuss infrastructure opportunities, innovative development concepts and potential collaborations.",
  alternates: { canonical: "/contact-us/" },
};

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-b border-line py-6">
      <dt className="t-label pt-1 text-gold-deep">{label}</dt>
      <dd className="col-span-2 text-[0.95rem] leading-relaxed">{children}</dd>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="07"
        label="Contact Us"
        title={["Let's Connect.", "Let's Create Something Meaningful."]}
        description="Connect with VARENO DEVELOPERS to discuss infrastructure opportunities, innovative development concepts and potential collaborations."
      />

      <section className="py-24 md:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          {/* Left: info + photograph */}
          <div className="lg:col-span-5">
            <MaskReveal className="aspect-[4/5] w-full">
              <Photo image={images.quietInterior} className="h-full w-full" sizes="(min-width:1024px) 40vw, 100vw" />
            </MaskReveal>
            <Reveal>
              <dl className="mt-12 border-t border-line">
                <InfoRow label="Office">
                  {contact.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </InfoRow>
                <InfoRow label="Phone">
                  {contact.phone.href ? <a href={contact.phone.href} className="transition-colors hover:text-gold-deep">{contact.phone.label}</a> : contact.phone.label}
                </InfoRow>
                <InfoRow label="Email">
                  {contact.email.href ? <a href={contact.email.href} className="break-all transition-colors hover:text-gold-deep">{contact.email.label}</a> : contact.email.label}
                </InfoRow>
                {contact.whatsapp.number && (
                  <InfoRow label="WhatsApp">
                    <a
                      href={`https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(contact.whatsapp.message)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-gold-deep"
                    >
                      Chat with us
                    </a>
                  </InfoRow>
                )}
                <InfoRow label="Social">
                  <span className="flex flex-wrap gap-x-5">
                    {socialLinks.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-gold-deep">
                        {s.label}
                      </a>
                    ))}
                  </span>
                </InfoRow>
              </dl>
            </Reveal>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h2 className="t-h2">Send us a message.</h2>
              <p className="t-lead mt-4 max-w-md">Fields marked with an asterisk are required.</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-14">
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
