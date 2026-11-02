import { IconStepsRow } from "@/components/_ui/icon-steps-row";
import Separator from "../_ui/separator";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { CrmSynchronizationContent } from "@/sanity/how-it-works-types";

export const DEFAULT_CRM_SYNCHRONIZATION_CONTENT: CrmSynchronizationContent = {
  headline: [
    { text: "CRM", highlight: true, lineBreakAfter: false },
    { text: " ", highlight: false, lineBreakAfter: false },
    { text: "synchronization", highlight: true, lineBreakAfter: false },
  ],
  chip: "Every",
  steps: [
    {
      label: "Message",
      icon: {
        url: "/assets/how-it-works/footer-logo/1.svg",
        lqip: null,
        alt: "Message",
        width: 24,
        height: 24,
      },
    },
    {
      label: "Call attempt",
      icon: {
        url: "/assets/how-it-works/footer-logo/2.svg",
        lqip: null,
        alt: "Call attempt",
        width: 24,
        height: 24,
      },
    },
    {
      label: "Response",
      icon: {
        url: "/assets/how-it-works/footer-logo/3.svg",
        lqip: null,
        alt: "Response",
        width: 24,
        height: 24,
      },
    },
    {
      label: "Qualification update",
      icon: {
        url: "/assets/how-it-works/footer-logo/4.svg",
        lqip: null,
        alt: "Qualification update",
        width: 24,
        height: 24,
      },
    },
    {
      label: "Appointment booked",
      icon: {
        url: "/assets/how-it-works/footer-logo/5.svg",
        lqip: null,
        alt: "Appointment booked",
        width: 24,
        height: 24,
      },
    },
  ],
  closingLines: [
    "Is recorded inside your CRM.",
    "Sales teams see complete context.",
  ],
};

function CrmSynchronizationSection({
  content,
}: {
  content?: CrmSynchronizationContent | null;
}) {
  const c = content ?? DEFAULT_CRM_SYNCHRONIZATION_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_CRM_SYNCHRONIZATION_CONTENT.headline;
  const stepsRaw =
    c.steps && c.steps.length > 0
      ? c.steps
      : DEFAULT_CRM_SYNCHRONIZATION_CONTENT.steps;
  const closingLines =
    c.closingLines && c.closingLines.length > 0
      ? c.closingLines
      : DEFAULT_CRM_SYNCHRONIZATION_CONTENT.closingLines;
  const chip = c.chip || DEFAULT_CRM_SYNCHRONIZATION_CONTENT.chip;

  // Resolve missing icon urls from defaults so blank entries still render.
  const steps = stepsRaw.map((step, i) => {
    const fallback = DEFAULT_CRM_SYNCHRONIZATION_CONTENT.steps[i];
    const icon = step.icon?.url ? step.icon : fallback?.icon ?? null;
    return { label: step.label, icon };
  });

  return (
    <div className="px-global">
      <section
        id="crm-synchronization"
        className="max-w-global relative z-0 mx-auto border-x border-[#E5E7EB]"
      >
        <div className="py-section-md flex flex-col items-center gap-3 px-6 md:px-24">
          <h2 data-reveal="words" className="max-w-[12em] text-center">
            <RichHeading parts={headline} />
          </h2>
        </div>

        <div className="flex flex-col items-center">
          <div className="rounded-t-xl border border-b-0 border-[#E5E7EB] bg-white px-4 py-2">
            <span className="text-foreground text-[14px] leading-5 tracking-[-0.01em]">
              {chip}
            </span>
          </div>
        </div>

        <div className="mr-[calc(50%-50vw)] ml-[calc(50%-50vw)] w-screen">
          <Separator />
        </div>
        <IconStepsRow
          items={steps.map((step, i) => ({
            key: `${i}-${step.label}`,
            label: step.label,
            icon: step.icon?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={step.icon.url}
                alt={step.icon.alt || step.label}
                width={step.icon.width || 24}
                height={step.icon.height || 24}
                className="shrink-0"
              />
            ) : null,
          }))}
        />

        <div className="flex flex-col items-center gap-3 border-t border-[#E5E7EB] px-6 py-6 md:px-24">
          {closingLines[0] ? (
            <p className="text-center text-[14px] leading-5 tracking-[-0.01em]">
              {closingLines[0]}
            </p>
          ) : null}
          {closingLines[1] ? (
            <p className="text-center text-[16px] leading-6 font-bold tracking-[-0.02em]">
              <span className="text-[#006FFF] underline">{closingLines[1]}</span>
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default CrmSynchronizationSection;
