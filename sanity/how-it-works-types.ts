/**
 * Strict TypeScript types for the how-it-works-page GROQ projection.
 *
 * Keep these in sync with `howItWorksPageQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/sections/how-it-works/*`
 * + `studio-structurely/schemaTypes/howItWorksPage.ts`.
 */

import type {
  ImageWithAltContent,
  LinkButtonContent,
  MediaUrlContent,
  RichHeadingPart,
  SeoContent,
} from "./home-types";

export type LeadCaptureHeaderContent = {
  badge: string;
  headline: RichHeadingPart[];
};

export type LeadCaptureSourceItem = {
  label: string;
  icon: ImageWithAltContent | null;
};

export type LeadCaptureContent = {
  sources: LeadCaptureSourceItem[];
  closing: RichHeadingPart[];
};

export type HeroButtonsContent = {
  primaryCta: LinkButtonContent | null;
  secondaryCta: LinkButtonContent | null;
};

export type MultiChannelIconKey = "sms" | "email" | "voice" | "autoDialer";

export type MultiChannelItem = {
  label: string;
  iconKey: MultiChannelIconKey;
};

export type MultiChannelContent = {
  headline: RichHeadingPart[];
  chip: string;
  channels: MultiChannelItem[];
  footerLine: RichHeadingPart[];
};

export type StructuredConversationContent = {
  headline: RichHeadingPart[];
  tagline: string;
  checklist: string[];
  closing: string;
  riveSrc: MediaUrlContent | null;
};

export type IntelligentQualificationSignal = {
  label: string;
  icon: ImageWithAltContent | null;
};

export type IntelligentQualificationOption = {
  text: string;
};

export type IntelligentQualificationContent = {
  headline: RichHeadingPart[];
  chip: string;
  signals: IntelligentQualificationSignal[];
  chevronIcon: ImageWithAltContent | null;
  routingIntro: string;
  routingOptions: IntelligentQualificationOption[];
};

export type PersistentFollowUpRow = {
  text: string;
};

export type PersistentFollowUpContent = {
  headline: RichHeadingPart[];
  rightColumn: RichHeadingPart[];
  chip: string;
  timeline: PersistentFollowUpRow[];
  backgroundImage: ImageWithAltContent | null;
};

export type NoLeadsContent = {
  bannerText: string;
};

export type CrmSynchronizationStep = {
  label: string;
  icon: ImageWithAltContent | null;
};

export type CrmSynchronizationContent = {
  headline: RichHeadingPart[];
  chip: string;
  steps: CrmSynchronizationStep[];
  closingLines: string[];
};

export type HowItWorksPageData = {
  seo: SeoContent;
  leadCaptureHeader: LeadCaptureHeaderContent | null;
  leadCapture: LeadCaptureContent | null;
  heroButtons: HeroButtonsContent | null;
  multiChannel: MultiChannelContent | null;
  structuredConversation: StructuredConversationContent | null;
  intelligentQualification: IntelligentQualificationContent | null;
  persistentFollowUp: PersistentFollowUpContent | null;
  noLeads: NoLeadsContent | null;
  crmSynchronization: CrmSynchronizationContent | null;
};
