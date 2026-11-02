import type { Industry } from "@/data/industries";
import { Section } from "@/components/21x/ui";

export default function IndustryHeroSection({
  industry,
}: {
  industry: Industry;
}) {
  return (
    <Section id="industry-hero" innerClassName="flex flex-col items-center gap-4 text-center">
      <h1 className="text-h3 md:text-h1 text-primary max-w-[12em]">{industry.name}</h1>
      <p className="text-body-lg md:text-body-xl text-secondary max-w-[28em]">{industry.summary}</p>
    </Section>
  );
}
