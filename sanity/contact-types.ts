/**
 * Strict TypeScript types for the contact-page GROQ projection.
 *
 * Keep these in sync with `contactPageQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/sections/contact/*`
 * + `studio-structurely/schemaTypes/contactPage.ts`.
 */

import type {
  RichHeadingPart,
  SeoContent,
  TrustedLogosContent,
} from "./home-types";

export type ContactHeaderContent = {
  badge: string;
  headline: RichHeadingPart[];
  formLoadErrorMessage: string;
};

export type ContactPageData = {
  seo: SeoContent;
  contact: ContactHeaderContent | null;
  trustedLogos: TrustedLogosContent | null;
};
