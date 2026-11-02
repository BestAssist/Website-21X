import type { Industry } from "@/data/industries";

export default function IndustryHeroSection({
  industry,
}: {
  industry: Industry;
}) {
  return (
    <section id="industry-hero" className="relative z-0">
      <div className="px-global py-section-md">
        <div className="max-w-content mx-auto">
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-h3 md:text-h1 max-w-[12em]">
              {industry.name}
            </h1>
            <p className="text-body-lg md:text-body-xl text-secondary max-w-[28em]">
              {industry.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
