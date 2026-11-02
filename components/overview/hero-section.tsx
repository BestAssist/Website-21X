import Button from "@/components/_ui/button";
import Link from "next/link";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { HeroContent } from "@/sanity/home-types";

/**
 * Hardcoded fallback used when the component is rendered without a `content`
 * prop (i.e. on pages other than the home page that import `HeroSection`).
 * Mirrors the original literal markup byte-for-byte.
 *
 * NOTE: CTAs ("Try the AI" / "See how It Works") are intentionally hardcoded
 * below the headline — they're shared across the site and not driven by Sanity.
 */
export const DEFAULT_HERO_CONTENT: HeroContent = {
  headline: [
    { text: "Convert leads into ", highlight: false, lineBreakAfter: true },
    { text: "closed deals ", highlight: false, lineBreakAfter: false },
    { text: "with Structurely AI.", highlight: true, lineBreakAfter: false },
  ],
  subheading:
    "Automate your sales with AI calling, texting, appointment setting, & live phone transfers.",
};

function HeroSection({ content }: { content?: HeroContent | null }) {
  const c = content ?? DEFAULT_HERO_CONTENT;

  return (
    <section id="hero" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB] px-3 md:px-0">
          <div className="flex flex-col items-center gap-8 py-10 pb-[28px] md:py-[48px] md:pb-[32px]">
            <div className="flex flex-col items-center gap-3.5">
              <h1 data-reveal="words" className="text-center">
                <RichHeading parts={c.headline} />
              </h1>

              {c.subheading ? (
                <p className="max-w-[26em] text-center text-[16px] leading-[24px] tracking-[-0.01em] md:text-[18px] md:leading-[28px]">
                  {c.subheading}
                </p>
              ) : null}
            </div>

            <div className="hidden items-center justify-center gap-4">
              <Link href="/try">
                <Button variant="primary" size="md">
                  Try the AI
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button variant="secondary" size="md">
                  See how It Works
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
