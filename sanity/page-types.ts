import type {
  AiFeaturesContent,
  AutomateVideoContent,
  CrmLogosContent,
  HeroAnimationContent,
  HeroContent,
  HowItWorksContent,
  IndustrySelectorContent,
  LiveDemoContent,
  ProblemContent,
  SeoContent,
  SmartOutreachContent,
  StatsContent,
  TrustedLogosContent,
  UseCasesContent,
} from "./home-types";
import type {
  AboutHeroContent,
  AboutProblemContent,
  ByTheNumbersContent,
  StructuredSystemContent,
  WhatWeBelieveContent,
  WhoWeAreContent,
  WhyItMattersContent,
} from "./about-types";
import type {
  CrmSynchronizationContent,
  HeroButtonsContent,
  IntelligentQualificationContent,
  LeadCaptureContent,
  LeadCaptureHeaderContent,
  MultiChannelContent,
  NoLeadsContent,
  PersistentFollowUpContent,
  StructuredConversationContent,
} from "./how-it-works-types";
import type {
  LeadEnvironmentsContent,
  UseCasesHeroContent,
} from "./use-cases-types";
import type { ContactHeaderContent } from "./contact-types";
import type {
  ActionCreditContent,
  ComparePlansContent,
  FaqContent,
  PilotContent,
  PricingAddonContent,
  PricingComparisonContent,
  PricingHeroContent,
  PricingOnboardingContent,
  PricingWhiteLabelContent,
} from "./pricing-types";

type SectionBase<TType extends string> = {
  _key?: string;
  _type: TType;
};

export type PageSection =
  | (SectionBase<"heroSection"> & HeroContent)
  | (SectionBase<"liveDemoSection"> & LiveDemoContent)
  | (SectionBase<"heroAnimationSection"> & HeroAnimationContent)
  | (SectionBase<"trustedLogosSection"> & TrustedLogosContent)
  | (SectionBase<"automateVideoSection"> & AutomateVideoContent)
  | (SectionBase<"statsSection"> & StatsContent)
  | (SectionBase<"problemSection"> & ProblemContent)
  | (SectionBase<"crmLogosSection"> & CrmLogosContent)
  | (SectionBase<"aiFeaturesSection"> & AiFeaturesContent)
  | (SectionBase<"howItWorksSection"> & HowItWorksContent)
  | (SectionBase<"smartOutreachSection"> & SmartOutreachContent)
  | (SectionBase<"industrySelector"> & IndustrySelectorContent)
  | (SectionBase<"useCasesSection"> & UseCasesContent)
  | (SectionBase<"aboutHeroSection"> & AboutHeroContent)
  | (SectionBase<"whoWeAreSection"> & WhoWeAreContent)
  | (SectionBase<"whatWeBelieveSection"> & WhatWeBelieveContent)
  | (SectionBase<"aboutProblemSection"> & AboutProblemContent)
  | (SectionBase<"structuredSystemSection"> & StructuredSystemContent)
  | (SectionBase<"byTheNumbersSection"> & ByTheNumbersContent)
  | (SectionBase<"whyItMattersSection"> & WhyItMattersContent)
  | (SectionBase<"leadCaptureHeaderSection"> & LeadCaptureHeaderContent)
  | (SectionBase<"leadCaptureSection"> & LeadCaptureContent)
  | (SectionBase<"heroButtonsSection"> & HeroButtonsContent)
  | (SectionBase<"multiChannelSection"> & MultiChannelContent)
  | (SectionBase<"structuredConversationSection"> & StructuredConversationContent)
  | (SectionBase<"intelligentQualificationSection"> & IntelligentQualificationContent)
  | (SectionBase<"persistentFollowUpSection"> & PersistentFollowUpContent)
  | (SectionBase<"noLeadsSection"> & NoLeadsContent)
  | (SectionBase<"crmSynchronizationSection"> & CrmSynchronizationContent)
  | (SectionBase<"useCasesHeroSection"> & UseCasesHeroContent)
  | (SectionBase<"leadEnvironmentsSection"> & LeadEnvironmentsContent)
  | (SectionBase<"tryContactSection"> & {
      formName?: string;
      formLoadErrorMessage?: string;
    })
  | (SectionBase<"contactHeaderSection"> & ContactHeaderContent)
  | (SectionBase<"contactSalesFormSection"> & {formName?: string})
  | (SectionBase<"pricingHeroSection"> & PricingHeroContent)
  | (SectionBase<"pricingComparisonSection"> & PricingComparisonContent)
  | (SectionBase<"pricingWhiteLabelSection"> & PricingWhiteLabelContent)
  | (SectionBase<"pricingAddonSection"> & PricingAddonContent)
  | (SectionBase<"actionCreditSection"> & ActionCreditContent)
  | (SectionBase<"pricingOnboardingSection"> & PricingOnboardingContent)
  | (SectionBase<"comparePlansSection"> & ComparePlansContent)
  | (SectionBase<"faqSection"> & FaqContent)
  | (SectionBase<"pilotSection"> & PilotContent);

export type PageSectionType = PageSection["_type"];

export type PageData = {
  _id: string;
  title: string | null;
  slug: string;
  seo: SeoContent | null;
  sections: PageSection[];
};

export type PageSlugParam = {
  slug: string;
};
