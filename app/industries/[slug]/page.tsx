import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/21x/site-header";
import SiteFooter from "@/components/21x/site-footer";
import IndustryHeroSection from "@/components/industries/industry-hero-section";
import { getIndustryBySlug, INDUSTRIES } from "@/data/industries";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return {
    title: `${industry.name} | 21X`,
    description: industry.summary,
  };
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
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
