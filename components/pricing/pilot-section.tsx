import Button from "@/components/_ui/button";
import Rive from "@/components/_ui/rive";
import Link from "next/link";
import type { PilotContent } from "@/sanity/pricing-types";

const DEFAULT_RIVE_SRC = "/rive/cta.riv";

export const DEFAULT_PILOT_CONTENT: PilotContent = {
  badge: "Get Started Today",
  headline: [
    {
      text: "See real results before you ",
      highlight: false,
      lineBreakAfter: false,
    },
    { text: "sign anything.", highlight: true, lineBreakAfter: false },
  ],
  primaryCta: { label: "Try the AI", href: "/try", variant: "primary" },
  secondaryCta: {
    label: "Talk to sales",
    href: "https://calendly.com/structurely-sales/schedule-demo",
    variant: "secondary",
  },
  supportLine: "Pay only for AI activity. No minimums. No idle charges.",
  riveSrc: { src: DEFAULT_RIVE_SRC },
};

function isExternal(href: string) {
  return /^https?:\/\//i.test(href);
}

export default function PilotSection({
  content,
}: {
  content?: PilotContent | null;
}) {
  const c = content ?? DEFAULT_PILOT_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_PILOT_CONTENT.headline;
  const primary = c.primaryCta?.label
    ? c.primaryCta
    : DEFAULT_PILOT_CONTENT.primaryCta;
  const secondary = c.secondaryCta?.label
    ? c.secondaryCta
    : DEFAULT_PILOT_CONTENT.secondaryCta;
  const badge = c.badge || DEFAULT_PILOT_CONTENT.badge;
  const supportLine = c.supportLine || DEFAULT_PILOT_CONTENT.supportLine;
  const riveSrc = c.riveSrc?.src || DEFAULT_RIVE_SRC;

  // The original treatment uses muted text for the lead and dark for the
  // accent — we render parts manually so highlight maps to that color split
  // (rather than the generic brand-blue from RichHeading).
  return (
    <section id="pilot" className="relative z-0">
      <div className="px-global">
        <div className="rk-panel max-w-global py-section-md relative z-0 mx-auto flex flex-col items-center gap-8 border-x border-t border-b-[2px] border-[#E5E7EB] border-b-brand bg-white px-3 md:px-0">
          <div className="flex flex-col items-center gap-4">
            {badge ? (
              <div className="rounded-[8px] bg-white px-4 py-2 text-[12px] leading-4 font-medium text-[#646464] shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                {badge}
              </div>
            ) : null}
            <h2 data-reveal="words" className="text-center md:max-w-[11em]">
              {headline.map((part, i) => (
                <span
                  key={`${i}-${part.text}`}
                  className={part.highlight ? "text-[#202020]" : "text-[#646464]"}
                >
                  {part.text}
                </span>
              ))}
            </h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {primary ? (
              <Link
                href={primary.href || "/try"}
                target={isExternal(primary.href || "") ? "_blank" : undefined}
              >
                <Button variant="primary" size="md">
                  {primary.label}
                </Button>
              </Link>
            ) : null}
            {secondary ? (
              <Link
                target={isExternal(secondary.href || "") ? "_blank" : undefined}
                href={secondary.href || "/"}
              >
                <Button variant="secondary" size="md">
                  {secondary.label}
                </Button>
              </Link>
            ) : null}
          </div>
          {supportLine ? (
            <p
              className="text-center text-[#646464]"
              style={{ maxWidth: `${360 / 14}em` }}
            >
              {supportLine}
            </p>
          ) : null}
          <Rive
            src={riveSrc}
            className="absolute inset-0 z-[-1] h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
