import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import IndustryMetrics from "@/components/21x/industry/industry-metrics";
import SiteHeader from "@/components/21x/site-header";
import SiteFooter from "@/components/21x/site-footer";
import { Mark21X } from "@/components/21x/ui";
import IndustryHero from "@/components/21x/industry/industry-hero";
import IndustryLogos from "@/components/21x/industry/industry-logos";
import UseCasesSection from "@/components/21x/industry/use-cases-section";
import IndustryStory from "@/components/21x/industry/story";
import ResultsSection from "@/components/21x/home/results-section";
import ConversationsSection from "@/components/21x/industry/conversations-section";
import ComplianceSection from "@/components/21x/home/compliance-section";
import ClosingCtaSection from "@/components/21x/home/cta-section";
import { getIndustryPage, INDUSTRY_PAGES } from "@/data/industries-21x";
import { getIndustryPath, getIndustrySlugFromPath } from "@/data/industries";
import "@/components/21x/industry/industry.css";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

/** The route segment is the page address ("private-aviation"); the industry data is keyed by "aviation". */
export function generateStaticParams() {
  return INDUSTRY_PAGES.map(({ slug }) => ({ slug: getIndustryPath(slug) }));
}

const pageFor = (path: string) => {
  const slug = getIndustrySlugFromPath(path);
  return slug ? getIndustryPage(slug) : undefined;
};

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = pageFor(slug);
  if (!industry) return {};
  return {
    title: `21X for ${industry.name} | ${industry.hero.lines.join(" ")}`,
    description: industry.hero.subtitle,
    keywords: industry.keywords ? [...industry.keywords] : undefined,
  };
}

/** Shows every "21X" in a line of copy as the green 21X mark. */
function withMark(text: string, markClassName = "text-[1.1em]") {
  return text.split("21X").map((part, index) => (
    <Fragment key={index}>
      {index > 0 ? <Mark21X className={markClassName} /> : null}
      {part}
    </Fragment>
  ));
}

/** One page per industry, built from the homepage template (final design V8). */
export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = pageFor(slug);
  if (!industry) notFound();

  return (
    <main className="design-21x max-w-full overflow-x-clip">
      <SiteHeader />
      <IndustryHero industry={industry} />
      {/* Without the logo section the metrics row turns white, so it does not run into the grey use cases. */}
      <IndustryMetrics slug={industry.slug} tone={industry.customers.hidden ? "white" : "gray"} />
      {/* Customer stories right under the metrics row, above the customer logos; real conversations follow the use cases. */}
      <ResultsSection title={industry.results.title} firstIndustry={industry.results.first} awardOnTop />
      {industry.customers.hidden ? null : <IndustryLogos industry={industry} />}
      <UseCasesSection industry={industry} />
      {industry.conversations.hidden ? null : <ConversationsSection industry={industry} />}
      <IndustryStory industry={industry} />
      <ComplianceSection joined={false} title={industry.security?.title} />
      <ClosingCtaSection
        title={
          industry.cta.title ? (
            withMark(industry.cta.title, "text-[1.1em] tracking-[-0.02em]")
          ) : (
            <>
              See what <Mark21X className="text-[1.1em] tracking-[-0.02em]" /> can do for your team
            </>
          )
        }
        subtitle={withMark(industry.cta.subtitle)}
      />
      <SiteFooter />
    </main>
  );
}
