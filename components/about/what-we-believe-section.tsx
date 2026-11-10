import type { WhatWeBelieveContent } from "@/sanity/about-types";

export const DEFAULT_WHAT_WE_BELIEVE_CONTENT: WhatWeBelieveContent = {
  badge: "What We Believe",
  headline: "What we believe",
  tabLabel: "Inbound demand is valuable.",
  pillars: [
    { label: "It deserves timely engagement." },
    { label: "It requires consistent qualification." },
    { label: "It should not depend on whether someone remembered to follow up." },
  ],
  closingBelief: [
    {
      text: "We believe AI should support teams by handling the structured work — ",
      highlight: false,
      lineBreakAfter: false,
    },
    {
      text: "so people can focus on conversations that matter.",
      highlight: true,
      lineBreakAfter: false,
    },
  ],
};

/** Renders the headline with the last word in brand blue (matches the original). */
function StyledHeadline({ headline }: { headline: string }) {
  const trimmed = headline.trim();
  const lastSpace = trimmed.lastIndexOf(" ");
  if (lastSpace === -1) return <>{trimmed}</>;
  const head = trimmed.slice(0, lastSpace);
  const last = trimmed.slice(lastSpace + 1);
  return (
    <>
      {head} <span className="text-[#006FFF]">{last}</span>
    </>
  );
}

function WhatWeBelieveSection({
  content,
}: {
  content?: WhatWeBelieveContent | null;
}) {
  const c = content ?? DEFAULT_WHAT_WE_BELIEVE_CONTENT;
  const pillars =
    c.pillars && c.pillars.length > 0
      ? c.pillars
      : DEFAULT_WHAT_WE_BELIEVE_CONTENT.pillars;
  const closingBelief =
    c.closingBelief && c.closingBelief.length > 0
      ? c.closingBelief
      : DEFAULT_WHAT_WE_BELIEVE_CONTENT.closingBelief;
  const headline = c.headline || DEFAULT_WHAT_WE_BELIEVE_CONTENT.headline;
  const tabLabel = c.tabLabel || DEFAULT_WHAT_WE_BELIEVE_CONTENT.tabLabel;

  return (
    <section id="what-we-believe" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global py-section-md mx-auto flex flex-col items-center gap-4 border-x border-[#E5E7EB] text-center">
          {c.badge ? (
            <div data-badge className="flex items-center justify-center rounded-lg bg-white px-4 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
              <span className="text-[12px] leading-4 font-medium">{c.badge}</span>
            </div>
          ) : null}
          <h2 data-reveal="words" className="max-w-[11em] tracking-[-0.03em]">
            <StyledHeadline headline={headline} />
          </h2>
        </div>
      </div>

      <div className="relative">
        <div className="border-b border-[#E5E7EB]">
          <div className="px-global">
            <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
              <div className="flex justify-center">
                <div className="flex overflow-hidden rounded-t-xl border-x border-t border-[#E5E7EB] bg-white px-4 py-2">
                  <span className="text-[14px] leading-5 tracking-[-0.01em]">
                    {tabLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-b border-[#E5E7EB]">
          <div className="px-global">
            <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
              <div className="rk-grid rk-beliefs grid grid-cols-1 divide-y divide-[#E5E7EB] md:grid-cols-3 md:divide-x md:divide-y-0">
                {pillars.map((pillar, i) => (
                  <div
                    key={`${i}-${pillar.label}`}
                    className={
                      i === 0
                        ? "flex max-h-[84px] w-full items-center justify-center px-[12px] py-6 last:pr-0 md:px-[40px] md:py-[32px] md:last:px-8"
                        : "flex max-h-[84px] w-full items-center justify-center px-[12px] py-6 first:pl-0 last:pr-0 md:px-8 md:py-8"
                    }
                  >
                    <p className="text-center text-[14px] leading-[20px] tracking-[-0.01em]">
                      {pillar.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-[#E5E7EB]">
        <div className="px-global">
          <div className="max-w-global mx-auto flex justify-center border-x border-[#E5E7EB] py-[24px]">
            <p className="max-w-[34em] text-center text-[14px] leading-[20px] tracking-[-0.01em]">
              {closingBelief.map((part, i) => (
                <span
                  key={`${i}-${part.text}`}
                  className={part.highlight ? "text-heading" : undefined}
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

export default WhatWeBelieveSection;
