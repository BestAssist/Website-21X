import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import IndustryMetrics from "@/components/21x/industry/industry-metrics";
import SiteHeader from "@/components/21x/site-header";
import SiteFooter from "@/components/21x/site-footer";
import { Mark21X } from "@/components/21x/ui";
import IndustryHeroSection from "@/components/industries/industry-hero-section";
import IndustryHero from "@/components/21x/industry/industry-hero";
import IndustryLogos from "@/components/21x/industry/industry-logos";
import UseCasesSection from "@/components/21x/industry/use-cases-section";
import IndustryStory from "@/components/21x/industry/story";
import ResultsSection from "@/components/21x/home/results-section";
import ComplianceSection from "@/components/21x/home/compliance-section";
import ClosingCtaSection from "@/components/21x/home/cta-section";
import ConversationsSection from "@/components/21x/industry/conversations-section";
import { getIndustryBySlug, INDUSTRIES } from "@/data/industries";
import { getIndustryPage } from "@/data/industries-21x";
import "@/components/21x/industry/industry.css";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  // Only industries with their full page; the others stay unserved until they are built.
  return INDUSTRIES.filter(({ slug }) => getIndustryPage(slug)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (page)
    return {
      title: `21X for ${page.name} | ${page.hero.lines.join(" ")}`,
      description: page.hero.subtitle,
      keywords: page.keywords ? [...page.keywords] : undefined,
    };
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return { title: `${industry.name} | 21X`, description: industry.summary };
}

/** Shows every "21X" in a line of copy as the green 21X mark. */
function withMark(text: string) {
  return text.split("21X").map((part, index) => (
    <Fragment key={index}>
      {index > 0 ? <Mark21X className="text-[1.1em]" /> : null}
      {part}
    </Fragment>
  ));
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
      <IndustryMetrics slug={page.slug} />
      {/* Customer stories right under the metrics row, above the customer logos; real conversations follow the use cases. */}
      <ResultsSection title={page.results.title} firstIndustry={page.results.first} awardOnTop />
      <IndustryLogos industry={page} />
      <UseCasesSection industry={page} />
      <ConversationsSection industry={page} />
      <IndustryStory industry={page} />
      <ComplianceSection joined={false} />
      <ClosingCtaSection
        title={
          <>
            See what <Mark21X className="text-[1.1em] tracking-[-0.02em]" /> can do for your team
          </>
        }
        subtitle={withMark(page.cta.subtitle)}
      />
      <SiteFooter />
    </main>
  );
}
