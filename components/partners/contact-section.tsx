import { HubSpotFormEmbed } from "@/components/_common/hubspot-form-embed";
import { TryAgentForm } from "@/components/21x/try/agent-picker-form";
import { RichHeading } from "@/components/_ui/rich-heading";
import type { TryContactContent, TryContactPageSlotContent } from "@/sanity/try-types";

type ContactSectionProps =
  | { embedMode: true; content?: TryContactPageSlotContent | null }
  | { embedMode?: false; content?: TryContactContent | null; agentPicker?: boolean };

const FORM_ICON = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15 2H9C8.44772 2 8 2.44772 8 3V5C8 5.55228 8.44772 6 9 6H15C15.5523 6 16 5.55228 16 5V3C16 2.44772 15.5523 2 15 2Z"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H8"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 12V11H15V12"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11 17H13"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 11V17"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CHEVRON_ICON = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="rotate-90 md:rotate-0"
  >
    <path
      d="M6 17L11 12L6 7"
      stroke="#006FFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 17L18 12L13 7"
      stroke="#006FFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PHONE_ICON = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14 14C14.5304 14 15.0391 13.7893 15.4142 13.4142C15.7893 13.0391 16 12.5304 16 12V8H14"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 17C22 17.5304 21.7893 18.0391 21.4142 18.4142C21.0391 18.7893 20.5304 19 20 19H6.828C6.29761 19.0001 5.78899 19.2109 5.414 19.586L3.212 21.788C3.1127 21.8873 2.9862 21.9549 2.84849 21.9823C2.71077 22.0097 2.56803 21.9956 2.43831 21.9419C2.30858 21.8881 2.1977 21.7971 2.11969 21.6804C2.04167 21.5637 2.00002 21.4264 2 21.286V5C2 4.46957 2.21071 3.96086 2.58579 3.58579C2.96086 3.21071 3.46957 3 4 3H20C20.5304 3 21.0391 3.21071 21.4142 3.58579C21.7893 3.96086 22 4.46957 22 5V17Z"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 14C8.53043 14 9.03914 13.7893 9.41421 13.4142C9.78929 13.0391 10 12.5304 10 12V8H8"
      stroke="#006FFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DEFAULT_TRY_CONTACT_CONTENT: TryContactContent = {
  badge: "Try the AI",
  headline: [
    { text: "Experience ", highlight: false, lineBreakAfter: false },
    { text: "Structurely AI", highlight: true, lineBreakAfter: false },
    { text: " for yourself.", highlight: false, lineBreakAfter: false },
  ],
  step1Title: "Step 1",
  step1Body:
    "Fill out the form and select which type of conversation you'd like to test as if you were a real lead.",
  step2Title: "Step 2",
  step2Body:
    "Receive a text and call from Structurely AI. Proceed with a normal conversation, but feel free to test its limits. And update the form of course",
  formLoadErrorMessage:
    "We could not load the form right now. Please refresh and try again.",
};

