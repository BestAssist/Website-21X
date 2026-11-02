/**
 * Server-side fetcher for the site Header singleton.
 *
 * Mirrors the pattern set by `sanity/home.ts`:
 *  - GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 *  - When Sanity is unavailable or the singleton hasn't been seeded yet, the
 *    fetcher returns `null` and `<Header />` falls back to its hardcoded
 *    defaults.
 */

import { client } from "./client";
import { siteHeaderQuery } from "./queries";
import type { SiteHeaderContent } from "./site-header-types";

const REVALIDATE_SECONDS = 60;

export async function getSiteHeader(): Promise<SiteHeaderContent | null> {
  try {
    const data = await client.fetch<SiteHeaderContent | null>(
      siteHeaderQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getSiteHeader failed:", err);
    return null;
  }
}
