/**
 * Server-side fetchers for the About Page singleton.
 *
 * Mirrors the pattern set by `sanity/home.ts`:
 *  - GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 *  - When Sanity is unavailable or the singleton hasn't been seeded yet, both
 *    fetchers return `null` so each section component falls back to its
 *    hardcoded `DEFAULT_*` content.
 */

import { client } from "./client";
import { aboutPageQuery, aboutPageSeoQuery } from "./queries";
import type { AboutPageData } from "./about-types";
import type { SeoContent } from "./home-types";

const REVALIDATE_SECONDS = 60;

export async function getAboutPage(): Promise<AboutPageData | null> {
  try {
    const data = await client.fetch<AboutPageData | null>(
      aboutPageQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getAboutPage failed:", err);
    return null;
  }
}

export async function getAboutPageSeo(): Promise<SeoContent | null> {
  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      aboutPageSeoQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getAboutPageSeo failed:", err);
    return null;
  }
}
