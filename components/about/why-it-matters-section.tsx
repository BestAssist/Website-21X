import type { WhyItMattersContent } from "@/sanity/about-types";

export const DEFAULT_WHY_IT_MATTERS_CONTENT: WhyItMattersContent = {
  headline: "Why it matters",
  subtitle:
    "Over time, we learned that successful follow-up requires more than speed.",
  bullets: [
    "Inbound volume has increased.",
    "Customer expectations have risen.",
    "Sales teams are managing more conversations than ever.",
  ],
  closingParagraphs: [
    "Execution can no longer depend on individual capacity alone. Structurely exists to provide that consistency.",
    "Organizations that handle inbound demand consistently have an advantage.",
  ],
};

function WhyItMattersSection({
  content,
}: {
  content?: WhyItMattersContent | null;
}) {
  const c = content ?? DEFAULT_WHY_IT_MATTERS_CONTENT;
  const bullets =
    c.bullets && c.bullets.length > 0
      ? c.bullets
      : DEFAULT_WHY_IT_MATTERS_CONTENT.bullets;
  const closing =
    c.closingParagraphs && c.closingParagraphs.length > 0
      ? c.closingParagraphs
      : DEFAULT_WHY_IT_MATTERS_CONTENT.closingParagraphs;
  const headline = c.headline || DEFAULT_WHY_IT_MATTERS_CONTENT.headline;
  const subtitle = c.subtitle || DEFAULT_WHY_IT_MATTERS_CONTENT.subtitle;

  return (
    <section id="why-it-matters" className="relative z-0">
      <div className="border-b border-[#E5E7EB]">
        <div className="px-global">
          <div className="max-w-global md:py-section-md mx-auto flex flex-col items-center gap-3 border-x border-[#E5E7EB] py-[24px] text-center">
            <h2
              data-reveal="words"
              className="max-w-[11em] text-[28px] leading-[36px] tracking-[-0.02em] md:text-[48px] md:leading-[54px] md:tracking-[-0.03em]"
            >
              {headline}
            </h2>
            {subtitle ? (
              <p className="w-full max-w-[27.375em] px-[12px] text-center md:max-w-[488px]">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="border-b border-[#E5E7EB]">
        <div className="px-global">
          <div className="rk-grid rk-editorial max-w-global mx-auto flex flex-col divide-y divide-[#E5E7EB] border-x border-[#E5E7EB] bg-white md:flex-row md:divide-x md:divide-y-0">
            {bullets.map((fact, i) => (
              <div
                key={`${i}-${fact}`}
                className="flex flex-1 items-center justify-center px-6 py-[16px] text-center md:px-10 md:py-8"
              >
                <p className="text-[14px] leading-[20px] tracking-[-0.006em]">
                  {fact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-[#E5E7EB]">
        <div className="px-global">
          <div className="max-w-global mx-auto flex flex-col items-center gap-4 border-x border-[#E5E7EB] px-[12px] py-6 text-center md:gap-3">
            {closing[0] ? (
              <p className="max-w-[29.14em] text-foreground text-[14px] leading-[20px] tracking-[-0.01em]">
                {closing[0]}
              </p>
            ) : null}
            {closing[1] ? (
              <p className="font-figma-hand max-w-[29.875em] text-center text-[16px] leading-6 font-bold tracking-[-0.02em] text-brand">
                {closing[1]}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyItMattersSection;
