/**
 * Strict TypeScript types for the pricing-page GROQ projection.
 *
 * Keep these in sync with `pricingPageQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/sections/pricing/*`
 * + `studio-structurely/schemaTypes/pricingPage.ts`.
 */

import type {
  LinkButtonContent,
  MediaUrlContent,
  RichHeadingPart,
  SeoContent,
} from "./home-types";

export type PricingHeroContent = {
  badge: string;
  headline: RichHeadingPart[];
  subcopyDesktop: string;
  subcopyMobile: string;
  middleChip: string;
  bullets: string[];
};

export type PricingPlan = {
  name: string;
  badge: string;
  description: string;
  featuresLabel: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
};

export type PricingComparisonContent = {
  plans: PricingPlan[];
};

export type PricingWhiteLabelContent = {
  headline: string;
  body: string;
  bullets: string[];
  outlineCtaLabel: string;
  outlineCtaHref: string;
  accentBarText: string;
  accentBarHref: string;
};

export type PricingAddonIconKey =
  | "toggleAiHuman"
  | "dialThousands"
  | "salesforceIntegration"
  | "liveTransfer"
  | "amd"
  | "biReporting";

export type PricingAddonFeature = {
  title: string;
  description: string;
  iconKey: PricingAddonIconKey;
};

export type PricingAddonCaption = {
  mode: "human" | "ai";
  text: string;
};

export type PricingAddonContent = {
  badge: string;
  headline: RichHeadingPart[];
  paragraphs: string[];
  ctaLabel: string;
  humanLabel: string;
  aiLabel: string;
  dynamicCaptions: PricingAddonCaption[];
  features: PricingAddonFeature[];
};

export type ActionCreditIconKey = "sms" | "phoneOutgoing" | "mail";

export type ActionCreditRow = {
  topLabel: string;
  label: string;
  subLabel: string;
  iconKey: ActionCreditIconKey;
};

export type ActionCreditContent = {
  badge: string;
  headline: RichHeadingPart[];
  intro: string;
  creditRows: ActionCreditRow[];
  footerNote: string;
};

export type OnboardingIconKey =
  | "platformSetup"
  | "verticalAgents"
  | "dedicatedAm"
  | "localNumbers";

export type OnboardingFeature = {
  title: string;
  description: string;
  iconKey: OnboardingIconKey;
};

export type OnboardingFeatureRow = {
  left: OnboardingFeature;
  right: OnboardingFeature;
};

export type PricingOnboardingContent = {
  badge: string;
  headline: string;
  paragraphs: string[];
  ctaLabel: string;
  featureRows: OnboardingFeatureRow[];
};

export type ComparePlansRow = {
  label: string;
  values: string[];
};

export type ComparePlansContent = {
  headline: string;
  columnHeaders: string[];
  rows: ComparePlansRow[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqContent = {
  headline: string;
  subtitle: string;
  defaultOpenIndex: number | null;
  items: FaqItem[];
};

export type PilotContent = {
  badge: string;
  headline: RichHeadingPart[];
  primaryCta: LinkButtonContent | null;
  secondaryCta: LinkButtonContent | null;
  supportLine: string;
  riveSrc: MediaUrlContent | null;
};

export type PricingPageData = {
  seo: SeoContent;
  hero: PricingHeroContent | null;
  comparison: PricingComparisonContent | null;
  whiteLabel: PricingWhiteLabelContent | null;
  addon: PricingAddonContent | null;
  actionCredits: ActionCreditContent | null;
  onboarding: PricingOnboardingContent | null;
  comparePlans: ComparePlansContent | null;
  faq: FaqContent | null;
  pilot: PilotContent | null;
};
