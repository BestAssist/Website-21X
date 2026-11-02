import { client } from "./client";
import {
  pageBySlugQuery,
  pageSeoBySlugQuery,
  pageSlugsQuery,
} from "./queries";
import type { SeoContent } from "./home-types";
import type { PageData, PageSlugParam } from "./page-types";

const REVALIDATE_SECONDS = 60;

export const RESERVED_PAGE_SLUGS = [
  "about",
  "pricing",
  "how-it-works",
  "use-cases",
  "try",
  "contact",
  "news",
  "partners",
  "email-ai",
  "appointment",
  "overview",
  "help-center",
  "industries",
  "privacy-policy",
  "sms-terms",
  "subscription-agreement",
  "terms-of-use",
  "api",
  "studio",
] as const;

const reservedPageSlugSet = new Set<string>(RESERVED_PAGE_SLUGS);

export function isReservedPageSlug(slug: string): boolean {
  return reservedPageSlugSet.has(slug);
}

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  if (isReservedPageSlug(slug)) return null;

  try {
    const data = await client.fetch<PageData | null>(
      pageBySlugQuery,
      { slug, reservedSlugs: RESERVED_PAGE_SLUGS },
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getPageBySlug failed:", err);
    return null;
  }
}

export async function getPageSeoBySlug(slug: string): Promise<SeoContent | null> {
  if (isReservedPageSlug(slug)) return null;

  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      pageSeoBySlugQuery,
      { slug, reservedSlugs: RESERVED_PAGE_SLUGS },
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getPageSeoBySlug failed:", err);
    return null;
  }
}

export async function getPageStaticParams(): Promise<PageSlugParam[]> {
  try {
    const slugs = await client.fetch<PageSlugParam[]>(
      pageSlugsQuery,
      { reservedSlugs: RESERVED_PAGE_SLUGS },
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return slugs.filter(({ slug }) => !isReservedPageSlug(slug));
  } catch (err) {
    console.error("[sanity] getPageStaticParams failed:", err);
    return [];
  }
}
