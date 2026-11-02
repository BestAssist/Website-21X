"use client";

import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { PersistentFollowUpContent } from "@/sanity/how-it-works-types";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_BG_URL = "/assets/how-it-works/follow-up-bg.png";

/** GSAP-driven width/color treatments stay in code; only `text` comes from CMS. */
const TIMELINE_STYLES = [
  { lineWidthClass: "w-[8%]", mobileLineWidth: undefined },
  { lineWidthClass: "w-[25%]", mobileLineWidth: 32 },
  { lineWidthClass: "w-[42%]", mobileLineWidth: 55 },
  { lineWidthClass: "w-1/2", mobileLineWidth: 77 },
] as const;

export const DEFAULT_PERSISTENT_FOLLOW_UP_CONTENT: PersistentFollowUpContent = {
  headline: [
    { text: "Persistent ", highlight: false, lineBreakAfter: false },
    { text: "follow-up", highlight: true, lineBreakAfter: false },
  ],
  rightColumn: [
    {
      text: "Most follow-ups stop too early..",
      highlight: false,
      lineBreakAfter: true,
    },
    {
      text: "Structurely AI doesn't.",
      highlight: true,
      lineBreakAfter: false,
    },
  ],
  chip: "Structurely AI:",
  timeline: [
    { text: "Executes long-tail follow-up sequences" },
    { text: "Adjusts messaging over time" },
    { text: "Re-engages dormant leads" },
    { text: "Tracks responsiveness trends" },
  ],
  backgroundImage: {
    url: DEFAULT_BG_URL,
    lqip: null,
    alt: "",
    width: 0,
    height: 0,
  },
};

function ArrowHead({ fill }: { fill: string }) {
  return (
    <svg
      width="7"
      height="7"
      viewBox="0 0 7 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path d="M3.5 0L6.39711 3.5L3.5 7L0.602886 3.5L3.5 0Z" fill={fill} />
    </svg>
  );
}

function PersistentFollowUpSection({
  content,
}: {
  content?: PersistentFollowUpContent | null;
}) {
  const c = content ?? DEFAULT_PERSISTENT_FOLLOW_UP_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_PERSISTENT_FOLLOW_UP_CONTENT.headline;
  const rightColumn =
    c.rightColumn && c.rightColumn.length > 0
      ? c.rightColumn
      : DEFAULT_PERSISTENT_FOLLOW_UP_CONTENT.rightColumn;
  const timeline =
    c.timeline && c.timeline.length > 0
      ? c.timeline
      : DEFAULT_PERSISTENT_FOLLOW_UP_CONTENT.timeline;
  const chip = c.chip || DEFAULT_PERSISTENT_FOLLOW_UP_CONTENT.chip;
  const bgUrl = c.backgroundImage?.url || DEFAULT_BG_URL;

  const pinRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileLineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const el = pinRef.current;
      if (!el) return;

      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom center",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const index = Math.min(
            timeline.length - 1,
            Math.floor(progress * timeline.length),
          );
          setActiveIndex(index);
        },
      });
    },
    { scope: pinRef, dependencies: [timeline.length] },
  );

  useGSAP(
    () => {
      timeline.forEach((_, i) => {
        const lineEl = lineRefs.current[i];
        const mobileEl = mobileLineRefs.current[i];
        const shouldShow = i <= activeIndex;
        if (lineEl) {
          gsap.to(lineEl, {
            scaleX: shouldShow ? 1 : 0,
            duration: 0.5,
            ease: "power2.out",
            transformOrigin: "left center",
          });
        }
        if (mobileEl) {
          gsap.to(mobileEl, {
            scaleX: shouldShow ? 1 : 0,
            duration: 0.5,
            ease: "power2.out",
            transformOrigin: "left center",
          });
        }
      });
    },
    { dependencies: [activeIndex, timeline.length] },
  );

  return (
    <div className="px-global">
      <section
        id="persistent-follow-up"
        className="max-w-global relative z-0 mx-auto border-x border-[#E5E7EB]"
      >
        <div className="flex flex-col items-center gap-3 px-6 py-[24px] sm:flex-row sm:justify-between md:items-start md:gap-6 md:px-12 md:py-[64px]">
          <h2 data-reveal="words">
            <RichHeading parts={headline} />
          </h2>
          <div className="flex shrink-0 flex-col items-center gap-1 md:items-end">
            {rightColumn.map((part, i) => (
              <span
                key={`${i}-${part.text}`}
                className={
                  part.highlight
                    ? "font-figma-hand text-center text-[16px] leading-6 font-bold tracking-[-0.02em] text-[#006FFF] underline"
                    : "text-foreground block text-[16px] leading-[26px] tracking-[-0.01em] md:text-right"
                }
              >
                {part.text}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="rounded-t-xl border-t border-r border-l border-[#E5E7EB] bg-white px-4 py-1">
            <span className="text-foreground text-[14px] leading-5 tracking-[-0.01em]">
              {chip}
            </span>
          </div>
        </div>

        <div className="flex flex-col" ref={pinRef}>
          <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
            {timeline.map((row, index) => {
              const isActive = activeIndex === index;
              const styles = TIMELINE_STYLES[index] ?? TIMELINE_STYLES[0];
              return (
                <div
                  key={`${index}-${row.text}`}
                  className="relative flex items-center overflow-hidden py-6"
                >
                  <div
                    className="pointer-events-none absolute inset-0 bg-white transition-opacity duration-300"
                    style={{
                      backgroundImage: `url('${bgUrl}')`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right center",
                      backgroundSize: "auto 100%",
                      opacity: isActive ? 1 : 0,
                    }}
                    aria-hidden
                  />
                  <div className="relative z-10 flex flex-1 items-center">
                    <div
                      className={`hidden shrink-0 md:flex ${styles.lineWidthClass} items-center`}
                    >
                      <div className="relative min-h-px flex-1 overflow-hidden">
                        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#E5E7EB]" />
                        <div
                          ref={(el) => {
                            lineRefs.current[index] = el;
                          }}
                          className={cn(
                            "absolute top-1/2 left-0 h-px w-full -translate-y-1/2",
                            isActive ? "bg-[#202020]" : "bg-[#E5E7EB]",
                          )}
                          style={{
                            transform: "scaleX(0)",
                            transformOrigin: "left center",
                          }}
                          aria-hidden
                        />
                      </div>
                      <ArrowHead fill={isActive ? "#202020" : "#E5E7EB"} />
                    </div>

                    <div className="flex shrink-0 items-center pl-3 md:hidden">
                      <div
                        className="relative min-h-px overflow-hidden"
                        style={{ width: styles.mobileLineWidth ?? 32 }}
                      >
                        <div className="absolute inset-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#E5E7EB]" />
                        <div
                          ref={(el) => {
                            mobileLineRefs.current[index] = el;
                          }}
                          className={cn(
                            "absolute top-1/2 left-0 h-px w-full -translate-y-1/2",
                            isActive ? "bg-[#202020]" : "bg-[#E5E7EB]",
                          )}
                          style={{
                            transform: "scaleX(0)",
                            transformOrigin: "left center",
                          }}
                          aria-hidden
                        />
                      </div>
                      <ArrowHead fill={isActive ? "#202020" : "#E5E7EB"} />
                    </div>

                    <span
                      className={`ml-3 text-[16px] leading-[26px] tracking-[-0.02em] transition-colors duration-300 ${
                        isActive ? "text-heading" : "text-foreground"
                      }`}
                    >
                      {row.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PersistentFollowUpSection;
