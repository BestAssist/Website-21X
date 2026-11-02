"use client";

import React from "react";
import { ChipIcon } from "@/components/_ui/chip-icons";
import { RichHeading } from "@/components/_ui/rich-heading";
import type {
  IconChipContent,
  SmartOutreachContent,
} from "@/sanity/home-types";

export const DEFAULT_SMART_OUTREACH_CONTENT: SmartOutreachContent = {
  badge: "Smart outreach",
  headline: [
    { text: "Powerful tools to ", highlight: false, lineBreakAfter: false },
    { text: "grow your", highlight: true, lineBreakAfter: false },
    { text: " pipeline.", highlight: false, lineBreakAfter: false },
  ],
  rowOneChips: [
    {
      label: "Power Auto Dialer",
      color: "#006FFF",
      iconKey: "powerAutoDialer",
    },
    {
      label: "Qualifying Conversations",
      color: "#FC2945",
      iconKey: "qualifyingConversations",
    },
    {
      label: "Appointment Setting",
      color: "#5CB05B",
      iconKey: "appointmentSetting",
    },
    {
      label: "Local Phone Numbers",
      color: "#196BCA",
      iconKey: "localPhoneNumbers",
    },
    {
      label: "Qualified Live Transfers",
      color: "#E4981D",
      iconKey: "qualifiedLiveTransfers",
    },
    {
      label: "Followup Sales Assistant",
      color: "#C834D0",
      iconKey: "followupSalesAssistant",
    },
    {
      label: "Task Creation + Notifications",
      color: "#7834BB",
      iconKey: "taskCreationNotifications",
    },
    {
      label: "Local Phone Numbers",
      color: "#196BCA",
      iconKey: "localPhoneNumbers",
    },
    {
      label: "Drip Followup Campaigns",
      color: "#FF5E00",
      iconKey: "dripFollowupCampaigns",
    },
  ],
  rowTwoChips: [
    {
      label: "Qualified Live Transfers",
      color: "#E4981D",
      iconKey: "qualifiedLiveTransfers",
    },
    {
      label: "Local Phone Numbers",
      color: "#196BCA",
      iconKey: "localPhoneNumbers",
    },
    {
      label: "Power Auto Dialer",
      color: "#006FFF",
      iconKey: "powerAutoDialer",
    },
    {
      label: "Qualifying Conversations",
      color: "#FC2945",
      iconKey: "qualifyingConversations",
    },
    {
      label: "Appointment Setting",
      color: "#5CB05B",
      iconKey: "appointmentSetting",
    },
    {
      label: "Drip Followup Campaigns",
      color: "#FF5E00",
      iconKey: "dripFollowupCampaigns",
    },
    {
      label: "Followup Sales Assistant",
      color: "#C834D0",
      iconKey: "followupSalesAssistant",
    },
    {
      label: "Task Creation + Notifications",
      color: "#7834BB",
      iconKey: "taskCreationNotifications",
    },
  ],
};

function FeatureChip({ label, color, iconKey }: IconChipContent) {
  return (
    <div
      className="flex shrink-0 items-center gap-2 rounded-xl bg-[#FAFAFA] px-3 py-2 shadow-md"
      style={{ border: `1px solid ${color}` }}
    >
      <ChipIcon iconKey={iconKey} color={color} />
      <span className="text-base leading-6 font-medium tracking-[-0.02em] whitespace-nowrap text-[#202020]">
        {label}
      </span>
    </div>
  );
}

function MarqueeRow({
  chips,
  reverse = false,
}: {
  chips: IconChipContent[];
  reverse?: boolean;
}) {
  const doubled = [...chips, ...chips];
  return (
    <div className="w-full">
      <div
        className={`flex gap-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ width: "max-content" }}
      >
        {doubled.map((chip, i) => (
          <FeatureChip key={`${chip.label}-${i}`} {...chip} />
        ))}
      </div>
    </div>
  );
}

function SmartOutreachSection({
  content,
}: {
  content?: SmartOutreachContent | null;
}) {
  const c = content ?? DEFAULT_SMART_OUTREACH_CONTENT;
  const rowOne =
    c.rowOneChips && c.rowOneChips.length > 0
      ? c.rowOneChips
      : DEFAULT_SMART_OUTREACH_CONTENT.rowOneChips;
  const rowTwo =
    c.rowTwoChips && c.rowTwoChips.length > 0
      ? c.rowTwoChips
      : DEFAULT_SMART_OUTREACH_CONTENT.rowTwoChips;

  return (
    <section className="overflow-hidden border-[#E5E7EB]">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="flex flex-col items-center gap-3 px-6 pt-8 text-center md:px-24 md:pt-16 md:pb-4">
            <div className="inline-flex items-center gap-1 rounded-lg bg-white px-4 py-2 text-xs leading-4 font-medium text-[#646464] shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
              {c.badge}
            </div>
            <h2 data-reveal="words" className="max-w-[11em] text-center">
              <RichHeading parts={c.headline} />
            </h2>
          </div>

          <div className="flex flex-col gap-4 overflow-hidden pt-4 pb-16 md:pt-12">
            <MarqueeRow chips={rowOne} />
            <MarqueeRow chips={rowTwo} reverse />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SmartOutreachSection;
