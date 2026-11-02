import type { ByTheNumbersContent } from "@/sanity/about-types";

export const DEFAULT_BY_THE_NUMBERS_CONTENT: ByTheNumbersContent = {
  headline: "By the numbers",
  stats: [
    { label: "Over 10 years in operation", value: "", sublabel: "" },
    { label: "Millions of inbound conversations handled", value: "", sublabel: "" },
    { label: "Thousands of sales professionals supported", value: "", sublabel: "" },
    {
      label: "Continuous product development across multiple platform generations",
      value: "",
      sublabel: "",
    },
  ],
};

function ByTheNumbersSection({
  content,
}: {
  content?: ByTheNumbersContent | null;
}) {
  const c = content ?? DEFAULT_BY_THE_NUMBERS_CONTENT;
  const stats =
    c.stats && c.stats.length > 0
      ? c.stats
      : DEFAULT_BY_THE_NUMBERS_CONTENT.stats;
  const headline = c.headline || DEFAULT_BY_THE_NUMBERS_CONTENT.headline;

  // Render a 2-column grid: first row = entries 0,1 — second row = entries 2,3.
  const row1 = stats.slice(0, 2);
  const row2 = stats.slice(2, 4);

  const renderCell = (
    stat: { label: string; value: string; sublabel: string },
    extraClasses: string,
    key: string,
  ) => (
    <div
      key={key}
      className={`group relative px-3 py-4 transition-colors duration-300 ease-out hover:bg-white md:py-8 ${extraClasses}`}
    >
      <p className="text-foreground group-hover:text-heading transition-colors duration-300 ease-out">
        {stat.label}
      </p>
      {stat.value || stat.sublabel ? (
        <p className="text-foreground/70 mt-1 text-[12px] leading-4 tracking-[-0.006em]">
          {[stat.value, stat.sublabel].filter(Boolean).join(" · ")}
        </p>
      ) : null}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-[2px] bg-[#006FFF] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
      />
    </div>
  );

  return (
    <section id="by-the-numbers" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="md:py-section-md flex flex-col items-center justify-center py-[24px]">
            <h2
              data-reveal="words"
              className="max-w-[11em] text-center text-[28px] leading-[36px] font-medium tracking-[-0.02em] md:text-[48px] md:leading-[54px] md:tracking-[-0.03em]"
            >
              {headline}
            </h2>
          </div>
        </div>
      </div>

      <div className="border-y border-[#E5E7EB]">
        <div className="px-global">
          <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
            <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {row1[0]
                ? renderCell(
                    row1[0],
                    "md:px-8",
                    `r1-${row1[0].label}`,
                  )
                : null}
              {row1[1]
                ? renderCell(
                    row1[1],
                    "sm:pl-8",
                    `r1-${row1[1].label}`,
                  )
                : null}
            </div>
            <div className="relative grid grid-cols-1 divide-y divide-[#E5E7EB] before:absolute before:top-0 before:left-1/2 before:z-10 before:h-px before:w-screen before:-translate-x-1/2 before:bg-[#E5E7EB] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {row2[0]
                ? renderCell(
                    row2[0],
                    "md:px-8",
                    `r2-${row2[0].label}`,
                  )
                : null}
              {row2[1]
                ? renderCell(
                    row2[1],
                    "sm:pl-8",
                    `r2-${row2[1].label}`,
                  )
                : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ByTheNumbersSection;
