import "@/components/_common/form.css";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType, ReactNode } from "react";
import Header from "@/components/_common/header";
import CtaSection from "@/components/_common/cta-section";
import FooterSection from "@/components/_common/footer-section";
import HeroSection from "@/components/overview/hero-section";
import LiveDemoSection from "@/components/home/live-demo-section";
import HeroAnimationSection from "@/components/overview/hero-animation-section";
import TrustedLogosSection from "@/components/overview/trusted-logos-section";
import AutomateVideoSection from "@/components/overview/automate-video-section";
import StatsSection from "@/components/overview/stats-section";
import OverviewProblemSection from "@/components/overview/problem-section";
import CrmLogosSection from "@/components/overview/crm-logos-section";
import AiFeaturesSection from "@/components/overview/ai-features-section";
import HowItWorksSection from "@/components/overview/how-it-works-section";
import SmartOutreachSection from "@/components/overview/smart-outreach-section";
import UseCasesSection from "@/components/overview/use-cases-section";
import IndustrySelectorSection from "@/components/use-cases/industry-selector-section";
import AboutHeroSection from "@/components/about/hero-section";
import WhoWeAreSection from "@/components/about/who-we-are-section";
import WhatWeBelieveSection from "@/components/about/what-we-believe-section";
import AboutProblemSection from "@/components/about/problem-section";
import StructuredSystemSection from "@/components/about/structured-system-section";
import ByTheNumbersSection from "@/components/about/by-the-numbers-section";
import WhyItMattersSection from "@/components/about/why-it-matters-section";
import LeadCaptureHeader from "@/components/how-it-works/lead-capture-header";
import LeadCaptureSection from "@/components/how-it-works/lead-capture-section";
import HeroButtons from "@/components/how-it-works/hero-buttons";
import MultiChannelSection from "@/components/how-it-works/multi-channel-section";
import StructuredConversationSection from "@/components/how-it-works/structured-conversation-section";
import IntelligentQualificationSection from "@/components/how-it-works/intelligent-qualification-section";
import PersistentFollowUpSection from "@/components/how-it-works/persistent-follow-up-section";
import NoLeadsSection from "@/components/how-it-works/no-leads-section";
import CrmSynchronizationSection from "@/components/how-it-works/crm-synchronization-section";
import UseCasesHeroSection from "@/components/use-cases/hero-section";
import LeadEnvironmentsSection from "@/components/use-cases/lead-environments-section";
import TryContactSection from "@/components/partners/contact-section";
import ContactHeaderSection from "@/components/contact/contact-section";
import { HubSpotFormEmbed } from "@/components/_common/hubspot-form-embed";
import PricingHeroSection from "@/components/pricing/pricing-hero-section";
import PricingComparisonCardsSection from "@/components/pricing/pricing-comparison-cards-section";
import PricingWhiteLabelSection from "@/components/pricing/pricing-white-label-section";
import PricingAddonSection from "@/components/pricing/pricing-addon-section";
import ActionCreditSection from "@/components/pricing/action-credit-section";
import PricingOnboardingSection from "@/components/pricing/pricing-onboarding-section";
import ComparePlansSection from "@/components/pricing/compare-plans-section";
import FaqSection from "@/components/pricing/faq-section";
import PilotSection from "@/components/pricing/pilot-section";
import {
  getPageBySlug,
  getPageSeoBySlug,
  getPageStaticParams,
} from "@/sanity/page";
import type { PageSection, PageSectionType } from "@/sanity/page-types";

const DEFAULT_METADATA = {
  title: "Structurely",
  description:
    "AI-powered lead engagement and qualification for mortgage and real estate teams.",
} as const;

type PageParams = {
  params: Promise<{ slug: string }>;
};

type SectionRenderer = (section: PageSection) => ReactNode;

function withContent<TContent>(
  Component: ComponentType<{ content?: TContent | null }>,
): SectionRenderer {
  return function renderSection(section) {
    return <Component content={section as unknown as TContent} />;
  };
}

/**
 * Sanity “Contact Sales Form” block: same HubSpot sales embed as
 * `ContactHeaderSection` (`HubSpotFormEmbed` `variant="contactHeader"`),
 * for pages that already use Try Contact above and only need the sales form rail.
 */
