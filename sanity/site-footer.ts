/**
 * Server-side fetcher for the site Footer singleton.
 *
 * GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 * Returns `null` when the singleton hasn't been seeded yet, so
 * `<FooterSection />` can fall back to its hardcoded defaults.
 */

import { client } from "./client";
import { siteFooterQuery } from "./queries";
import type { SiteFooterContent } from "./site-footer-types";

const REVALIDATE_SECONDS = 60;

export async function getSiteFooter(): Promise<SiteFooterContent | null> {
  try {
    const data = await client.fetch<SiteFooterContent | null>(
      siteFooterQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getSiteFooter failed:", err);
    return null;
  }
}
