"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import Separator from "../_ui/separator";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { IntelligentQualificationContent } from "@/sanity/how-it-works-types";

export const DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT: IntelligentQualificationContent = {
  headline: [
    {
      text: "Intelligent qualification & decisioning",
      highlight: false,
      lineBreakAfter: false,
    },
  ],
  chip: "Structurely AI evaluates in real time",
  signals: [
    {
      label: "Urgency",
      icon: {
        url: "/assets/how-it-works/intelligent-section-logos/1.svg",
        lqip: null,
        alt: "Urgency",
        width: 20,
        height: 20,
      },
    },
    {
      label: "Readiness",
      icon: {
        url: "/assets/how-it-works/intelligent-section-logos/2.svg",
        lqip: null,
        alt: "Readiness",
        width: 20,
        height: 20,
      },
    },
    {
      label: "Budget/timing signals",
      icon: {
        url: "/assets/how-it-works/intelligent-section-logos/3.svg",
        lqip: null,
        alt: "Budget/timing signals",
        width: 20,
        height: 20,
      },
    },
    {
      label: "Objections",
      icon: {
        url: "/assets/how-it-works/intelligent-section-logos/4.svg",
        lqip: null,
        alt: "Objections",
        width: 20,
        height: 20,
      },
    },
    {
      label: "Disengagement patterns",
      icon: {
        url: "/assets/how-it-works/intelligent-section-logos/5.svg",
        lqip: null,
        alt: "Disengagement patterns",
        width: 20,
        height: 20,
      },
    },
  ],
  chevronIcon: {
    url: "/assets/overview/logos/chevron-down.svg",
    lqip: null,
    alt: "Arrow",
    width: 16,
    height: 16,
  },
  routingIntro: "the system:",
  routingOptions: [
    { text: "Books appointments" },
    { text: "Routes to specific reps" },
    { text: "Nurtures longer-term leads" },
    { text: "Escalates high-intent prospects" },
  ],
};

function SignalCard({
  label,
  iconUrl,
  iconAlt,
  iconWidth,
  iconHeight,
}: {
  label: string;
  iconUrl: string;
  iconAlt: string;
  iconWidth: number;
  iconHeight: number;
}) {
  return (
    <div className="rk-signal flex items-center gap-2 rounded-[10px] bg-white px-3 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
      <Image
        src={iconUrl}
        alt={iconAlt}
        width={iconWidth || 20}
        height={iconHeight || 20}
      />
      <span className="text-[14px] leading-5 tracking-[-0.006em]">{label}</span>
    </div>
  );
}

