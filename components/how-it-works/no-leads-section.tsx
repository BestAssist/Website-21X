import type { NoLeadsContent } from "@/sanity/how-it-works-types";

export const DEFAULT_NO_LEADS_CONTENT: NoLeadsContent = {
  bannerText: "No lead is forgotten.",
};

function NoLeadsSection({ content }: { content?: NoLeadsContent | null }) {
  const c = content ?? DEFAULT_NO_LEADS_CONTENT;
  const bannerText = c.bannerText || DEFAULT_NO_LEADS_CONTENT.bannerText;

  return (
    <div className="px-global">
      <section
        id="no-leads"
        className="max-w-global relative z-0 mx-auto border-x"
      >
        <div className="flex items-center justify-center bg-[#009a44] py-6">
          <span className="text-[14px] leading-5 tracking-[-0.01em] text-white">
            {bannerText}
          </span>
        </div>
      </section>
    </div>
  );
}

export default NoLeadsSection;
