import Button from "@/components/_ui/button";
import Link from "next/link";
import type { PricingWhiteLabelContent } from "@/sanity/pricing-types";

export const DEFAULT_PRICING_WHITE_LABEL_CONTENT: PricingWhiteLabelContent = {
  headline: "White Label",
  body: "For CRMs, sales platforms, and outreach tools ready to embed AI. Already powering 50+ white-labeled platforms across mortgage, real estate, and financial services.",
  bullets: [
    "Multi-tenant architecture",
    "Dedicated partner success team",
    "Powering 50+ platforms today",
    "Fully white-labeled - your brand, your UX",
    "Integrate in days, not weeks",
    "Complete REST API & webhook suite",
  ],
  outlineCtaLabel: "Talk to sales for pricing",
  outlineCtaHref: "https://calendly.com/structurely-sales/schedule-demo",
  accentBarText: "Contact sales to learn more",
  accentBarHref: "https://calendly.com/structurely-sales/schedule-demo",
};

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M5.625 10.8861L8.25 13.5423L14.375 6.45898"
        stroke="#006FFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ARROW_ICON = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.1665 10H15.8332"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 4.1665L15.8333 9.99984L10 15.8332"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function PricingWhiteLabelSection({
  content,
}: {
  content?: PricingWhiteLabelContent | null;
}) {
  const c = content ?? DEFAULT_PRICING_WHITE_LABEL_CONTENT;
  const headline = c.headline || DEFAULT_PRICING_WHITE_LABEL_CONTENT.headline;
  const body = c.body || DEFAULT_PRICING_WHITE_LABEL_CONTENT.body;
  const bullets =
    c.bullets && c.bullets.length > 0
      ? c.bullets
      : DEFAULT_PRICING_WHITE_LABEL_CONTENT.bullets;
  const outlineCtaLabel =
    c.outlineCtaLabel || DEFAULT_PRICING_WHITE_LABEL_CONTENT.outlineCtaLabel;
  const outlineCtaHref =
    c.outlineCtaHref || DEFAULT_PRICING_WHITE_LABEL_CONTENT.outlineCtaHref;
  const accentBarText =
    c.accentBarText || DEFAULT_PRICING_WHITE_LABEL_CONTENT.accentBarText;
  const accentBarHref =
    c.accentBarHref || DEFAULT_PRICING_WHITE_LABEL_CONTENT.accentBarHref;

  return (
    <section id="pricing-white-label" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="rk-grid grid grid-cols-1 divide-[#E5E7EB] md:grid-cols-2 md:flex-row md:divide-x md:divide-y md:divide-y-0">
            <div className="flex flex-1 flex-col gap-5 border-b bg-white p-5 py-8 md:border-b-0 md:p-12">
              <div className="flex flex-col gap-4">
                <h2 className="text-[32px] leading-[1.125] font-medium tracking-[-1.44px] text-[#202020]">
                  {headline}
                </h2>

                <hr className="border-[#E5E7EB]" />

                <p className="text-[12px] leading-6 font-medium tracking-[-0.12px] text-[#646464]">
                  {body}
                </p>
              </div>

              <Button
                variant="outline"
                size="md"
                className="w-fit!"
                style={{ color: "#646464", borderColor: "#E5E7EB" }}
              >
                <Link href={outlineCtaHref}>{outlineCtaLabel}</Link>
              </Button>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-2 md:p-[24px]">
              <span className="text-[12px] leading-6 font-medium tracking-[-0.12px] text-[#646464]">
                Built for platforms:
              </span>

              <ul className="flex flex-col gap-5">
                {bullets.map((feature, i) => (
                  <li
                    key={`${i}-${feature}`}
                    className="flex items-center gap-2"
                  >
                    <CheckIcon />
                    <span className="text-[14px] leading-5 font-medium tracking-[-0.084px] text-[#646464]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center border-t border-[#E5E7EB]">
            <div className="flex w-full items-center justify-center gap-3 bg-[#006FFF] py-5 md:px-6">
              <Link href={accentBarHref} className="flex items-center gap-2">
                <span className="text-[14px] leading-5 font-medium text-white">
                  {accentBarText}
                </span>
                {ARROW_ICON}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
