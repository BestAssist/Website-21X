import IndustrySelectorSection from "@/components/use-cases/industry-selector-section";
import { DEFAULT_INDUSTRY_SELECTOR_CONTENT } from "@/components/use-cases/industry-selector-section";
import type { UseCasesContent } from "@/sanity/home-types";

export const DEFAULT_USE_CASES_CONTENT: UseCasesContent = {
  headline: "Use cases.",
  industrySelector: DEFAULT_INDUSTRY_SELECTOR_CONTENT,
};

function UseCasesSection({ content }: { content?: UseCasesContent | null }) {
  const c = content ?? DEFAULT_USE_CASES_CONTENT;

  return (
    <section id="use-cases" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="md:border-b border-[#E5E7EB] px-6 py-8 text-center md:px-24 md:py-16">
            <h2 className="mx-auto max-w-[8em]">{c.headline}</h2>
          </div>
        </div>
      </div>
      <IndustrySelectorSection content={c.industrySelector} />
    </section>
  );
}

export default UseCasesSection;
