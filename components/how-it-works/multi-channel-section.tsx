import Image from "next/image";
import { RichHeading } from "@/components/_ui/rich-heading";
import type {
  MultiChannelContent,
  MultiChannelIconKey,
} from "@/sanity/how-it-works-types";

const iconShadow =
  "0 0 0 1px rgba(0,0,0,0.08), 0 1px 1px -0.5px rgba(51,51,51,0.05), 0 3px 3px -1.5px rgba(51,51,51,0.05), 0 6px 6px -3px rgba(51,51,51,0.05), 0 12px 12px -6px rgba(51,51,51,0.05), 0 24px 24px -12px rgba(51,51,51,0.05)";

const ICON_PATHS: Record<MultiChannelIconKey, string> = {
  sms: "/assets/how-it-works/logo/5.svg",
  email: "/assets/how-it-works/logo/6.svg",
  voice: "/assets/how-it-works/logo/7.svg",
  autoDialer: "/assets/how-it-works/logo/8.svg",
};

export const DEFAULT_MULTI_CHANNEL_CONTENT: MultiChannelContent = {
  headline: [
    { text: "Immediate ", highlight: false, lineBreakAfter: false },
    {
      text: "multi-\nchannel",
      highlight: true,
      lineBreakAfter: false,
    },
    { text: " engagement.", highlight: false, lineBreakAfter: false },
  ],
  chip: "Structurely AI initiates",
  channels: [
    { label: "SMS", iconKey: "sms" },
    { label: "Email", iconKey: "email" },
    { label: "Voice (AI-powered calling)", iconKey: "voice" },
    { label: "AI auto dialer for follow-up sequences", iconKey: "autoDialer" },
  ],
  footerLine: [
    { text: "All logged in your ", highlight: false, lineBreakAfter: false },
    { text: "CRM automatically.", highlight: true, lineBreakAfter: false },
  ],
};

function MultiChannelSection({
  content,
}: {
  content?: MultiChannelContent | null;
}) {
  const c = content ?? DEFAULT_MULTI_CHANNEL_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_MULTI_CHANNEL_CONTENT.headline;
  const channels =
    c.channels && c.channels.length > 0
      ? c.channels
      : DEFAULT_MULTI_CHANNEL_CONTENT.channels;
  const footerLine =
    c.footerLine && c.footerLine.length > 0
      ? c.footerLine
      : DEFAULT_MULTI_CHANNEL_CONTENT.footerLine;
  const chip = c.chip || DEFAULT_MULTI_CHANNEL_CONTENT.chip;

  return (
    <div className="px-global">
      <section
        id="multi-channel"
        className="max-w-global border-border relative z-0 mx-auto border-x"
      >
        <div className="pt-section-md md:px-0">
          <div className="flex flex-col items-center">
            <h2 data-reveal="words" className="text-center md:max-w-[11em]">
              <RichHeading parts={headline} />
            </h2>

            <div className="mt-6 flex w-full flex-col items-center md:mt-16">
              <div className="border-border inline-flex items-center justify-center rounded-t-xl border border-b-0 bg-white px-4 py-2">
                <span className="text-foreground text-sm tracking-[-0.14px]">
                  {chip}
                </span>
              </div>

              <div className="rk-grid rk-compact border-border grid w-full grid-cols-2 border-y md:grid-cols-4">
                {channels.map((channel, index) => {
                  const desktopCols = 4;
                  const mobileCols = 2;
                  const totalItems = channels.length;
                  const mobileRow = Math.floor(index / mobileCols);
                  const mobileCol = index % mobileCols;
                  const mobileRows = Math.ceil(totalItems / mobileCols);
                  const isMobileLastCol = mobileCol === mobileCols - 1;
                  const isMobileLastRow = mobileRow === mobileRows - 1;
                  const desktopCol = index % desktopCols;
                  const isDesktopLastCol =
                    desktopCol === desktopCols - 1 ||
                    index === totalItems - 1;
                  const iconSrc = ICON_PATHS[channel.iconKey] ?? ICON_PATHS.sms;

                  return (
                    <div
                      key={`${index}-${channel.label}`}
                      className={`flex flex-1 flex-col items-center justify-center gap-6 px-[12px] py-6 hover:bg-black/[0.03] md:h-[148px] md:px-8 md:py-8 ${
                        !isMobileLastCol ? "border-border border-r" : ""
                      } ${
                        !isMobileLastRow
                          ? "border-border border-b md:border-b-0"
                          : ""
                      } ${
                        !isDesktopLastCol
                          ? "md:border-border md:border-r"
                          : "md:border-r-0"
                      }`}
                    >
                      <Image
                        src={iconSrc}
                        alt={channel.label}
                        width={48}
                        height={40}
                        className="h-[40px] w-[48px] rounded-[10px] px-[12px] py-[8px]"
                        style={{ boxShadow: iconShadow }}
                      />
                      <span className="text-foreground max-w-[159px] text-center text-sm leading-5 font-normal tracking-[-0.006em] md:max-w-full">
                        {channel.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="rk-strip text-foreground w-full bg-white py-6 text-center text-[14px] leading-[20px] tracking-[-0.01em]">
              {footerLine.map((part, i) => (
                <span
                  key={`${i}-${part.text}`}
                  className={
                    part.highlight ? "text-heading font-normal" : undefined
                  }
                >
                  {part.text}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MultiChannelSection;
