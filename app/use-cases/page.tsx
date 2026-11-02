import Header from "@/components/_common/header";
import Separator from "@/components/_ui/separator";
import HeroSection from "@/components/use-cases/hero-section";
import IndustrySelectorSection from "@/components/use-cases/industry-selector-section";
import LeadEnvironmentsSection from "@/components/use-cases/lead-environments-section";
import FooterSection from "@/components/_common/footer-section";
import CtaSection from "@/components/_common/cta-section";
import type { Metadata } from "next";
import { getUseCasesPage, getUseCasesPageSeo } from "@/sanity/use-cases";

const DEFAULT_METADATA = {
  title: "Use cases - Structurely",
  description:
    "Discover how teams use Structurely to automate lead engagement across industries and workflows.",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getUseCasesPageSeo();
  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function UseCases() {
  const page = await getUseCasesPage();

  return (
    <main className="min-h-screen max-w-full overflow-x-clip">
      <Header />
      <HeroSection content={page?.hero ?? undefined} />
      {/* <TabsFilter /> */}
      <Separator />
      <IndustrySelectorSection content={page?.industrySelector ?? undefined} />
      <Separator />
      <LeadEnvironmentsSection content={page?.leadEnvironments ?? undefined} />
      <CtaSection />
      <FooterSection />
    </main>
  );
}
