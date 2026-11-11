import type { ByTheNumbersContent } from "@/sanity/about-types";

export const DEFAULT_BY_THE_NUMBERS_CONTENT: ByTheNumbersContent = {
  headline: "By the numbers",
  stats: [
    { label: "Over 10 years in operation", value: "", sublabel: "" },
    {
      label: "Millions of inbound conversations handled",
      value: "",
      sublabel: "",
    },
    {
      label: "Thousands of sales professionals supported",
      value: "",
      sublabel: "",
    },
    {
      label:
        "Continuous product development across multiple platform generations",
      value: "",
      sublabel: "",
    },
  ],
};

/** Line icons for the stats, picked from what each stat is about. */
const STAT_ICONS = {
  years: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" />
      <path d="M18.5 14.2A6.5 6.5 0 0 1 21.5 20" />
    </>
  ),
  conversations: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4 19.5l1.4-4.6A7.5 7.5 0 1 1 20 11.5z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </>
  ),
  handled: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
    </>
  ),
};

function statIcon(label: string) {
  if (/experience|team/i.test(label)) return STAT_ICONS.team;
  if (/handled|calls?/i.test(label)) return STAT_ICONS.handled;
  if (/years?/i.test(label)) return STAT_ICONS.years;
  return STAT_ICONS.conversations;
}

/**
 * The stat line, such as "10+ years building conversational AI": an icon for what it is about,
 * then the leading figure set apart (rk-stat-figure) so the 21X styles can show it large; elsewhere
 * it reads as one line.
 */
function StatLabel({ label }: { label: string }) {
  const match = label.match(/^(\S*\d\S*|Millions|Thousands|Billions)\s+(.+)$/);
  return (
    <>
      <span className="rk-stat-icon hidden" aria-hidden>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {statIcon(label)}
        </svg>
      </span>
      <p className="text-foreground group-hover:text-heading transition-colors duration-300 ease-out">
        {match ? (
          <>
            <span className="rk-stat-figure">{match[1]}</span>{" "}
            <span className="rk-stat-text">{match[2]}</span>
          </>
        ) : (
          label
        )}
      </p>
    </>
  );
}

function ByTheNumbersSection({
  content,
}: {
  content?: ByTheNumbersContent | null;
}) {
  const c = content ?? DEFAULT_BY_THE_NUMBERS_CONTENT;
  // "Millions of ... conversations handled" contradicts the 500M+ stat, so it stays off (Khalid, 11/11).
  const stats = (
    c.stats && c.stats.length > 0
      ? c.stats
      : DEFAULT_BY_THE_NUMBERS_CONTENT.stats
  ).filter((stat) => !/^millions\b/i.test(stat.label.trim()));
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
      <StatLabel label={stat.label} />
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
          <div className={`rk-stats max-w-global mx-auto border-x border-[#E5E7EB] ${stats.length === 3 ? "rk-stats-3" : ""}`}>
            <div className="rk-grid grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {row1[0]
                ? renderCell(row1[0], "md:px-8", `r1-${row1[0].label}`)
                : null}
              {row1[1]
                ? renderCell(row1[1], "sm:pl-8", `r1-${row1[1].label}`)
                : null}
            </div>
            <div className="rk-grid relative grid grid-cols-1 divide-y divide-[#E5E7EB] before:absolute before:top-0 before:left-1/2 before:z-10 before:h-px before:w-screen before:-translate-x-1/2 before:bg-[#E5E7EB] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {row2[0]
                ? renderCell(row2[0], "md:px-8", `r2-${row2[0].label}`)
                : null}
              {row2[1]
                ? renderCell(row2[1], "sm:pl-8", `r2-${row2[1].label}`)
                : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ByTheNumbersSection;
