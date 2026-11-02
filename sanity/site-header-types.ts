/**
 * Strict TypeScript types for the `siteHeader` singleton's GROQ projection.
 *
 * Keep these in sync with `siteHeaderQuery` in `sanity/queries.ts` and the
 * matching Studio schema in `studio-structurely/schemaTypes/siteHeader.ts`.
 */

import type { ImageWithAltContent } from "./home-types";

export type SiteNavLink = {
  label: string;
  href: string;
  external: boolean;
};

export type SiteHeaderCompanyMenu = {
  label: string;
  links: SiteNavLink[];
};

export type SiteHeaderContent = {
  logo: ImageWithAltContent | null;
  logoHref: string;
  navLinks: SiteNavLink[];
  companyMenu: SiteHeaderCompanyMenu | null;
  contactSalesLink: SiteNavLink | null;
  loginLink: SiteNavLink | null;
  tryAiCta: SiteNavLink | null;
};
