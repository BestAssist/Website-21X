"use client";
import Rive from "@/components/_ui/rive";
import { Fit, Layout } from "@rive-app/react-canvas";
import Image from "next/image";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { WhoWeAreContent } from "@/sanity/about-types";

const DEFAULT_RIVE_SRC = "/rive/home/7.riv";

/**
 * The first paragraph supports an optional newline that splits it into a
 * primary line (16px) and a smaller sub-line (14px) — recreates the original
 * stacked-line rendering. Editors can author either format.
 */
export const DEFAULT_WHO_WE_ARE_CONTENT: WhoWeAreContent = {
  badge: "Who we are",
  headline: [
    { text: "Built for ", highlight: false, lineBreakAfter: false },
    {
      text: "real sales conversations",
      highlight: true,
      lineBreakAfter: false,
    },
  ],
  paragraphs: [
    "Structurely is a software company focused on inbound sales execution.\nWe have been building and operating AI-driven engagement systems for more than ten years.",
    "Our work is grounded in real-world sales environments — where response time, follow-up, and consistency directly affect outcomes.",
  ],
  closingNote: [
    {
      text: "We are not new to this space.",
      highlight: false,
      lineBreakAfter: false,
    },
  ],
  logo: {
    url: "/assets/common/heading-logo.svg",
    lqip: null,
    alt: "Structurely",
    width: 115,
    height: 24,
  },
  riveAsset: null,
};

function StackedParagraph({ text }: { text: string }) {
  const [primary, ...rest] = text.split("\n").filter(Boolean);
  if (!primary) return null;
  return (
    <div className="flex flex-col gap-1">
      <p className="text-[16px] leading-[26px] tracking-[-0.01em] text-[#202020]">
        {primary}
      </p>
      {rest.length > 0 ? (
        <p className="max-w-[25.375em] text-[14px] leading-[20px] tracking-[-0.006em]">
          {rest.join(" ")}
        </p>
      ) : null}
    </div>
  );
}

function WhoWeAreSection({ content }: { content?: WhoWeAreContent | null }) {
  const c = content ?? DEFAULT_WHO_WE_ARE_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_WHO_WE_ARE_CONTENT.headline;
  const paragraphs =
    c.paragraphs && c.paragraphs.length > 0
      ? c.paragraphs
      : DEFAULT_WHO_WE_ARE_CONTENT.paragraphs;
  const closingNote =
    c.closingNote && c.closingNote.length > 0
      ? c.closingNote
      : DEFAULT_WHO_WE_ARE_CONTENT.closingNote;
  const logo = c.logo ?? DEFAULT_WHO_WE_ARE_CONTENT.logo;

  const asset = c.riveAsset;
  const useUploadedRive = asset?.mediaType === "rive" && asset?.riveUrl;
  const useUploadedImage = asset?.mediaType === "image" && asset?.image?.url;
  const riveSrc = useUploadedRive ? asset!.riveUrl! : DEFAULT_RIVE_SRC;

  return (
    <section id="who-we-are" className="relative z-0">
      <div className="border-b border-[#E5E7EB]">
        <div className="px-global">
          <div className="max-w-global md:py-section-md mx-auto flex flex-col items-center gap-4 border-x border-[#E5E7EB] py-8 text-center md:py-[24px]">
            {c.badge ? (
              <div data-badge className="flex items-center justify-center rounded-lg bg-white px-4 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                <span className="text-[12px] leading-4 font-medium">
                  {c.badge}
                </span>
              </div>
            ) : null}
            <h2
              data-reveal="words"
              className="max-w-[11em] md:tracking-[-0.03em]"
            >
              <RichHeading parts={headline} />
            </h2>
          </div>
        </div>
      </div>

      <div className="border-b border-[#E5E7EB]">
        <div className="px-global">
          <div className="max-w-global mx-auto flex flex-col items-stretch border-x border-[#E5E7EB] md:flex-row">
            <div className="flex flex-1 flex-col gap-6 border-b border-[#E5E7EB] px-4 py-8 md:border-r md:border-b-0 md:px-12 md:py-12">
              {logo?.url ? (
                <Image
                  src={logo.url}
                  alt={logo.alt || "Structurely"}
                  width={logo.width || 115}
                  height={logo.height || 24}
                  className="h-auto w-[91px]"
                />
              ) : null}

              <div className="flex flex-col gap-4">
                {paragraphs[0] ? (
                  <StackedParagraph text={paragraphs[0]} />
                ) : null}

                <hr className="border-[#E5E7EB]" />

                {paragraphs[1] ? (
                  <div className="flex flex-col gap-3">
                    <p className="max-w-[27.375em] text-[16px] leading-[26px] tracking-[-0.01em] text-[#202020]">
                      {paragraphs[1]}
                    </p>
                    <p className="font-figma-hand text-[16px] leading-6 font-bold tracking-[-0.02em] text-[#006FFF]">
                      <RichHeading parts={closingNote} />
                    </p>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex min-h-[400px] flex-1 items-stretch p-3 md:min-h-0">
              <div className="flex flex-1 items-center justify-center bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
                {useUploadedImage && asset?.image?.url ? (
                  <Image
                    src={asset.image.url}
                    alt={asset.image.alt}
                    width={asset.image.width || 600}
                    height={asset.image.height || 600}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Rive
                    src={riveSrc}
                    className="h-full w-full"
                    layout={
                      new Layout({ fit: Fit.Cover, layoutScaleFactor: 1 })
                    }
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAreSection;
