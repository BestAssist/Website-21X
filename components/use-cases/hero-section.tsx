import Badge from "@/components/_ui/badge";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { UseCasesHeroContent } from "@/sanity/use-cases-types";

/**
 * Hardcoded fallback used when no `content` prop is provided. Mirrors the
 * original literal markup so the page is unchanged on day one of the migration.
 */
export const DEFAULT_USE_CASES_HERO_CONTENT: UseCasesHeroContent = {
  badge: "Use Cases",
  headline:
    "This is built for high-volume revenue teams that need to scale and nurture.",
  body: [
    { text: "Structurely AI", highlight: true, lineBreakAfter: false },
    {
      text: " supports any organization where speed, qualification,",
      highlight: false,
      lineBreakAfter: true,
    },
    {
      text: " and follow-up determine revenue.",
      highlight: false,
      lineBreakAfter: false,
    },
  ],
};

function HeroSection({ content }: { content?: UseCasesHeroContent | null }) {
  const c = content ?? DEFAULT_USE_CASES_HERO_CONTENT;
  const headline = c.headline || DEFAULT_USE_CASES_HERO_CONTENT.headline;
  const body =
    c.body && c.body.length > 0 ? c.body : DEFAULT_USE_CASES_HERO_CONTENT.body;

  return (
    <section id="hero" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global md:py-section-md mx-auto flex flex-col items-center gap-3.5 border-x border-[#E5E7EB] px-[12px] py-[48px] md:gap-4 md:px-0">
          {c.badge ? <Badge text={c.badge} /> : null}
          <h2
            data-reveal="words"
            className="max-w-[11.08em] text-center text-[32px] leading-[44px] font-medium tracking-[-0.04em] md:max-w-[653px] md:text-[48px] md:leading-[54px] md:tracking-[-0.03em]"
          >
            {headline}
          </h2>
          <p className="max-w-[35em] text-center text-[16px] leading-[26px] tracking-[-0.01em] md:max-w-[742px] md:text-[18px] md:leading-[28px]">
            <RichHeading parts={body} />
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
