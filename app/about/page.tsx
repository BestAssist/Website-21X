import ReskinLayout from "@/components/21x/reskin-layout";
import ReskinHero from "@/components/21x/reskin-hero";
import { RESKIN_SCENES } from "@/components/21x/reskin-scenes";
import AboutHeroSection from "@/components/about/hero-section";
import AboutProblemSection from "@/components/about/problem-section";
import WhyItMattersSection from "@/components/about/why-it-matters-section";
import WhoWeAreSection from "@/components/about/who-we-are-section";
import WhatWeBelieveSection from "@/components/about/what-we-believe-section";
import StructuredSystemSection from "@/components/about/structured-system-section";
import ByTheNumbersSection from "@/components/about/by-the-numbers-section";
import type { Metadata } from "next";
import { getAboutPage, getAboutPageSeo } from "@/sanity/about";

const DEFAULT_METADATA = {
  title: "About - Structurely",
  description:
    "Learn about Structurely, our mission, and the team building AI systems for better lead conversations.",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getAboutPageSeo();
  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function About() {
  const page = await getAboutPage();

  return (
    <ReskinLayout>
      <ReskinHero left={RESKIN_SCENES.left} right={RESKIN_SCENES.right}>
        <AboutHeroSection content={page?.hero ?? undefined} />
      </ReskinHero>
      <WhoWeAreSection content={page?.whoWeAre ?? undefined} />
      <WhatWeBelieveSection content={page?.whatWeBelieve ?? undefined} />
      <AboutProblemSection content={page?.problem ?? undefined} />
      <div className="rk-dark rk-dark-night">
        <StructuredSystemSection content={page?.structuredSystem ?? undefined} />
      </div>
      <ByTheNumbersSection content={page?.byTheNumbers ?? undefined} />
      <WhyItMattersSection content={page?.whyItMatters ?? undefined} />
    </ReskinLayout>
  );
}
