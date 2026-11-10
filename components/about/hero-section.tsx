import { Text21X } from "@/components/_ui/rich-heading";
import type { AboutHeroContent } from "@/sanity/about-types";

export const DEFAULT_ABOUT_HERO_CONTENT: AboutHeroContent = {
  headline: "Structurely",
  intro:
    "For over a decade, Structurely has helped businesses capture, qualify, follow-up and convert inbound demand.",
  bannerHighlight: [
    {
      text: "We build systems that ensure inbound opportunities are handled ",
      highlight: false,
      lineBreakAfter: false,
    },
    {
      text: "consistently and completely.",
      highlight: true,
      lineBreakAfter: false,
    },
  ],
};

function AboutHeroSection({ content }: { content?: AboutHeroContent | null }) {
  const c = content ?? DEFAULT_ABOUT_HERO_CONTENT;
  const headline = c.headline || DEFAULT_ABOUT_HERO_CONTENT.headline;
  const intro = c.intro || DEFAULT_ABOUT_HERO_CONTENT.intro;
  const banner =
    c.bannerHighlight && c.bannerHighlight.length > 0
      ? c.bannerHighlight
      : DEFAULT_ABOUT_HERO_CONTENT.bannerHighlight;

  return (
    <section id="about-hero" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global md:py-section-md mx-auto flex flex-col items-center gap-3.5 border-x border-[#E5E7EB] py-[40px] text-center md:gap-4">
          <h1
            data-reveal="words"
            className="max-w-[11.08em] text-center text-[32px] leading-[44px] font-medium tracking-[-0.04em] md:text-[48px] md:leading-[54px] md:tracking-[-0.03em]"
          >
            <Text21X text={headline} />
          </h1>
          <p className="max-w-[27.6em] text-center text-[16px] leading-[26px] tracking-[-0.01em] md:text-[18px] md:leading-[28px]">
            {intro}
          </p>
        </div>
      </div>

      <div className="border-y border-[#E5E7EB]">
        <div className="px-global">
          <div className="max-w-global mx-auto flex items-center justify-center border-x border-[#E5E7EB] bg-[#FFFFFF] px-[12px] py-[24px]">
            <p className="max-w-[34.1em] text-center text-[14px] leading-[20px] tracking-[-0.01em]">
              {banner.map((part, i) => (
                <span
                  key={`${i}-${part.text}`}
                  className={
                    part.highlight
                      ? "text-heading text-[14px] leading-[20px] tracking-[-0.01em]"
                      : "text-foreground text-[14px] leading-[20px] tracking-[-0.01em]"
                  }
                >
                  {part.text}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHeroSection;
