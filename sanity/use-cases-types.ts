/**
 * Strict TypeScript types for the use-cases-page GROQ projection.
 *
 * Keep these in sync with `useCasesPageQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/sections/use-cases/*`
 * + `studio-structurely/schemaTypes/useCasesPage.ts`.
 */

import type {
  IndustrySelectorContent,
  RichHeadingPart,
  SeoContent,
  TrustedLogosContent,
} from "./home-types";

export type UseCasesHeroContent = {
  badge: string;
  headline: string;
  body: RichHeadingPart[];
};

export type LeadEnvironmentsContent = {
  trustedLogos: TrustedLogosContent | null;
  bannerCtaLabel: string;
  bannerCtaHref: string;
};

export type UseCasesPageData = {
  seo: SeoContent;
  hero: UseCasesHeroContent | null;
  industrySelector: IndustrySelectorContent | null;
  leadEnvironments: LeadEnvironmentsContent | null;
};
