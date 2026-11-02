import type { Metadata } from "next";
import PricingPageClient from "@/components/pricing/pricing-page-client";
import Header from "@/components/_common/header";
import FooterSection from "@/components/_common/footer-section";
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
  // Header / Footer are async server components and can't be rendered inside
  // the `"use client"` PricingPageClient directly. Pre-render them here and
  // pass them down as slots.
  return (
    <PricingPageClient
      data={data}
      header={<Header />}
      footer={<FooterSection />}
    />
  );
}
