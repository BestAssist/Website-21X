import Link from "next/link";
import { buildNewsListingHref } from "@/lib/news-listing-url";

type NewsArticleTagsSectionProps = {
  tags?: string[];
};

function NewsArticleTagsSection({ tags }: NewsArticleTagsSectionProps) {
  if (!tags || tags.length === 0) return null;

  return (
    <section id="news-article-tags" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-t border-[#E5E7EB] bg-white">
          <div className="mx-auto flex w-full flex-col gap-3 px-3 py-6 md:px-6 lg:max-w-[744px] lg:px-12">
            <p className="text-[12px] leading-[16px] font-medium tracking-[0.04em] text-[#9CA3AF] uppercase">
              Tags
            </p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link
                  key={tag}
                  href={buildNewsListingHref({ tag })}
                  className="inline-flex items-center rounded-full border border-[#E5E7EB] px-3 py-1 text-[12px] leading-[16px] tracking-[-0.01em] text-[#646464] transition-colors hover:border-[#006FFF] hover:text-[#006FFF]"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsArticleTagsSection;
