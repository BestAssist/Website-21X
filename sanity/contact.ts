/**
 * Server-side fetchers for the Contact Page singleton.
 *
 * Mirrors the pattern set by `sanity/home.ts`:
 *  - GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 *  - When Sanity is unavailable or the singleton hasn't been seeded yet, both
 *    fetchers return `null` so each section component falls back to its
 *    hardcoded `DEFAULT_*` content.
 */

import { client } from "./client";
import { contactPageQuery, contactPageSeoQuery } from "./queries";
import type { ContactPageData } from "./contact-types";
import type { SeoContent } from "./home-types";

const REVALIDATE_SECONDS = 60;

export async function getContactPage(): Promise<ContactPageData | null> {
  try {
    const data = await client.fetch<ContactPageData | null>(
      contactPageQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getContactPage failed:", err);
    return null;
  }
}

export async function getContactPageSeo(): Promise<SeoContent | null> {
  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      contactPageSeoQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getContactPageSeo failed:", err);
    return null;
  }
}
