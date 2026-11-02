import Header from "@/components/_common/header";
import AboutHeroSection from "@/components/about/hero-section";
import AboutProblemSection from "@/components/about/problem-section";
import WhyItMattersSection from "@/components/about/why-it-matters-section";
import WhoWeAreSection from "@/components/about/who-we-are-section";
import WhatWeBelieveSection from "@/components/about/what-we-believe-section";
import StructuredSystemSection from "@/components/about/structured-system-section";
import ByTheNumbersSection from "@/components/about/by-the-numbers-section";
import type { Metadata } from "next";
import FooterSection from "@/components/_common/footer-section";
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
    <main className="min-h-screen max-w-full overflow-x-clip">
      <Header />
      <AboutHeroSection content={page?.hero ?? undefined} />
      <WhoWeAreSection content={page?.whoWeAre ?? undefined} />
      <WhatWeBelieveSection content={page?.whatWeBelieve ?? undefined} />
      <AboutProblemSection content={page?.problem ?? undefined} />
      <StructuredSystemSection content={page?.structuredSystem ?? undefined} />
      <ByTheNumbersSection content={page?.byTheNumbers ?? undefined} />
      <WhyItMattersSection content={page?.whyItMatters ?? undefined} />
      <FooterSection />
    </main>
  );
}
