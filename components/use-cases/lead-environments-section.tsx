import Link from "next/link";
import TrustedLogosSection from "../overview/trusted-logos-section";
import type { LeadEnvironmentsContent } from "@/sanity/use-cases-types";

const ARROW_ICON = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.1665 10H15.8332"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 4.1665L15.8333 9.99984L10 15.8332"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DEFAULT_LEAD_ENVIRONMENTS_CONTENT: LeadEnvironmentsContent = {
  trustedLogos: null,
  bannerCtaLabel: "See how It Works in Your Environment",
  bannerCtaHref: "/how-it-works",
};

function LeadEnvironmentsSection({
  content,
}: {
  content?: LeadEnvironmentsContent | null;
}) {
  const c = content ?? DEFAULT_LEAD_ENVIRONMENTS_CONTENT;
  const bannerCtaLabel =
    c.bannerCtaLabel || DEFAULT_LEAD_ENVIRONMENTS_CONTENT.bannerCtaLabel;
  const bannerCtaHref =
    c.bannerCtaHref || DEFAULT_LEAD_ENVIRONMENTS_CONTENT.bannerCtaHref;

  return (
    <section id="lead-environments" className="relative z-0">
      <TrustedLogosSection content={c.trustedLogos ?? undefined} />

      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="flex flex-col items-center">
            <div className="flex w-full items-center justify-center gap-3 bg-[#009a44] py-5 md:px-6">
              <Link href={bannerCtaHref} className="flex items-center gap-2">
                <span className="text-[14px] leading-5 font-medium text-white">
                  {bannerCtaLabel}
                </span>
                {ARROW_ICON}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadEnvironmentsSection;
