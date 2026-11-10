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
import ReskinHero from "@/components/21x/reskin-hero";
import ReskinMotion from "@/components/21x/reskin-motion";
import { RESKIN_SCENES } from "@/components/21x/reskin-scenes";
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
      <div className="reskin-21x">
        <ReskinHero left={RESKIN_SCENES.left} right={RESKIN_SCENES.right}>
          <PricingHeroSection
            billing={billing}
            onBillingChange={setBilling}
            content={data?.hero ?? undefined}
          />
        </ReskinHero>
        <PricingComparisonCardsSection
          content={data?.comparison ?? undefined}
        />
        <PricingWhiteLabelSection content={data?.whiteLabel ?? undefined} />
        <div className="rk-dark rk-dark-slate">
          <PricingAddonSection content={data?.addon ?? undefined} />
        </div>
        <ActionCreditSection content={data?.actionCredits ?? undefined} />
        <PricingOnboardingSection content={data?.onboarding ?? undefined} />
        <ComparePlansSection content={data?.comparePlans ?? undefined} />
        <FaqSection content={data?.faq ?? undefined} />
        <PilotSection content={data?.pilot ?? undefined} />
      </div>
      <ReskinMotion />
      {footer}
    </main>
  );
}
