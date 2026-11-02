/**
 * Strict TypeScript types for the try-page GROQ projection.
 *
 * Keep these in sync with `tryPageQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/sections/try/*`
 * (`tryPageContactSection` on the try singleton, `tryContactSection` on generic
 * pages) + `studio-structurely/schemaTypes/tryPage.ts`.
 */

import type {
  RichHeadingPart,
  SeoContent,
  TrustedLogosContent,
} from "./home-types";

export type TryContactContent = {
  badge: string;
  headline: RichHeadingPart[];
  step1Title: string;
  step1Body: string;
  step2Title: string;
  step2Body: string;
  formLoadErrorMessage: string;
  /** Generic-page try slot only — optional accessible name for the HubSpot embed. */
  formName?: string;
};

/** Minimal fields projected for `tryContactSection` on generic `page` documents. */
export type TryContactPageSlotContent = Partial<
  Pick<TryContactContent, "formName" | "formLoadErrorMessage">
>;

export type TryPageData = {
  seo: SeoContent;
  contact: TryContactContent | null;
  trustedLogos: TrustedLogosContent | null;
};
