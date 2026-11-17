import Button from "@/components/_ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { LIVE_CALL_FIELD } from "@/data/home-21x";
import type { PricingComparisonContent } from "@/sanity/pricing-types";

export const DEFAULT_PRICING_COMPARISON_CONTENT: PricingComparisonContent = {
  plans: [
    {
      name: "Team",
      badge: "Popular",
      description:
        "For teams of 2–10 ready to turn AI into their unfair advantage.",
      featuresLabel: "What's included",
      features: [
        "4 AI agents built & configured for you",
        "Unlimited self-built agents via agent builder",
        "Multi-agent workflows & routing",
        "Advanced campaign management",
        "Live transfer optimization",
        "Priority support",
        "Team-level analytics dashboard",
      ],
      ctaLabel: "Talk to sales for pricing",
      ctaHref: "https://calendly.com/structurely-sales/schedule-demo",
    },
    {
      name: "Company",
      badge: "",
      description:
        "For organizations with 10+ producers running multiple teams, verticals, and lead channels.",
      featuresLabel: "Everything in Team, plus:",
      features: [
        "Custom agent configurations",
        "Advanced analytics & BI reporting",
        "Dedicated success manager",
        "Volume credit discounts",
        "Multi-team permission controls",
        "Custom integrations & webhooks",
      ],
      ctaLabel: "Talk to sales for pricing",
      ctaHref: "https://calendly.com/structurely-sales/schedule-demo",
    },
    {
      name: "Enterprise",
      badge: "",
      description:
        "Custom SLAs, dedicated infrastructure, and tailored AI models. Built around your business.",
      featuresLabel: "Everything in Company, plus:",
      features: [
        "Custom SLAs & uptime guarantees",
        "Custom compliance & security review",
        "Executive business reviews",
        "Dedicated AI model fine-tuning",
        "Unlimited agent configurations",
        "Priority engineering support",
      ],
      ctaLabel: "Talk to sales for pricing",
      ctaHref: "https://calendly.com/structurely-sales/schedule-demo",
    },
  ],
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
        d="M5.625 10.8851L8.25 13.5413L14.375 6.45801"
        stroke="#006FFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PricingComparisonCardsSection({
  content,
}: {
  content?: PricingComparisonContent | null;
}) {
  const c = content ?? DEFAULT_PRICING_COMPARISON_CONTENT;
  const plans =
    c.plans && c.plans.length > 0
      ? c.plans
      : DEFAULT_PRICING_COMPARISON_CONTENT.plans;

  // The "popular" treatment activates whenever a plan has a non-empty `badge`
  // (the original implementation hard-coded `popular: true` on the Team plan).
  return (
    <section
      id="pricing-comparison-cards"
      className="relative z-0 border-b border-[#E5E7EB]"
    >
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="rk-grid flex flex-col gap-2 p-4 sm:flex-row sm:items-stretch">
            {plans.map((plan, i) => {
              const popular = Boolean(plan.badge);
              return (
                <div
                  key={`${i}-${plan.name}`}
                  className={cn(
                    "flex flex-1 flex-col overflow-hidden rounded-[10px] bg-white",
                    popular && "rk-popular",
                    popular
                      ? "border border-[#006FFF] shadow-[0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]"
                      : "shadow-[0_0_0_1px_rgba(0,0,0,0.08)]",
                  )}
                >
                  <div className="flex flex-col gap-3 px-6 py-6">
                    <div className="flex items-start gap-2">
                      <span className="flex-1 text-base font-medium leading-6 tracking-[-0.096px] text-[#202020]">
                        {plan.name}
                      </span>
                      {plan.badge ? (
                        <span className="flex items-center gap-1.5 rounded-lg bg-[rgba(0,111,255,0.08)] px-2 py-1 text-xs font-medium leading-4 text-[#006FFF]">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="text-xs font-medium leading-6 tracking-[-0.12px] text-[#646464]">
                      {plan.description}
                    </p>
                  </div>

                  <div className="border-t border-[#E5E7EB]" />

                  <div className="flex flex-1 flex-col gap-3 px-6 py-6">
                    <span className="text-xs font-medium leading-6 tracking-[-0.12px] text-[#646464]">
                      {plan.featuresLabel}
                    </span>
                    <ul className="flex flex-col gap-6">
                      {plan.features.map((feature, fi) => (
                        <li
                          key={`${fi}-${feature}`}
                          className="flex items-start gap-1"
                        >
                          <CheckIcon />
                          <span className="text-sm font-medium leading-5 tracking-[-0.084px] text-[#646464]">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#E5E7EB]" />

                  <div className="px-6 py-6">
                    <Link href={plan.ctaHref || "#"}>
                      <Button
                        variant="outline"
                        size="md"
                        className={cn(
                          "w-full! justify-center! text-center",
                          popular
                            ? "border-brand! text-brand!"
                            : "border-[#E5E7EB]! text-[#646464]!",
                        )}
                      >
                        {plan.ctaLabel || "Talk to sales for pricing"}
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Moved here from the hero, where the live call pill took its place (Khalid, 11/17 1:13 pm). */}
          {LIVE_CALL_FIELD.show ? (
            <div className="flex justify-center px-4 pt-4 pb-10 md:pb-12">
              <Link href="/product">
                <Button variant="secondary">See how it works</Button>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
