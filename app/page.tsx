import type { Metadata } from "next";
import SiteHeader from "@/components/21x/site-header";
import SiteFooter from "@/components/21x/site-footer";
import HeroSection from "@/components/21x/home/hero-section";
import CustomersSection from "@/components/21x/home/customers-section";
import IndustriesSection from "@/components/21x/home/industries-section";
import StoryCardsSection from "@/components/21x/home/story-cards-section";
import ResultsSection from "@/components/21x/home/results-section";
import ProductSection from "@/components/21x/home/product-section";
import BuildSection from "@/components/21x/home/build-section";
import ComplianceSection from "@/components/21x/home/compliance-section";
import ClosingCtaSection from "@/components/21x/home/cta-section";

export const metadata: Metadata = {
  title: "21X | Every conversation. Every channel. Powered by 21X AI.",
  description:
    "The enterprise AI-agent platform that turns customer conversations across voice, SMS/RCS, and email into revenue.",
};

export default function HomePage() {
  return (
    <main className="design-21x max-w-full overflow-x-clip">
      <SiteHeader />
      <HeroSection />
      <CustomersSection />
      <IndustriesSection />
      <StoryCardsSection />
      <ResultsSection />
      <ProductSection />
      <BuildSection />
      <ComplianceSection />
      <ClosingCtaSection liveCall />
      <SiteFooter />
    </main>
  );
}
