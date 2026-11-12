import { RESULTS_SECTION } from "@/data/home-21x";
import {
  getIndustryMetrics,
  SHOW_METRIC_SOURCES,
} from "@/data/industry-metrics-21x";
import { MiniVisual } from "../home/results-section";
import { Reveal } from "../reveal";
import { CARD_HOVER, Section, SectionHeader } from "../ui";
import { cn } from "@/lib/utils";

/** Four numbers under the industry hero; their sources show only when SHOW_METRIC_SOURCES is on. */
export default function IndustryMetrics({ slug, tone = "gray" }: { slug: string; tone?: "white" | "gray" }) {
  const data = getIndustryMetrics(slug);
  if (!data) return null;
  return (
    // When the customer stories follow right under it, this much space sits between the two (Khalid, 11/11).
    <Section
      id="industry-metrics"
      tone={tone}
      className={cn(RESULTS_SECTION.stories && "pb-16 md:pb-20 lg:pb-24")}
      innerClassName="flex flex-col gap-10 md:gap-12"
    >
      <Reveal className="flex justify-center">
        <SectionHeader title={data.title} className="md:[&_h2]:text-h3" />
      </Reveal>
      <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {data.metrics.map((metric) => (
          <li
            key={metric.label}
            className={cn(
              "border-primary bg-secondary hover:bg-primary flex flex-col gap-2 rounded-2xl border px-4 py-6 md:px-7 md:py-8",
              CARD_HOVER,
            )}
          >
            <MiniVisual bars={metric.bars} />
            <p className="text-h5 min-[400px]:text-h4 lg:text-h3 text-primary whitespace-nowrap">
              {metric.value}
            </p>
            <p className="text-body-md text-secondary flex-1 [overflow-wrap:anywhere] hyphens-auto">
              {metric.label}
            </p>
            {SHOW_METRIC_SOURCES && metric.source ? (
              <a
                href={metric.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-xs text-tertiary hover:text-brand mt-2 underline decoration-dotted underline-offset-2"
              >
                Source: {metric.source.name}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
