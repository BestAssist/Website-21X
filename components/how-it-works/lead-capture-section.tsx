import Image from "next/image";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { LeadCaptureContent } from "@/sanity/how-it-works-types";

const iconShadow =
  "0 0 0 1px rgba(0,0,0,0.08), 0 1px 1px -0.5px rgba(51,51,51,0.05), 0 3px 3px -1.5px rgba(51,51,51,0.05), 0 6px 6px -3px rgba(51,51,51,0.05), 0 12px 12px -6px rgba(51,51,51,0.05), 0 24px 24px -12px rgba(51,51,51,0.05)";

export const DEFAULT_LEAD_CAPTURE_CONTENT: LeadCaptureContent = {
  sources: [
    {
      label: "Web form",
      icon: {
        url: "/assets/how-it-works/logo/9.svg",
        lqip: null,
        alt: "Web form",
        width: 48,
        height: 40,
      },
    },
    {
      label: "Paid ads",
      icon: {
        url: "/assets/how-it-works/logo/1.svg",
        lqip: null,
        alt: "Paid ads",
        width: 48,
        height: 40,
      },
    },
    {
      label: "Organic inquiry",
      icon: {
        url: "/assets/how-it-works/logo/2.svg",
        lqip: null,
        alt: "Organic inquiry",
        width: 48,
        height: 40,
      },
    },
    {
      label: "Manual entry",
      icon: {
        url: "/assets/how-it-works/logo/4.svg",
        lqip: null,
        alt: "Manual entry",
        width: 48,
        height: 40,
      },
    },
    {
      label: "Third-party marketplace",
      icon: {
        url: "/assets/how-it-works/logo/3.svg",
        lqip: null,
        alt: "Third-party marketplace",
        width: 48,
        height: 40,
      },
    },
  ],
  closing: [
    { text: "Structurely AI ", highlight: true, lineBreakAfter: false },
    { text: " activates instantly.", highlight: false, lineBreakAfter: true },
    { text: "No delay.", highlight: true, lineBreakAfter: false },
    { text: " No rep assignment required.", highlight: true, lineBreakAfter: false },
  ],
};

function LeadCaptureSection({
  content,
}: {
  content?: LeadCaptureContent | null;
}) {
  const c = content ?? DEFAULT_LEAD_CAPTURE_CONTENT;
  const sources =
    c.sources && c.sources.length > 0
      ? c.sources
      : DEFAULT_LEAD_CAPTURE_CONTENT.sources;
  const closing =
    c.closing && c.closing.length > 0
      ? c.closing
      : DEFAULT_LEAD_CAPTURE_CONTENT.closing;

  // Original layout: first 4 in flex row + grid, 5th below on mobile / inline on desktop.
  const inlineSources = sources.slice(0, 4);
  const lastSource = sources[4];

  return (
    <div className="px-global">
      <section
        id="lead-capture"
        className="max-w-global relative z-0 mx-auto flex flex-col items-center border-x"
      >
        <div className="w-full border-b border-[var(--border)]">
          <div className="rk-grid grid grid-cols-2 md:flex md:flex-row">
            {inlineSources.map((source, index) => {
              const totalItems = inlineSources.length;
              const mobileCols = 2;
              const mobileRow = Math.floor(index / mobileCols);
              const mobileCol = index % mobileCols;
              const mobileRows = Math.ceil(totalItems / mobileCols);
              const isMobileLastCol = mobileCol === mobileCols - 1;
              const isMobileLastRow = mobileRow === mobileRows - 1;

              return (
                <div
                  key={`${index}-${source.label}`}
                  className={`flex flex-1 flex-col items-center justify-center gap-4 px-8 py-6 hover:bg-black/[0.03] md:w-0 md:gap-6 md:border-r md:border-[var(--border)] md:py-8 ${
                    !isMobileLastCol ? "border-r border-[var(--border)]" : ""
                  } ${
                    !isMobileLastRow
                      ? "border-b border-[var(--border)] md:border-b-0"
                      : ""
                  }`}
                >
                  {source.icon?.url ? (
                    <Image
                      src={source.icon.url}
                      alt={source.icon.alt || source.label}
                      width={source.icon.width || 48}
                      height={source.icon.height || 40}
                      className="h-[40px] w-[48px] rounded-[10px] px-[12px] py-[8px]"
                      style={{ boxShadow: iconShadow }}
                    />
                  ) : null}
                  <span className="text-foreground text-center text-[14px] leading-5 font-normal tracking-[-0.006em] whitespace-nowrap">
                    {source.label}
                  </span>
                </div>
              );
            })}
            {lastSource ? (
              <div className="hidden flex-1 flex-col items-center justify-center gap-6 px-8 py-8 hover:bg-black/[0.03] md:flex md:w-0">
                {lastSource.icon?.url ? (
                  <Image
                    src={lastSource.icon.url}
                    alt={lastSource.icon.alt || lastSource.label}
                    width={lastSource.icon.width || 48}
                    height={lastSource.icon.height || 40}
                    className="h-[40px] w-[48px] rounded-[10px] px-[12px] py-[8px]"
                    style={{ boxShadow: iconShadow }}
                  />
                ) : null}
                <span className="text-foreground text-center text-sm leading-5 font-normal tracking-[-0.006em] whitespace-nowrap">
                  {lastSource.label}
                </span>
              </div>
            ) : null}
          </div>
          {lastSource ? (
            <div className="rk-card mt-4 flex w-full flex-col items-center justify-center gap-6 border-t border-[var(--border)] px-8 py-8 md:hidden">
              {lastSource.icon?.url ? (
                <Image
                  src={lastSource.icon.url}
                  alt={lastSource.icon.alt || lastSource.label}
                  width={lastSource.icon.width || 48}
                  height={lastSource.icon.height || 40}
                  className="h-[40px] w-[48px] rounded-[10px] px-[12px] py-[8px]"
                  style={{ boxShadow: iconShadow }}
                />
              ) : null}
              <span className="text-foreground text-center text-sm leading-5 font-normal tracking-[-0.006em] whitespace-nowrap">
                {lastSource.label}
              </span>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col items-center gap-3 px-6 py-[24px] text-center">
          <p className="text-sm leading-5">
            <RichHeading parts={closing.slice(0, 2)} />
          </p>
          {closing.length > 2 ? (
            <p className="text-center text-[16px] leading-6 font-bold tracking-[-0.02em]">
              {closing.slice(2).map((part, i) => (
                <span
                  key={`${i}-${part.text}`}
                  className={
                    part.highlight
                      ? i === 0
                        ? "text-[var(--primary)] underline"
                        : "text-heading"
                      : undefined
                  }
                >
                  {part.text}
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default LeadCaptureSection;
