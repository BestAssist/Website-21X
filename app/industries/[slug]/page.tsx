import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/21x/site-header";
import SiteFooter from "@/components/21x/site-footer";
import IndustryHeroSection from "@/components/industries/industry-hero-section";
import IndustryHero from "@/components/21x/industry/industry-hero";
import IndustryLogos from "@/components/21x/industry/industry-logos";
import UseCasesSection from "@/components/21x/industry/use-cases-section";
import IndustryStory from "@/components/21x/industry/story";
import { getIndustryBySlug, INDUSTRIES } from "@/data/industries";
import { getIndustryPage } from "@/data/industries-21x";
import "@/components/21x/industry/industry.css";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (page) return { title: `21X for ${page.name} | ${page.hero.lines.join(" ")}`, description: page.hero.subtitle };
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return { title: `${industry.name} | 21X`, description: industry.summary };
}

/** One page per industry, built from the homepage template; industries not built yet keep the earlier simple hero. */
export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) {
    const industry = getIndustryBySlug(slug);
    if (!industry) notFound();
    return (
      <main className="design-21x min-h-screen max-w-full overflow-x-clip">
        <SiteHeader />
        <IndustryHeroSection industry={industry} />
        <SiteFooter />
      </main>
    );
  }

  return (
    <main className="design-21x max-w-full overflow-x-clip">
      <SiteHeader />
      <IndustryHero industry={page} />
      <IndustryLogos industry={page} />
      <UseCasesSection industry={page} />
      <IndustryStory industry={page} />
      <SiteFooter />
    </main>
  );
}
