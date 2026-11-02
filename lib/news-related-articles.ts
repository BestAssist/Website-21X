import type { NewsPost } from "@/data/news-data";

export type RelatedArticle = {
  title: string;
  description: string;
  date: string;
  slug: string;
  category?: string;
  image?: string;
};

const MAX_RELATED = 3;

function formatPublishedDate(publishedAt: string): string {
  return new Date(publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function mapPostToRelatedArticle(post: NewsPost): RelatedArticle {
  return {
    title: post.title,
    description: post.description ?? "",
    date: formatPublishedDate(post.publishedAt),
    slug: post.slug.current,
    category: post.category,
    image: typeof post.thumbnail === "string" ? post.thumbnail : undefined,
  };
}

export function mapExplicitRelatedArticle(rel: NonNullable<NewsPost["relatedBlogs"]>[number]): RelatedArticle | null {
  const slug = rel.slug?.current ?? "";
  if (!slug) return null;

  return {
    title: rel.title,
    description:
      "description" in rel && typeof rel.description === "string"
        ? rel.description
        : "",
    date: formatPublishedDate(rel.publishedAt),
    slug,
    category: "category" in rel && typeof rel.category === "string" ? rel.category : undefined,
    image:
      "thumbnail" in rel && typeof rel.thumbnail === "string"
        ? rel.thumbnail
        : undefined,
  };
}

/**
 * Fallback related articles: latest posts sharing any tag, then latest posts
 * in the same category. Never falls back to unrelated "latest" posts.
 */
export function getFallbackRelatedArticles(
  post: NewsPost,
  allPosts: NewsPost[],
): RelatedArticle[] {
  const currentSlug = post.slug.current;
  const picked: NewsPost[] = [];
  const pickedSlugs = new Set<string>([currentSlug]);

  const postTags = (post.tags ?? [])
    .map((tag) => tag.trim().toLowerCase())
    .filter((tag) => tag.length > 0);

  if (postTags.length > 0) {
    for (const candidate of allPosts) {
      if (picked.length >= MAX_RELATED) break;
      if (candidate.slug.current === currentSlug) continue;
      if (pickedSlugs.has(candidate.slug.current)) continue;

      const sharesTag = candidate.tags?.some((tag) =>
        postTags.includes(tag.toLowerCase()),
      );
      if (!sharesTag) continue;

      picked.push(candidate);
      pickedSlugs.add(candidate.slug.current);
    }
  }

  const postCategory = post.category?.trim().toLowerCase();
  if (picked.length < MAX_RELATED && postCategory) {
    for (const candidate of allPosts) {
      if (picked.length >= MAX_RELATED) break;
      if (candidate.slug.current === currentSlug) continue;
      if (pickedSlugs.has(candidate.slug.current)) continue;

      const candidateCategory = candidate.category?.trim().toLowerCase();
      if (!candidateCategory || candidateCategory !== postCategory) continue;

      picked.push(candidate);
      pickedSlugs.add(candidate.slug.current);
    }
  }

  return picked.map(mapPostToRelatedArticle);
}
