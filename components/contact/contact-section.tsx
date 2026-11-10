import { Text21X } from "@/components/_ui/rich-heading";
import { HubSpotFormEmbed } from "@/components/_common/hubspot-form-embed";
import { RESKIN_HUBSPOT_IFRAME_CSS } from "@/components/21x/reskin-hubspot";
import type { ContactHeaderContent } from "@/sanity/contact-types";

export const DEFAULT_CONTACT_HEADER_CONTENT: ContactHeaderContent = {
  badge: "Contact sales",
  headline: [
    { text: "Let's improve your ", highlight: false, lineBreakAfter: false },
    { text: "lead conversion.", highlight: true, lineBreakAfter: false },
  ],
  formLoadErrorMessage:
    "We could not load the form right now. Please refresh and try again.",
};

export default function ContactSection({
  content,
}: {
  content?: ContactHeaderContent | null;
}) {
  const c = content ?? DEFAULT_CONTACT_HEADER_CONTENT;
  const headline =
    c.headline && c.headline.length > 0
      ? c.headline
      : DEFAULT_CONTACT_HEADER_CONTENT.headline;
  const loadErrorMessage =
    c.formLoadErrorMessage ||
    DEFAULT_CONTACT_HEADER_CONTENT.formLoadErrorMessage;

  return (
    <section id="partners-contact" className="relative z-0">
      <div className="px-global">
        <div className="rk-split max-w-global mx-auto border-x border-t border-[#E5E7EB]">
          <div className="rk-split-head flex flex-col items-center gap-8 px-6 py-8 md:px-24 md:py-16">
            <div className="flex w-full max-w-[46.375em] flex-col items-center gap-4">
              {c.badge ? (
                <div
                  data-badge
                  className="rounded-lg bg-white px-4 py-2 text-[12px] leading-[16px] font-medium text-[#646464] shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_-0.5px_rgba(51,51,51,0.05),0_3px_3px_-1.5px_rgba(51,51,51,0.05),0_6px_6px_-3px_rgba(51,51,51,0.05),0_12px_12px_-6px_rgba(51,51,51,0.05),0_24px_24px_-12px_rgba(51,51,51,0.05)]"
                >
                  {c.badge}
                </div>
              ) : null}
              <h1 data-reveal="words" className="max-w-[13.85em] text-center">
                {/*
                 * The original treatment renders the highlighted run only on md+
                 * (`md:text-[#006FFF]`). RichHeading applies brand blue at all sizes.
                 * To preserve the responsive behavior we render parts manually here.
                 */}
                {headline.map((part, i) => (
                  <span
                    key={`${i}-${part.text}`}
                    className={part.highlight ? "md:text-[#006FFF]" : undefined}
                  >
                    <Text21X text={part.text} />
                  </span>
                ))}
              </h1>
            </div>
          </div>

          <div className="rk-split-form relative flex flex-col items-center border-t border-[#E5E7EB] px-3 py-10 md:px-12">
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

            <HubSpotFormEmbed
              variant="contactHeader"
              className="flex w-full max-w-[34.5em] flex-col items-center"
              iframeCss={RESKIN_HUBSPOT_IFRAME_CSS}
              loadErrorMessage={loadErrorMessage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
