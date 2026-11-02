/**
 * Strict TypeScript types for the about-page GROQ projection.
 *
 * Keep these in sync with `aboutPageQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/sections/about/*`
 * + `studio-structurely/schemaTypes/aboutPage.ts`.
 */

import type {
  ImageWithAltContent,
  RichHeadingPart,
  RiveOrImageContent,
  SeoContent,
} from "./home-types";

export type AboutHeroContent = {
  headline: string;
  intro: string;
  bannerHighlight: RichHeadingPart[];
};

export type WhoWeAreContent = {
  badge: string;
  headline: RichHeadingPart[];
  paragraphs: string[];
  closingNote: RichHeadingPart[];
  logo: ImageWithAltContent | null;
  riveAsset: RiveOrImageContent | null;
};

export type WhatWeBelievePillar = {
  label: string;
};

export type WhatWeBelieveContent = {
  badge: string;
  headline: string;
  tabLabel: string;
  pillars: WhatWeBelievePillar[];
  closingBelief: RichHeadingPart[];
};

export type AboutProblemIconKey =
  | "leadsWait"
  | "followUpInconsistent"
  | "qualificationVaries"
  | "opportunitiesMissed";

export type AboutProblemItem = {
  label: string;
  iconKey: AboutProblemIconKey;
};

export type AboutProblemContent = {
  badge: string;
  headline: RichHeadingPart[];
  intro: string;
  bridge: string;
  problems: AboutProblemItem[];
  closing: RichHeadingPart[];
};

export type StructuredSystemItem = {
  label: string;
  icon: ImageWithAltContent | null;
};

export type StructuredSystemContent = {
  headline: RichHeadingPart[];
  intro: string;
  requiresChip: string;
  items: StructuredSystemItem[];
  closingParagraphs: string[];
};

export type ByTheNumbersStat = {
  label: string;
  value: string;
  sublabel: string;
};

export type ByTheNumbersContent = {
  headline: string;
  stats: ByTheNumbersStat[];
};

export type WhyItMattersContent = {
  headline: string;
  subtitle: string;
  bullets: string[];
  closingParagraphs: string[];
};

export type AboutPageData = {
  seo: SeoContent;
  hero: AboutHeroContent | null;
  whoWeAre: WhoWeAreContent | null;
  whatWeBelieve: WhatWeBelieveContent | null;
  problem: AboutProblemContent | null;
  structuredSystem: StructuredSystemContent | null;
  byTheNumbers: ByTheNumbersContent | null;
  whyItMatters: WhyItMattersContent | null;
};