function ContactSalesFormSectionWrapper({ formName }: { formName?: string }) {
  return (
    <section className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-t border-[#E5E7EB]">
          <div className="flex flex-col items-center gap-8 px-6 py-10 md:px-24 md:py-16">
            <HubSpotFormEmbed
              variant="contactHeader"
              className="flex w-full max-w-[34.5em] flex-col items-center"
              ariaLabel={formName}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const sectionRegistry: Record<PageSectionType, SectionRenderer> = {
  heroSection: withContent(HeroSection),
  liveDemoSection: withContent(LiveDemoSection),
  heroAnimationSection: withContent(HeroAnimationSection),
  trustedLogosSection: withContent(TrustedLogosSection),
  automateVideoSection: withContent(AutomateVideoSection),
  statsSection: withContent(StatsSection),
  problemSection: withContent(OverviewProblemSection),
  crmLogosSection: withContent(CrmLogosSection),
  aiFeaturesSection: withContent(AiFeaturesSection),
  howItWorksSection: withContent(HowItWorksSection),
  smartOutreachSection: withContent(SmartOutreachSection),
  industrySelector: withContent(IndustrySelectorSection),
  useCasesSection: withContent(UseCasesSection),
  aboutHeroSection: withContent(AboutHeroSection),
  whoWeAreSection: withContent(WhoWeAreSection),
  whatWeBelieveSection: withContent(WhatWeBelieveSection),
  aboutProblemSection: withContent(AboutProblemSection),
  structuredSystemSection: withContent(StructuredSystemSection),
  byTheNumbersSection: withContent(ByTheNumbersSection),
  whyItMattersSection: withContent(WhyItMattersSection),
  leadCaptureHeaderSection: withContent(LeadCaptureHeader),
  leadCaptureSection: withContent(LeadCaptureSection),
  heroButtonsSection: withContent(HeroButtons),
  multiChannelSection: withContent(MultiChannelSection),
  structuredConversationSection: withContent(StructuredConversationSection),
  intelligentQualificationSection: withContent(IntelligentQualificationSection),
  persistentFollowUpSection: withContent(PersistentFollowUpSection),
  noLeadsSection: withContent(NoLeadsSection),
  crmSynchronizationSection: withContent(CrmSynchronizationSection),
  useCasesHeroSection: withContent(UseCasesHeroSection),
  leadEnvironmentsSection: withContent(LeadEnvironmentsSection),
  tryContactSection: (section) => {
    if (section._type !== "tryContactSection") return null;
    return (
      <TryContactSection
        embedMode
        content={{
          formName: section.formName,
          formLoadErrorMessage: section.formLoadErrorMessage,
        }}
      />
    );
  },
  contactHeaderSection: withContent(ContactHeaderSection),
  contactSalesFormSection: (section) => {
    if (section._type !== "contactSalesFormSection") return null;
    return <ContactSalesFormSectionWrapper formName={section.formName} />;
  },
  pricingHeroSection: withContent(PricingHeroSection),
  pricingComparisonSection: withContent(PricingComparisonCardsSection),
  pricingWhiteLabelSection: withContent(PricingWhiteLabelSection),
  pricingAddonSection: withContent(PricingAddonSection),
  actionCreditSection: withContent(ActionCreditSection),
  pricingOnboardingSection: withContent(PricingOnboardingSection),
  comparePlansSection: withContent(ComparePlansSection),
  faqSection: withContent(FaqSection),
  pilotSection: withContent(PilotSection),
};

export async function generateStaticParams() {
  return getPageStaticParams();
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const seo = await getPageSeoBySlug(slug);

  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function SanityPage({ params }: PageParams) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const sections = page.sections ?? [];

  return (
    <main className="min-h-screen max-w-full overflow-x-clip">
      <Header />
      {sections.map((section, index) => (
        <div key={section._key ?? `${section._type}-${index}`}>
          {sectionRegistry[section._type](section)}
        </div>
      ))}
      {sections.length > 0 ? <CtaSection /> : null}
      <FooterSection />
    </main>
  );
}
