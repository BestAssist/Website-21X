import Image from "next/image";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { StructuredSystemContent } from "@/sanity/about-types";

export const DEFAULT_STRUCTURED_SYSTEM_CONTENT: StructuredSystemContent = {
  headline: [
    { text: "Why our systems are ", highlight: false, lineBreakAfter: false },
    { text: "structured", highlight: true, lineBreakAfter: false },
  ],
  intro:
    "Over time, we learned that successful follow-up requires more than speed.",
  requiresChip: "It requires:",
  items: [
    {
      label: "Defined qualification logic",
      icon: {
        url: "/assets/about/structure-system/1.svg",
        lqip: null,
        alt: "",
        width: 20,
        height: 20,
      },
    },
    {
      label: "Consistent outreach",
      icon: {
        url: "/assets/about/structure-system/2.svg",
        lqip: null,
        alt: "",
        width: 20,
        height: 20,
      },
    },
    {
      label: "Clear handoffs",
      icon: {
        url: "/assets/about/structure-system/3.svg",
        lqip: null,
        alt: "",
        width: 20,
        height: 20,
      },
    },
    {
      label: "Measurable intent",
      icon: {
        url: "/assets/about/structure-system/4.svg",
        lqip: null,
        alt: "",
        width: 20,
        height: 20,
      },
    },
  ],
  closingParagraphs: [
    "They are designed to operate reliably inside existing workflows.",
    "Our products are built around structure and repeatability.",
  ],
};

function StructuredSystemSection({
  content,
}: {
  content?: StructuredSystemContent | null;
}) {
  const c = content ?? DEFAULT_STRUCTURED_SYSTEM_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_STRUCTURED_SYSTEM_CONTENT.headline;
  const items =
    c.items && c.items.length > 0
      ? c.items
      : DEFAULT_STRUCTURED_SYSTEM_CONTENT.items;
  const closing =
    c.closingParagraphs && c.closingParagraphs.length > 0
      ? c.closingParagraphs
      : DEFAULT_STRUCTURED_SYSTEM_CONTENT.closingParagraphs;
  const intro = c.intro || DEFAULT_STRUCTURED_SYSTEM_CONTENT.intro;
  const requiresChip =
    c.requiresChip || DEFAULT_STRUCTURED_SYSTEM_CONTENT.requiresChip;

  return (
    <section
      id="structured-system"
      className="relative z-0 border-b border-[#E5E7EB]"
    >
      <div className="px-global">
        <div className="max-w-global mx-auto flex flex-col border-x border-[#E5E7EB] items-center">
          <div className="py-section-md flex flex-col items-center gap-3 text-center">
            <h2 data-reveal="words" className="max-w-[278px] sm:max-w-[11em]">
              <RichHeading parts={headline} />
            </h2>
            <p className="max-w-[278px] text-center sm:max-w-[27.375em]">{intro}</p>
          </div>

          <div className="flex w-full flex-col items-center">
            <div className="rounded-t-xl border border-b-0 border-[#E5E7EB] bg-white px-4 py-1">
              <span className="text-foreground text-[14px] leading-[20px] tracking-[-0.01em]">
                {requiresChip}
              </span>
            </div>

            <div className="rk-chips relative flex w-full flex-col items-center justify-center gap-4 bg-[#FAFAFA] px-6 py-6 before:absolute before:top-0 before:left-1/2 before:h-px before:w-screen before:-translate-x-1/2 before:bg-[#E5E7EB] md:flex-row md:flex-wrap md:gap-6">
              {items.map((item, i) => {
                const icon =
                  item.icon ??
                  DEFAULT_STRUCTURED_SYSTEM_CONTENT.items[i]?.icon ??
                  null;
                if (!icon?.url) return null;
                return (
                  <div
                    key={`${i}-${item.label}`}
                    className="rk-chip flex w-fit items-center gap-2 rounded-[10px] bg-white px-3 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]"
                  >
                    <Image
                      src={icon.url}
                      alt={icon.alt || item.label}
                      width={icon.width || 20}
                      height={icon.height || 20}
                    />
                    <span className="text-foreground text-[14px] leading-[20px] tracking-[-0.006em] whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="relative flex w-full items-center">
              <div className="absolute left-1/2 h-px w-screen -translate-x-1/2 bg-[#E5E7EB]" />
              <div className="rk-chevron relative mx-auto flex h-[24px] w-[28.8px] items-center justify-center rounded-[6px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)] md:h-[40px] md:w-[48px] md:rounded-[10px] md:p-2">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 6L12 11L17 6"
                    stroke="#006FFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 13L12 18L17 13"
                    stroke="#006FFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="flex max-w-[33.857em] flex-col items-center gap-3 py-6 text-center">
              {closing[0] ? (
                <p className="text-[14px] leading-[20px] tracking-[-0.01em] text-heading">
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
      </div>
    </section>
  );
}

export default StructuredSystemSection;
