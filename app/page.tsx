import Header from "@/components/_common/header";
import HeroSection from "@/components/overview/hero-section";
import LiveDemoSection from "@/components/home/live-demo-section";
import HeroAnimationSection from "@/components/overview/hero-animation-section";
import TrustedLogosSection from "@/components/overview/trusted-logos-section";
import AutomateVideoSection from "@/components/overview/automate-video-section";
import StatsSection from "@/components/overview/stats-section";
import OverviewProblemSection from "@/components/overview/problem-section";
import CrmLogosSection from "@/components/overview/crm-logos-section";
import AiFeaturesSection from "@/components/overview/ai-features-section";
import HowItWorksSection from "@/components/overview/how-it-works-section";
import SmartOutreachSection from "@/components/overview/smart-outreach-section";
import UseCasesSection from "@/components/overview/use-cases-section";
import CtaSection from "@/components/_common/cta-section";
import FooterSection from "@/components/_common/footer-section";
import Separator from "@/components/_ui/separator";
import type { Metadata } from "next";
import { getHomePage, getHomePageSeo } from "@/sanity/home";

/** Default page-level metadata used when Sanity has not been seeded yet. */
const DEFAULT_METADATA = {
  title: "Structurely",
  description:
    "AI-powered lead engagement and qualification for mortgage and real estate teams.",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getHomePageSeo();
  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function Overview() {
  const home = await getHomePage();

  return (
    <>
      <main className="max-w-full overflow-x-clip">
        <Header />
        <HeroSection content={home?.hero ?? undefined} />
        <LiveDemoSection content={home?.liveDemo ?? undefined} />
        <HeroAnimationSection content={home?.heroAnimation ?? undefined} />
        <Separator />
        <TrustedLogosSection content={home?.trustedLogos ?? undefined} />
        <Separator />
        <AutomateVideoSection content={home?.automateVideo ?? undefined} />
        <StatsSection content={home?.stats ?? undefined} />
        <Separator />
        <OverviewProblemSection content={home?.problem ?? undefined} />
        <Separator />
        <CrmLogosSection content={home?.crmLogos ?? undefined} />
        <Separator />
        <AiFeaturesSection content={home?.aiFeatures ?? undefined} />
        <Separator />
        <HowItWorksSection content={home?.howItWorks ?? undefined} />
        <Separator />
        <SmartOutreachSection content={home?.smartOutreach ?? undefined} />
        <Separator />
        <UseCasesSection content={home?.useCases ?? undefined} />
        <Separator />
        <CtaSection variant="overview" />
        <FooterSection />
      </main>
    </>
  );
}
