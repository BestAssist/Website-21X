/**
 * Strict TypeScript types for the `siteFooter` singleton's GROQ projection.
 *
 * Keep these in sync with `siteFooterQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/siteFooter.ts`.
 */

import type { ImageWithAltContent } from "./home-types";
import type { SiteNavLink } from "./site-header-types";

export type SiteFooterContactBlock = {
  title: string;
  body: string;
  href: string | null;
};

export type SiteFooterContent = {
  logo: ImageWithAltContent | null;
  logoHref: string;
  contactBlocks: SiteFooterContactBlock[];
  primaryNavLinks: SiteNavLink[];
  accountLinks: SiteNavLink[];
  copyright: string;
};
