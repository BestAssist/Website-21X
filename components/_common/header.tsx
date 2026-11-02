/**
 * Site header — async server component.
 *
 * Fetches the `siteHeader` Sanity singleton (revalidated every 60s) and hands
 * the projection to `<HeaderContent />`, which is the `"use client"` component
 * that owns all of the dropdown / mobile-menu interactivity.
 *
 * If Sanity is unreachable or the singleton hasn't been seeded yet, the inner
 * component falls back to its hardcoded defaults so the header keeps rendering
 * exactly like before.
 *
 * Used as `<Header />` from every server-rendered page. For client-only
 * pages (e.g. `pricing-page-client`) the parent server page should pass the
 * pre-rendered server header through a `header` slot prop instead of importing
 * this module from a `"use client"` file.
 */

import { getSiteHeader } from "@/sanity/site-header";
import HeaderContent from "./header-content";

export default async function Header() {
  const content = await getSiteHeader();
  return <HeaderContent content={content} />;
}
