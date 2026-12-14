import type { Metadata, Viewport } from "next";
import { Manrope, Quicksand } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { SITE_URL, company } from "@/data/company";
import { contact, socialLinks } from "@/data/contact";

// Heading face: rounded geometric sans that echoes the VARENO wordmark.
const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${company.name} — Smart Infrastructure & Urban Development`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  openGraph: {
    type: "website",
    siteName: company.name,
    title: `${company.name} — ${company.tagline}`,
    description: company.description,
    images: [{ url: "/images/hero-boulevard.webp", width: 1536, height: 864, alt: "Modern tree-lined boulevard" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logo/vareno-dark.png`,
  description: company.description,
  slogan: company.tagline,
  sameAs: socialLinks.map((s) => s.href),
  email: contact.email.label,
  telephone: "+91-9143993444",
  address: {
    "@type": "PostalAddress",
    streetAddress: "EEDEEYOU Iral, Kacheripadi",
    addressLocality: "Manjeri",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
};

// Runs before paint: enables JS styles and decides whether the brand loader shows
// (first visit in this browser session only).
const loaderScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('vareno-loaded')){d.classList.add('loader-skip')}else{d.classList.add('loader-active')}}catch(e){d.classList.add('loader-skip')}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${quicksand.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteLoader />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
