import type { Metadata } from "next";
import {
  HomeApproach,
  HomeConcepts,
  HomeHero,
  HomeIntro,
  HomeServices,
  HomeSustainability,
  HomeVision,
} from "@/components/sections/home";
import { ClosingCTA } from "@/components/sections/shared";
import { HomeCompass } from "@/components/sections/HomeCompass";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: { absolute: `VARENO DEVELOPERS — ${company.tagline}` },
  description:
    "Infrastructure and urban development company delivering smart public infrastructure, digital advertising, solar, smart waste and urban landscaping solutions.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeCompass />
      <HomeIntro />
      <HomeServices />
      <HomeVision />
      <HomeConcepts />
      <HomeApproach />
      <HomeSustainability />
      <ClosingCTA />
    </>
  );
}
