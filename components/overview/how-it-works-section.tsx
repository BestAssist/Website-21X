"use client";

import Image from "next/image";
import {
  RiveScrollNumberStates,
  RiveNumberStateItem,
} from "@/components/_ui/rive-scroll-number-states";
import type { HowItWorksContent } from "@/sanity/home-types";

const HOW_IT_WORKS_ICON_BASE = "/assets/overview/logos/how-it-works-icons";

export const DEFAULT_HOW_IT_WORKS_CONTENT: HowItWorksContent = {
  headline: "How it works.",
  features: [
    {
      title: "Human-like AI calls with leads",
      description:
        "Human-like AI voice agents handle inbound and outbound lead qualification calls, engage prospects naturally, and capture sales-ready opportunities.",
      pillLabels: ["Ring", "AI dialog", "Score", "CRM log"],
      iconImage: {
        url: `${HOW_IT_WORKS_ICON_BASE}/1.svg`,
        lqip: null,
        alt: "",
        width: 32,
        height: 28,
      },
      iconWidth: 32,
      iconHeight: 28,
    },
    {
      title: "Texting + drip campaigns",
      description:
        "Structurely AI automate follow-up, support two-way SMS conversations, and keep leads engaged throughout the sales funnel.",
      pillLabels: ["Trigger", "Drip", "Reply", "Re-engage"],
      iconImage: {
        url: `${HOW_IT_WORKS_ICON_BASE}/2.svg`,
        lqip: null,
        alt: "",
        width: 24,
        height: 21.2,
      },
      iconWidth: 24,
      iconHeight: 21,
    },
    {
      title: "Live transfers",
      description:
        "Real-time live transfers route qualified leads directly to your sales team, improving response speed, connection rates, and conversion opportunities.",
      pillLabels: ["Qualify", "Warm intro", "Bridge", "Agent"],
      iconImage: {
        url: `${HOW_IT_WORKS_ICON_BASE}/3.svg`,
        lqip: null,
        alt: "",
        width: 22,
        height: 21.99,
      },
      iconWidth: 22,
      iconHeight: 22,
    },
    {
      title: "Appointment setting",
      description:
        "Structurely AI appointment setting automates scheduling for qualified leads, integrates with calendars and CRMs, and helps sales teams book more meetings.",
      pillLabels: ["Intent", "Slots", "Book", "Remind"],
      iconImage: {
        url: `${HOW_IT_WORKS_ICON_BASE}/4.svg`,
        lqip: null,
        alt: "",
        width: 20,
        height: 20,
      },
      iconWidth: 20,
      iconHeight: 20,
    },
  ],
  riveSrc: { src: "/rive/home/new/2.riv" },
};

function HowItWorksIcon({
  src,
  width,
  height,
  alt,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="max-h-[40px] max-w-[40px] object-contain"
    />
  );
}

function HowItWorksSection({
  content,
}: {
  content?: HowItWorksContent | null;
}) {
  const c = content ?? DEFAULT_HOW_IT_WORKS_CONTENT;
  const features =
    c.features && c.features.length > 0
      ? c.features
      : DEFAULT_HOW_IT_WORKS_CONTENT.features;

  const items: RiveNumberStateItem[] = features.map((f) => ({
    title: f.title,
    description: f.description,
    features: f.pillLabels,
    icon: f.iconImage?.url ? (
      <HowItWorksIcon
        src={f.iconImage.url}
        width={f.iconWidth || f.iconImage.width || 32}
        height={f.iconHeight || f.iconImage.height || 32}
        alt={f.iconImage.alt}
      />
    ) : undefined,
  }));

  return (
    <div className="px-global">
      <section
        id="how-it-works"
        className="max-w-global mx-auto border-x border-[#E5E7EB]"
      >
        <div className="flex flex-col items-center justify-center border-b border-[#E5E7EB] px-4 py-8 md:px-24 md:py-16">
          <h2 data-reveal="words" className="max-w-[10em] text-center">
            {c.headline}
          </h2>
        </div>

        <div className="w-full">
          <RiveScrollNumberStates
            items={items}
            src={c.riveSrc?.src}
            iconWrapperClassName="md:hidden"
          />
        </div>
      </section>
    </div>
  );
}

export default HowItWorksSection;
