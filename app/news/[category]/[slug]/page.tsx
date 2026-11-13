import { ReskinFooter, ReskinHeader } from "@/components/21x/reskin-layout";
import NewsDetailsHeroSection from "@/components/news/news-details-hero-section";
import NewsContentSection from "@/components/news/news-content-section";
import NewsArticleTagsSection from "@/components/news/news-article-tags-section";
import NewsRelatedArticlesSection from "@/components/news/news-related-articles-section";
import NewsShareSection from "@/components/news/news-share-section";
import { getNewsPostBySlug, getNewsPosts } from "@/data/news-data";
import { buildNewsArticleHref, toCategorySlug } from "@/lib/news-article-url";
import {
  getFallbackRelatedArticles,
  mapExplicitRelatedArticle,
} from "@/lib/news-related-articles";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getNewsPostBySlug(slug);
  if (!post) {
    return {
      title: "Post Not Found - Structurely News",
      description: "The requested article could not be found.",
    };
  }

  // SEO fields fall back to their base equivalents when not set.
  const metaTitle = post.seoTitle
    ? `${post.seoTitle} - Structurely News`
    : `${post.title} - Structurely News`;
  const metaDescription = post.seoDescription ?? post.description ?? undefined;
  const thumbnailUrl =
    typeof post.thumbnail === "string" ? post.thumbnail : undefined;

  return {
    title: metaTitle,
    description: metaDescription,
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: metaDescription,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      ...(thumbnailUrl
        ? {
            images: [
              {
                url: thumbnailUrl,
                alt: post.thumbnailAlt ?? post.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle ?? post.title,
      description: metaDescription,
      ...(thumbnailUrl ? { images: [thumbnailUrl] } : {}),
    },
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const post = await getNewsPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonicalCategory = toCategorySlug(post.category);
  if (category !== canonicalCategory) {
    redirect(buildNewsArticleHref({ slug, category: post.category }));
  }

  const thumbnailUrl =
    typeof post.thumbnail === "string" ? post.thumbnail : undefined;

  const explicitRelatedArticles = (post.relatedBlogs ?? [])
    .map(mapExplicitRelatedArticle)
    .filter((article): article is NonNullable<typeof article> => article !== null);

  let relatedArticles = explicitRelatedArticles;
  if (explicitRelatedArticles.length === 0) {
    const allPosts = await getNewsPosts();
    relatedArticles = getFallbackRelatedArticles(post, allPosts);
  }

  return (
    <main className="min-h-screen max-w-full overflow-x-clip">
      {/* The 21X header and footer, as on the rest of the site (Khalid, 11/13). */}
      <ReskinHeader />
      <NewsDetailsHeroSection
        title={post.title}
        description={post.description ?? ""}
        image={thumbnailUrl}
        imageAlt={post.thumbnailAlt}
        category={post.category}
        publishedAt={post.publishedAt ?? null}
      />
      <NewsContentSection content={post.content} />
      <NewsArticleTagsSection tags={post.tags} />
      <NewsShareSection
        title={post.seoTitle ?? post.title}
        description={post.seoDescription ?? post.description ?? undefined}
      />
      {relatedArticles.length > 0 ? (
        <NewsRelatedArticlesSection articles={relatedArticles} />
      ) : null}
      <ReskinFooter />
    </main>
  );
}
