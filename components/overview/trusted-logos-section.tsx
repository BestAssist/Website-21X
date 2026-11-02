import Image from "next/image";
import type { TrustedLogosContent } from "@/sanity/home-types";

export const DEFAULT_TRUSTED_LOGOS_CONTENT: TrustedLogosContent = {
  lead: "Trusted by ",
  accent: "industry leaders.",
  logos: [
    {
      url: "/assets/home/companies/1.svg",
      lqip: null,
      alt: "United Wholesale Mortgage",
      width: 90,
      height: 47,
    },
    {
      url: "/assets/home/companies/2.svg",
      lqip: null,
      alt: "Rocket",
      width: 88,
      height: 31,
    },
    {
      url: "/assets/home/companies/3.svg",
      lqip: null,
      alt: "Bonzo",
      width: 140,
      height: 48,
    },
    {
      url: "/assets/home/companies/4.svg",
      lqip: null,
      alt: "Fub",
      width: 68,
      height: 26,
    },
    {
      url: "/assets/home/companies/5.svg",
      lqip: null,
      alt: "Siera Interactive",
      width: 134,
      height: 15,
    },
    {
      url: "/assets/home/companies/6.svg",
      lqip: null,
      alt: "Emortage Capital",
      width: 108,
      height: 24,
    },
  ],
};

function TrustedLogosSection({
  content,
}: {
  content?: TrustedLogosContent | null;
}) {
  const c = content ?? DEFAULT_TRUSTED_LOGOS_CONTENT;
  const logos = c.logos.length > 0 ? c.logos : DEFAULT_TRUSTED_LOGOS_CONTENT.logos;

  return (
    <section id="trusted-logos" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto flex flex-col items-center border-x border-[#E5E7EB] md:gap-8 md:pt-6">
          <div className="flex w-full justify-center border-[#E5E7EB] py-8 md:border-b-0 md:py-0">
            <p className="text-center text-base leading-relaxed font-medium tracking-[-0.01em]">
              <span className="text-heading">{c.lead}</span>
              <span className="text-foreground">{c.accent}</span>
            </p>
          </div>
          <div className="scrollbar-hide flex w-full overflow-x-auto border-t border-[#E5E7EB] md:divide-x md:divide-[#E5E7EB]">
            {logos.map((logo, index) => (
              <div
                key={`${logo.alt}-${index}`}
                className="flex h-[80px] min-w-[120px] shrink-0 items-center justify-center border-r border-[#E5E7EB] bg-white px-8 md:flex-1 md:border-b-0"
              >
                <Image
                  src={logo.url}
                  alt={logo.alt}
                  width={logo.width || 100}
                  height={logo.height || 40}
                  className="h-auto max-w-full opacity-60 grayscale"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustedLogosSection;
