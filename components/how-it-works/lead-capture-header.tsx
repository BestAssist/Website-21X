import Badge from "@/components/_ui/badge";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { LeadCaptureHeaderContent } from "@/sanity/how-it-works-types";

export const DEFAULT_LEAD_CAPTURE_HEADER_CONTENT: LeadCaptureHeaderContent = {
  badge: "Lead capture",
  headline: [
    {
      text: "Structurely AI activates instantly.",
      highlight: false,
      lineBreakAfter: false,
    },
  ],
};

function LeadCaptureHeader({
  content,
}: {
  content?: LeadCaptureHeaderContent | null;
}) {
  const c = content ?? DEFAULT_LEAD_CAPTURE_HEADER_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_LEAD_CAPTURE_HEADER_CONTENT.headline;

  return (
    <div className="px-global">
      <div className="max-w-global md:py-section-md mx-auto flex w-full flex-col items-center justify-center gap-3 border-x border-[#E5E7EB] py-[40px]">
        <div className="flex w-full max-w-[46.375em] flex-col items-center gap-3.5 md:gap-4">
          {c.badge ? <Badge text={c.badge} /> : null}
          <h2
            data-reveal="words"
            className="max-w-[11.08em] text-center text-[32px] leading-[44px] font-medium tracking-[-0.04em] md:text-[48px] md:leading-[54px] md:tracking-[-0.03em]"
          >
            <RichHeading parts={headline} />
          </h2>
        </div>
      </div>
    </div>
  );
}

export default LeadCaptureHeader;