function IntelligentQualificationSection({
  content,
}: {
  content?: IntelligentQualificationContent | null;
}) {
  const c = content ?? DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT.headline;
  const signalsRaw =
    c.signals && c.signals.length > 0
      ? c.signals
      : DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT.signals;
  const routingOptions =
    c.routingOptions && c.routingOptions.length > 0
      ? c.routingOptions
      : DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT.routingOptions;
  const chip = c.chip || DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT.chip;
  const routingIntro =
    c.routingIntro || DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT.routingIntro;
  const chevron =
    c.chevronIcon ?? DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT.chevronIcon;

  // Resolve missing icon urls from defaults so blank entries still render.
  const signals = signalsRaw.map((signal, i) => {
    const fallback = DEFAULT_INTELLIGENT_QUALIFICATION_CONTENT.signals[i];
    const icon = signal.icon?.url ? signal.icon : fallback?.icon ?? null;
    return { label: signal.label, icon };
  });

  const SignalRow = ({
    items,
  }: {
    items: typeof signals;
  }) => (
    <>
      {items.map((s, i) =>
        s.icon?.url ? (
          <SignalCard
            key={`${i}-${s.label}`}
            label={s.label}
            iconUrl={s.icon.url}
            iconAlt={s.icon.alt || s.label}
            iconWidth={s.icon.width || 20}
            iconHeight={s.icon.height || 20}
          />
        ) : null,
      )}
    </>
  );

  return (
    <div className="px-global">
      <section
        id="intelligent-qualification"
        className="max-w-global relative z-0 mx-auto border-x border-[#E5E7EB]"
      >
        <div className="max-w-global pt-section-md mx-auto flex flex-col items-center">
          <div className="flex w-full flex-col items-center gap-3 text-center">
            <h2 data-reveal="words" className="md:max-w-[10.4em]">
              <RichHeading parts={headline} />
            </h2>
          </div>

          <div className="flex w-full flex-col items-center">
            <div className="mt-6 flex rounded-t-xl border-t border-r border-l border-[#E5E7EB] bg-white px-3 py-2 md:mt-16">
              <span className="text-[14px] leading-5 tracking-[-0.01em]">
                {chip}
              </span>
            </div>
            <div className="w-screen">
              <Separator />
            </div>
            <div className="rk-signals w-full border-[#E5E7EB] bg-[#FAFAFA]">
              <div className="hidden md:flex md:flex-wrap md:justify-center md:gap-6 md:px-6 md:py-6">
                <SignalRow items={signals} />
              </div>

              {/* Mobile layout: rows of 2 separated by borders, last centered */}
              <div className="flex flex-col md:hidden">
                <div className="flex justify-center gap-4 py-6">
                  <SignalRow items={signals.slice(0, 2)} />
                </div>
                {signals.length > 2 ? (
                  <>
                    <div className="h-px w-full bg-[#E5E7EB]" />
                    <div className="flex justify-center gap-4 py-6">
                      <SignalRow items={signals.slice(2, 4)} />
                    </div>
                  </>
                ) : null}
                {signals.length > 4 ? (
                  <>
                    <div className="h-px w-full bg-[#E5E7EB]" />
                    <div className="flex justify-center py-6">
                      <SignalRow items={signals.slice(4)} />
                    </div>
                  </>
                ) : null}
              </div>
            </div>

            <div className="flex w-full items-center">
              <div className="h-px flex-1 bg-[#E5E7EB]" />
              <div className="rk-chevron flex h-[24px] w-[28.8px] items-center justify-center rounded-[6px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)] md:h-[40px] md:w-[48px] md:rounded-[10px] md:p-2">
                {chevron?.url ? (
                  <Image
                    src={chevron.url}
                    alt={chevron.alt || "Arrow"}
                    width={chevron.width || 16}
                    height={chevron.height || 16}
                    className="h-[16px] w-[16px] md:h-[24px] md:w-[24px]"
                  />
                ) : null}
              </div>
              <div className="h-px flex-1 bg-[#E5E7EB]" />
            </div>

            <div className="w-full items-center justify-center border-b border-[#E5E7EB] py-6 md:flex md:px-6">
              <p className="text-center text-[16px] leading-[26px] tracking-[-0.01em]">
                <span className="text-foreground">
                  Based on predefined routing logic,{" "}
                </span>
                <span className="text-heading">{routingIntro}</span>
              </p>
            </div>

            <div className="rk-grid rk-actions grid w-full grid-cols-1 sm:grid-cols-2">
              {routingOptions.map((option, index) => (
                <div
                  key={`${index}-${option.text}`}
                  className={cn(
                    "group flex cursor-default items-center border-b px-5 py-4 transition-all duration-300 hover:border-b-[#006FFF] hover:bg-white active:border-b-[#006FFF] active:bg-white sm:border-r sm:border-r-[#E5E7EB] md:px-8 md:py-8",
                    index < routingOptions.length - 1
                      ? "border-[#E5E7EB]"
                      : "border-transparent",
                  )}
                >
                  <span className="text-[14px] leading-[24px] tracking-[-0.01em] text-[#646464] transition-colors duration-300 group-hover:text-[#202020] group-active:text-[#202020] md:text-[16px] md:leading-[26px]">
                    {option.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IntelligentQualificationSection;
