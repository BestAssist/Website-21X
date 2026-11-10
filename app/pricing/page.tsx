import type { Metadata } from "next";
import PricingPageClient from "@/components/pricing/pricing-page-client";
import { ReskinFooter, ReskinHeader } from "@/components/21x/reskin-layout";
import { getPricingPage, getPricingPageSeo } from "@/sanity/pricing";

const DEFAULT_METADATA = {
  title: "Pricing - Structurely",
  description:
    "Explore Structurely pricing plans for AI-powered lead qualification, outreach, and follow-up workflows.",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPricingPageSeo();
  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function PricingPage() {
  const data = await getPricingPage();
  // The 21X header and footer are rendered here and passed down as slots, so the
  // `"use client"` PricingPageClient can keep owning the billing toggle.
  return (
    <PricingPageClient
      data={data}
      header={<ReskinHeader />}
      footer={<ReskinFooter />}
    />
  );
}
