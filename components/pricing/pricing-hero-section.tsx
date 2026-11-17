"use client";

import { Text21X } from "@/components/_ui/rich-heading";
import Link from "next/link";
import Button from "@/components/_ui/button";
import { LiveCallField } from "@/components/21x/live-call-field";
import { LIVE_CALL_FIELD } from "@/data/home-21x";
import type { PricingHeroContent } from "@/sanity/pricing-types";

export type BillingCycle = "monthly" | "annual";

type PricingHeroSectionProps = {
  /** Kept for backwards-compat with the client wrapper's local `useState`. */
  billing?: BillingCycle;
  onBillingChange?: (billing: BillingCycle) => void;
  content?: PricingHeroContent | null;
};

const checkmarkIcon = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.625 10.8855L8.25 13.5417L14.375 6.45837"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DEFAULT_PRICING_HERO_CONTENT: PricingHeroContent = {
  badge: "Simple, transparent pricing",
  headline: [
    {
      text: "Leads don't go cold. They go ",
      highlight: false,
      lineBreakAfter: false,
    },
    { text: "unworked.", highlight: true, lineBreakAfter: false },
  ],
  subcopyDesktop:
    "Structurely AI engages every lead, every day — across call, text, and email. Pay only for what the AI actually does.",
  subcopyMobile: "Your leads aren't going cold. They're being ignored.",
  middleChip: "Usage-based · No minimums · No wasted credits",
  bullets: [
    "No cap on leads",
    "Pay only for AI activity",
    "3-21x average ROI",
    "60-day dedicated AM",
  ],
};

export default function PricingHeroSection({
  content,
}: PricingHeroSectionProps) {
  const c = content ?? DEFAULT_PRICING_HERO_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_PRICING_HERO_CONTENT.headline;
  const bullets =
    c.bullets && c.bullets.length > 0
      ? c.bullets
      : DEFAULT_PRICING_HERO_CONTENT.bullets;
  const badge = c.badge || DEFAULT_PRICING_HERO_CONTENT.badge;
  const subcopyDesktop =
    c.subcopyDesktop || DEFAULT_PRICING_HERO_CONTENT.subcopyDesktop;
  const subcopyMobile =
    c.subcopyMobile || DEFAULT_PRICING_HERO_CONTENT.subcopyMobile;
  const middleChip = c.middleChip || DEFAULT_PRICING_HERO_CONTENT.middleChip;

  // The original treatment renders the highlighted run only at md+ breakpoints
  // (`md:text-[#006FFF]`). RichHeading applies brand blue at all sizes so we
  // render parts manually here to preserve the responsive styling.
  return (
    <section id="pricing-hero" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="flex flex-col items-center gap-8 pt-10 pb-0 md:gap-10 md:pt-16">
            <div className="flex flex-col items-center gap-4 px-4">
              {badge ? (
                <div data-badge className="inline-flex items-center justify-center gap-1 overflow-hidden rounded-lg bg-white px-4 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                  <span className="text-center text-[12px] leading-4 font-medium text-[#646464]">
                    {badge}
                  </span>
                </div>
              ) : null}

              <div className="flex flex-col items-center gap-4">
                <h1
                  data-reveal="words"
                  className="max-w-[11.5em] text-center text-[32px] leading-[1.125] font-medium tracking-[-0.03em] text-[#202020] md:text-[48px]"
                >
                  {headline.map((part, i) => (
                    <span
                      key={`${i}-${part.text}`}
                      className={
                        part.highlight ? "md:text-[#006FFF]" : undefined
                      }
                    >
                      <Text21X text={part.text} />
                    </span>
                  ))}
                </h1>
                {subcopyDesktop ? (
                  <p className="hidden max-w-[46.375em] text-center text-[18px] leading-[28px] font-medium tracking-[-0.01em] text-[#646464] md:block md:max-w-[41.22em]">
                    {subcopyDesktop}
                  </p>
                ) : null}
                {subcopyMobile ? (
                  <p className="block max-w-[15em] text-center text-[18px] leading-[28px] font-medium tracking-[-0.01em] text-[#646464] md:hidden md:max-w-none">
                    {subcopyMobile}
                  </p>
                ) : null}
              </div>
            </div>

            {middleChip ? (
              <div className="mx-2 inline-flex items-center justify-center gap-1 overflow-hidden rounded-lg bg-white px-4 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                <span className="text-center text-[14px] leading-5 font-medium text-[#006FFF]">
                  {middleChip}
                </span>
              </div>
            ) : null}

            {/* Just the live call pill here; "See how it works" sits under the plan cards (Khalid, 11/17 1:13 pm). */}
            {LIVE_CALL_FIELD.show ? (
              <div className="design-21x flex w-full justify-center bg-transparent px-4">
                <LiveCallField />
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4">
                <Link href="/try">
                  <Button variant="primary">Try the AI</Button>
                </Link>
                <Link href="/product">
                  <Button variant="secondary">See how It Works</Button>
                </Link>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-1 border-t border-[#E5E7EB] py-6 md:gap-[19px] md:px-6">
            {bullets.map((item, i) => (
              <div
                key={`${i}-${item}`}
                className="flex items-center gap-2 rounded-[10px] border border-[#E5E7EB] bg-white px-3 py-2"
              >
                {checkmarkIcon}
                <span className="text-[14px] leading-5 font-medium tracking-[-0.006em] text-[#646464]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