export default function ContactSection(props: ContactSectionProps) {
  if (props.embedMode === true) {
    const content = props.content;
    const loadErrorMessage =
      (typeof content?.formLoadErrorMessage === "string" &&
        content.formLoadErrorMessage.trim().length > 0 &&
        content.formLoadErrorMessage) ||
      DEFAULT_TRY_CONTACT_CONTENT.formLoadErrorMessage;
    const ariaLabel =
      typeof content?.formName === "string" && content.formName.trim().length > 0
        ? content.formName.trim()
        : undefined;

    return (
      <section className="relative z-0">
        <div className="px-global">
          <div className="max-w-global mx-auto border-x border-t border-[#E5E7EB]">
            <div className="flex flex-col items-center gap-8 px-6 py-10 md:px-24 md:py-16">
              <HubSpotFormEmbed
                variant="tryContact"
                className="flex w-full max-w-[34.5em] flex-col items-center"
                loadErrorMessage={loadErrorMessage}
                ariaLabel={ariaLabel}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const marketing = props as { embedMode?: false; content?: TryContactContent | null; agentPicker?: boolean };
  const c = marketing.content ?? DEFAULT_TRY_CONTACT_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_TRY_CONTACT_CONTENT.headline;
  const step1Title = c.step1Title || DEFAULT_TRY_CONTACT_CONTENT.step1Title;
  const step1Body = c.step1Body || DEFAULT_TRY_CONTACT_CONTENT.step1Body;
  const step2Title = c.step2Title || DEFAULT_TRY_CONTACT_CONTENT.step2Title;
  const step2Body = c.step2Body || DEFAULT_TRY_CONTACT_CONTENT.step2Body;
  const loadErrorMessage =
    c.formLoadErrorMessage ||
    DEFAULT_TRY_CONTACT_CONTENT.formLoadErrorMessage;

  return (
    <section id="partners-contact" className="relative z-0">
      <div className="px-global">
        <div className="rk-split max-w-global mx-auto border-x border-b border-[#E5E7EB]">
          <div className="rk-split-head flex flex-col items-center gap-8 px-6 py-8 md:px-24 md:py-16">
            <div className="flex w-full max-w-[46.375em] flex-col items-center gap-4">
              {c.badge ? (
                <div data-badge className="rounded-lg bg-white px-4 py-2 text-[12px] leading-[16px] font-medium text-[#646464] shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                  {c.badge}
                </div>
              ) : null}
              <h1 data-reveal="words" className="max-w-[13.85em] text-center">
                <RichHeading parts={headline} />
              </h1>
            </div>
          </div>

          <div className="rk-split-steps relative border-t border-[#E5E7EB] bg-[#FAFAFA]">
            <div className="rk-grid flex divide-y divide-[#E5E7EB] max-md:flex-col md:divide-x md:divide-y-0">
              <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-white px-8 py-8 pb-10 md:pb-8">
                <div className="flex items-center gap-2 rounded-[10px] bg-white px-3 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                  {FORM_ICON}
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-center font-medium tracking-[-0.01em] text-[#202020]">
                    {step1Title}
                  </p>
                  <p className="max-w-[25.5em] text-center text-[0.875rem] leading-[1.714em] font-medium tracking-[-0.01em] text-[#646464]">
                    {step1Body}
                  </p>
                </div>
              </div>

              <div className="rk-step-arrow relative border-0!">
                <div className="absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 scale-80 flex-col items-center gap-0 border-0! md:scale-100">
                  <div className="flex items-center gap-2 rounded-[10px] bg-white px-3 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                    {CHEVRON_ICON}
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-white px-8 py-8 pt-10 md:pt-8">
                <div className="flex items-center gap-2 rounded-[10px] bg-white px-3 py-2 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]">
                  {PHONE_ICON}
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-center font-medium tracking-[-0.01em] text-[#202020]">
                    {step2Title}
                  </p>
                  <p className="max-w-[25.5em] text-center text-[0.875rem] leading-[1.714em] font-medium tracking-[-0.01em] text-[#646464]">
                    {step2Body}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rk-split-form relative flex flex-col items-center border-t border-[#E5E7EB] px-5 py-10 pt-2 md:px-12 md:pt-6">
            <svg
              className="absolute top-0 left-0"
              height="132"
              viewBox="0 0 1 132"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="1"
            >
              <path
                d="M0.5 0L0.5 132"
                stroke="url(#contact-gradient)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient
                  id="contact-gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="132"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#006FFF" />
                  <stop offset="1" stopColor="#006FFF" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {marketing.agentPicker ? (
              <TryAgentForm className="flex w-full max-w-[34.5em] flex-col items-center" loadErrorMessage={loadErrorMessage} />
            ) : (
              <HubSpotFormEmbed
                variant="tryContact"
                className="flex w-full max-w-[34.5em] flex-col items-center"
                loadErrorMessage={loadErrorMessage}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
