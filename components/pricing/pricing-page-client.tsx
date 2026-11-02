"use client";

import { useState, type ReactNode } from "react";
import PricingHeroSection, {
  type BillingCycle,
} from "@/components/pricing/pricing-hero-section";
import PricingComparisonCardsSection from "@/components/pricing/pricing-comparison-cards-section";
import PricingWhiteLabelSection from "@/components/pricing/pricing-white-label-section";
import PricingAddonSection from "@/components/pricing/pricing-addon-section";
import PricingOnboardingSection from "@/components/pricing/pricing-onboarding-section";
import ActionCreditSection from "@/components/pricing/action-credit-section";
import ComparePlansSection from "@/components/pricing/compare-plans-section";
import FaqSection from "@/components/pricing/faq-section";
import PilotSection from "@/components/pricing/pilot-section";
import Separator from "@/components/_ui/separator";
import type { PricingPageData } from "@/sanity/pricing-types";

export default function PricingPageClient({
  data,
  header,
  footer,
}: {
  data?: PricingPageData | null;
  // Header / Footer are async server components (they fetch the
  // `siteHeader` / `siteFooter` Sanity singletons). They are pre-rendered by
  // the parent server page and threaded in here as slots so this client
  // component can keep owning the `useState` billing toggle.
  header: ReactNode;
  footer: ReactNode;
}) {
  // Billing toggle is a UI mechanic (per the migration plan); kept in code.
  const [billing, setBilling] = useState<BillingCycle>("annual");

  return (
    <main className="min-h-screen max-w-full overflow-x-clip">
      {header}
      <PricingHeroSection
        billing={billing}
        onBillingChange={setBilling}
        content={data?.hero ?? undefined}
      />
      <Separator />
      <PricingComparisonCardsSection content={data?.comparison ?? undefined} />
      <Separator />
      <PricingWhiteLabelSection content={data?.whiteLabel ?? undefined} />
      <Separator />
      <PricingAddonSection content={data?.addon ?? undefined} />
      <Separator />
      <ActionCreditSection content={data?.actionCredits ?? undefined} />
      <Separator />
      <PricingOnboardingSection content={data?.onboarding ?? undefined} />
      <ComparePlansSection content={data?.comparePlans ?? undefined} />
      <Separator />
      <FaqSection content={data?.faq ?? undefined} />
      <PilotSection content={data?.pilot ?? undefined} />
      {footer}
    </main>
  );
}
