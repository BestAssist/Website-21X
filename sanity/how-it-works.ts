/**
 * Server-side fetchers for the How-It-Works Page singleton.
 *
 * Mirrors the pattern set by `sanity/home.ts`:
 *  - GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 *  - When Sanity is unavailable or the singleton hasn't been seeded yet, both
 *    fetchers return `null` so each section component falls back to its
 *    hardcoded `DEFAULT_*` content.
 */

import { client } from "./client";
import { howItWorksPageQuery, howItWorksPageSeoQuery } from "./queries";
import type { HowItWorksPageData } from "./how-it-works-types";
import type { SeoContent } from "./home-types";

const REVALIDATE_SECONDS = 60;

export async function getHowItWorksPage(): Promise<HowItWorksPageData | null> {
  try {
    const data = await client.fetch<HowItWorksPageData | null>(
      howItWorksPageQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getHowItWorksPage failed:", err);
    return null;
  }
}

export async function getHowItWorksPageSeo(): Promise<SeoContent | null> {
  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      howItWorksPageSeoQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getHowItWorksPageSeo failed:", err);
    return null;
  }
}
