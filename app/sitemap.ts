import type { MetadataRoute } from "next";
import { getIndustryHref, INDUSTRIES } from "@/data/industries";
import { getIndustryPage } from "@/data/industries-21x";
import { getNewsPosts } from "@/data/news-data";
import { buildNewsArticleHref } from "@/lib/news-article-url";
import { getRequestSiteUrl } from "@/lib/site-url";
import { getPageStaticParams } from "@/sanity/page";

export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  "/",
  "/about",
  "/pricing",
  "/product",
  "/use-cases",
  "/try",
  "/contact",
  "/news",
  "/partners",
  "/email-ai",
  "/appointment",
  "/overview",
  "/help-center",
  "/help-center/call-ai",
  "/help-center/call-ai/knowledge-bases",
  "/privacy-policy",
  "/sms-terms",
  "/terms-of-use",
] as const;

/** Old Sanity pages that redirect to an industry page (next.config.ts). */
const REDIRECTED_SANITY_PAGES = new Set(["mortgage"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = await getRequestSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" || path === "/news" ? "daily" : "weekly",
    priority: path === "/" ? 1 : path === "/news" ? 0.9 : 0.7,
  }));

  const [newsPosts, sanityPages] = await Promise.all([
    getNewsPosts(),
    getPageStaticParams(),
  ]);

  const newsEntries: MetadataRoute.Sitemap = newsPosts.map((post) => ({
    url: `${siteUrl}${buildNewsArticleHref({
      slug: post.slug.current,
      category: post.category,
    })}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // The old Sanity pages at an industry page's address (/private-aviation) or redirected to one (/mortgage) stay out.
  const industryHrefs = new Set(
    INDUSTRIES.map(({ slug }) => getIndustryHref(slug)),
  );
  const pageEntries: MetadataRoute.Sitemap = sanityPages
    .filter(
      ({ slug }) =>
        !industryHrefs.has(`/${slug}`) && !REDIRECTED_SANITY_PAGES.has(slug),
    )
    .map(({ slug }) => ({
      url: `${siteUrl}/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  // Only industries with their full page (on-hold ones stay out until they are built).
  const industryEntries: MetadataRoute.Sitemap = INDUSTRIES.filter(({ slug }) =>
    getIndustryPage(slug),
  ).map(({ slug }) => ({
    url: `${siteUrl}${getIndustryHref(slug)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...industryEntries, ...newsEntries, ...pageEntries];
}
