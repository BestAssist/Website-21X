/**
 * Server-side fetchers for the Home Page singleton.
 *
 * Both fetchers go through `next-sanity`'s integration with the Next.js
 * fetch cache (`next: { revalidate: 60 }`) so editorial changes appear within
 * ~60s without requiring a webhook setup. When Sanity is unavailable or the
 * singleton hasn't been seeded yet, the fetchers return `null` and the page
 * falls back to the hardcoded defaults baked into each section component.
 */

import { client } from "./client";
import { homePageQuery, homePageSeoQuery } from "./queries";
import type {
  HomePageData,
  SeoContent,
  VideoAssetContent,
} from "./home-types";

/**
 * Resolve a `videoAsset` projection to a single src string.
 * - `sourceType: 'upload'` → returns the Sanity-hosted file URL.
 * - `sourceType: 'external'` → returns the editor-provided https URL.
 * Returns `null` when the field is empty (caller should fall back to its default).
 */
export function resolveVideoAssetUrl(
  asset: VideoAssetContent | null | undefined,
): string | null {
  if (!asset) return null;
  if (asset.sourceType === "upload") return asset.uploadUrl ?? null;
  return asset.externalUrl ?? null;
}

const REVALIDATE_SECONDS = 60;

export async function getHomePage(): Promise<HomePageData | null> {
  try {
    const data = await client.fetch<HomePageData | null>(
      homePageQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return data ?? null;
  } catch (err) {
    console.error("[sanity] getHomePage failed:", err);
    return null;
  }
}

export async function getHomePageSeo(): Promise<SeoContent | null> {
  try {
    const result = await client.fetch<{ seo: SeoContent | null } | null>(
      homePageSeoQuery,
      {},
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    return result?.seo ?? null;
  } catch (err) {
    console.error("[sanity] getHomePageSeo failed:", err);
    return null;
  }
}
