import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { contact, socialLinks } from "@/data/contact";
import { allPages, ctaLink } from "@/data/navigation";
import { serviceHref, services } from "@/data/services";
import { Container } from "@/components/ui";
import { Logo } from "./Logo";

const linkCls = "text-white/60 transition-colors hover:text-gold";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-sm text-white/60">
      <Container>
        {/* Statement + CTA */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-14 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-serif text-2xl leading-snug text-white md:text-[1.75rem]">{company.footerStatement}</p>
          <Link
            href={ctaLink.href}
            className="group inline-flex min-h-12 shrink-0 items-center gap-3 self-start rounded-[2px] bg-gold px-7 text-[0.8125rem] font-semibold tracking-wide text-charcoal transition-colors duration-500 hover:bg-white md:self-auto"
          >
            {ctaLink.label}
            <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Brand + links */}
        <div className="grid gap-10 py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo variant="light" className="h-20 md:h-24" />
            <p className="t-label mt-5 text-gold">{company.tagline}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="t-label text-white/40">Company</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
              {allPages.slice(1).map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={linkCls}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="t-label text-white/40">Services</h2>
            <ul className="mt-5 space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={serviceHref(s.id)} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="t-label text-white/40">Contact</h2>
            <address className="mt-5 space-y-4 not-italic">
              <p>
                {contact.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </p>
              <p className="space-y-2.5">
                {[contact.phone, contact.email].map((c) =>
                  c.href ? (
                    <a key={c.label} href={c.href} className={`block break-all ${linkCls}`}>
                      {c.label}
                    </a>
                  ) : (
                    <span key={c.label} className="block">
                      {c.label}
                    </span>
                  ),
                )}
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.name}
          </p>
          <ul className="flex gap-6">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition-colors hover:text-gold" target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
