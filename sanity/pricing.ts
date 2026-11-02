/**
 * Server-side fetchers for the Pricing Page singleton.
 *
 * Mirrors the pattern set by `sanity/home.ts`:
 *  - GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 *  - When Sanity is unavailable or the singleton hasn't been seeded yet, both
 *    fetchers return `null` so each section component falls back to its
 *    hardcoded `DEFAULT_*` content.
 */

import { client } from "./client";
import { pricingPageQuery, pricingPageSeoQuery } from "./queries";
import type { PricingPageData } from "./pricing-types";
import type { SeoContent } from "./home-types";

const REVALIDATE_SECONDS = 60;

export async function getPricingPage(): Promise<PricingPageData | null> {
  try {
    const data = await client.fetch<PricingPageData | null>(
      pricingPageQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getPricingPage failed:", err);
    return null;
  }
}

export async function getPricingPageSeo(): Promise<SeoContent | null> {
  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      pricingPageSeoQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getPricingPageSeo failed:", err);
    return null;
  }
}
