/**
 * Server-side fetchers for the Try Page singleton.
 *
 * Mirrors the pattern set by `sanity/home.ts`:
 *  - GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 *  - When Sanity is unavailable or the singleton hasn't been seeded yet, both
 *    fetchers return `null` so each section component falls back to its
 *    hardcoded `DEFAULT_*` content.
 */

import { client } from "./client";
import { tryPageQuery, tryPageSeoQuery } from "./queries";
import type { TryPageData } from "./try-types";
import type { SeoContent } from "./home-types";

const REVALIDATE_SECONDS = 60;

export async function getTryPage(): Promise<TryPageData | null> {
  try {
    const data = await client.fetch<TryPageData | null>(
      tryPageQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getTryPage failed:", err);
    return null;
  }
}

export async function getTryPageSeo(): Promise<SeoContent | null> {
  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      tryPageSeoQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getTryPageSeo failed:", err);
    return null;
  }
}
