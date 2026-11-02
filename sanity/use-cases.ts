/**
 * Server-side fetchers for the Use-Cases Page singleton.
 *
 * Mirrors the pattern set by `sanity/home.ts`:
 *  - GROQ + `next: { revalidate: 60 }` for fresh-but-cached editorial content.
 *  - When Sanity is unavailable or the singleton hasn't been seeded yet, both
 *    fetchers return `null` so each section component falls back to its
 *    hardcoded `DEFAULT_*` content.
 */

import { client } from "./client";
import { useCasesPageQuery, useCasesPageSeoQuery } from "./queries";
import type { UseCasesPageData } from "./use-cases-types";
import type { SeoContent } from "./home-types";

const REVALIDATE_SECONDS = 60;

export async function getUseCasesPage(): Promise<UseCasesPageData | null> {
  try {
    const data = await client.fetch<UseCasesPageData | null>(
      useCasesPageQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getUseCasesPage failed:", err);
    return null;
  }
}

export async function getUseCasesPageSeo(): Promise<SeoContent | null> {
  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      useCasesPageSeoQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getUseCasesPageSeo failed:", err);
    return null;
  }
}
