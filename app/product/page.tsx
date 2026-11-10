import type { Metadata } from "next";
import ReskinLayout from "@/components/21x/reskin-layout";
import HiwHero from "@/components/21x/how-it-works/hiw-hero";
import { HiwCapture, HiwSteps } from "@/components/21x/how-it-works/hiw-steps";
import HiwChannels from "@/components/21x/how-it-works/hiw-channels";
import HiwDecide from "@/components/21x/how-it-works/hiw-decide";
import HiwAct from "@/components/21x/how-it-works/hiw-act";
import HiwGuardrails from "@/components/21x/how-it-works/hiw-guardrails";
import ComplianceSection from "@/components/21x/home/compliance-section";
import BuildSection from "@/components/21x/home/build-section";
import { PRODUCT_CTA, PRODUCT_HERO } from "@/data/product-21x";
import { getHowItWorksPage } from "@/sanity/how-it-works";

export const metadata: Metadata = {
  title: "Product | 21X: put any lead to work",
  description: PRODUCT_HERO.subtitle,
};

/**
 * The Product page (formerly How it Works, Khalid 11/09), in the V12 design: the lead flow into
 * 21X, the four steps, then each step in turn (capture, converse, decide on navy, engage and
 * sync), the guardrails, security, the homepage's Two ways to build, and the closing call to
 * action. The buttons still come from Sanity; the rest of the copy lives in data/product-21x.ts.
 */
export default async function ProductPage() {
  const page = await getHowItWorksPage();

  return (
    <ReskinLayout
      closingCta={{
        title: (
          <>
            {PRODUCT_CTA.title.start}
            <span className="text-brand font-bold">
              {PRODUCT_CTA.title.mark}
            </span>
            {PRODUCT_CTA.title.end}
          </>
        ),
        subtitle: PRODUCT_CTA.subtitle,
      }}
    >
      <HiwHero buttons={page?.heroButtons} />
      <HiwSteps />
      <HiwCapture />
      <HiwChannels />
      <div className="rk-dark rk-dark-route">
        <HiwDecide />
      </div>
      <HiwAct />
      <HiwGuardrails />
      <div className="design-21x rk-flush">
        <ComplianceSection joined={false} />
      </div>
      <div className="design-21x rk-flush">
        <BuildSection />
      </div>
    </ReskinLayout>
  );
}
