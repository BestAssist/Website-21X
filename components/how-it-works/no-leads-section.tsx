import type { CSSProperties } from "react";
import type { NoLeadsContent } from "@/sanity/how-it-works-types";

export const DEFAULT_NO_LEADS_CONTENT: NoLeadsContent = {
  bannerText: "No lead is forgotten.",
};

/**
 * A banner written as a sequence ("Message → Call attempt → … → Appointment booked") is shown as a
 * flow: numbered stops on a line, labels zigzagging above and below it, a soft light gliding along the
 * line and each stop lighting up in turn, ending on the last one (styles in components/21x/reskin.css).
 * The "rk-flow-vertical" class keeps it top to bottom at every width.
 */
export function FlowSteps({ steps, className }: { steps: string[]; className?: string }) {
  return (
    <div
      className={className ? `rk-flow ${className}` : "rk-flow"}
      style={{ ["--rk-steps" as string]: steps.length } as CSSProperties}
    >
      <ol className="rk-flow-list">
        {steps.map((step, index) => (
          <li
            key={`${index}-${step}`}
            className="rk-flow-step"
            style={{ ["--i" as string]: index } as CSSProperties}
          >
            <span className="rk-flow-dot" aria-hidden>
              {index === steps.length - 1 ? (
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.5 8.5l3 3 6-7" />
                </svg>
              ) : (
                index + 1
              )}
            </span>
            <span className="rk-flow-label">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The stops of a banner written as a sequence; one entry when it is plain text. */
export function flowStops(bannerText: string): string[] {
  return bannerText
    .split(/\s*(?:→|->)\s*/)
    .map((step) => step.trim())
    .filter(Boolean);
}

function NoLeadsSection({ content }: { content?: NoLeadsContent | null }) {
  const c = content ?? DEFAULT_NO_LEADS_CONTENT;
  const bannerText = c.bannerText || DEFAULT_NO_LEADS_CONTENT.bannerText;
  const steps = flowStops(bannerText);

  return (
    <div className="px-global">
      <section
        id="no-leads"
        className="max-w-global relative z-0 mx-auto border-x"
      >
        {steps.length > 1 ? (
          <FlowSteps steps={steps} />
        ) : (
          <div className="flex items-center justify-center bg-[#009a44] py-6">
            <span className="text-[14px] leading-5 tracking-[-0.01em] text-white">
              {bannerText}
            </span>
          </div>
        )}
      </section>
    </div>
  );
}

export default NoLeadsSection;
