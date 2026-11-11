import Image from "next/image";
import {
  CUSTOMER_STORIES,
  INDUSTRY_ONLY_STORIES,
  KEY_NUMBERS,
  RESULTS_SECTION,
  type KeyNumber,
} from "@/data/home-21x";
import { Reveal } from "../reveal";
import { CARD_HOVER, Section, SectionHeader } from "../ui";
import { cn } from "@/lib/utils";

export function MiniVisual({ bars }: Pick<KeyNumber, "bars">) {
  return (
    <div aria-hidden className="flex h-10 items-end gap-1">
      {bars.map((height, index) => (
        <span
          key={index}
          className={
            index === bars.length - 1
              ? "bg-brand-solid w-3 rounded-t-[3px]"
              : "bg-navy-soft w-3 rounded-t-[3px]"
          }
          style={{ height }}
        />
      ))}
    </div>
  );
}

/** The Twilio award: above the section title on industry pages, under it on the homepage. */
function Award() {
  const { award } = RESULTS_SECTION;
  return (
    <Reveal className="flex justify-center">
      <p
        className="rv rv-up border-brand-200 bg-primary text-body-sm text-primary md:text-body-md flex items-center gap-2.5 rounded-full border py-2 pr-4 pl-2.5 text-center"
        style={{ ["--rv-delay" as string]: "0.2s" }}
      >
        <span className="bg-brand-50 flex size-8 shrink-0 items-center justify-center rounded-full">
          <Image
            src="/assets/21x/icons/trophy-lg.svg"
            alt=""
            width={20}
            height={20}
          />
        </span>
        <span>
          <span className="font-semibold">{award.by}</span> · {award.title}
        </span>
      </p>
    </Reveal>
  );
}

/** The homepage results; industry pages pass their own title, put their own customer story first and show the award on top. */
export default function ResultsSection({
  title = RESULTS_SECTION.title,
  firstIndustry = null,
  awardOnTop = false,
}: {
  title?: string;
  firstIndustry?: string | null;
  awardOnTop?: boolean;
}) {
  // Industry pages (the only ones with the award on top) keep their customer stories under the metrics
  // row; the key numbers and the header come back once their own stats are ready.
  const storiesOnly = awardOnTop && !RESULTS_SECTION.onIndustryPages;
  if (storiesOnly && !RESULTS_SECTION.stories) return null;
  // An industry with its own story (Universities) leads with it in place of the story it replaces;
  // otherwise the industry's story from the shared three moves to the front.
  const own = INDUSTRY_ONLY_STORIES.find(
    (story) => story.industry === firstIndustry,
  );
  const stories = own
    ? [
        own,
        ...CUSTOMER_STORIES.filter((story) => story.industry !== own.replaces),
      ]
    : firstIndustry
      ? [...CUSTOMER_STORIES].sort(
          (a, b) =>
            Number(b.industry === firstIndustry) -
            Number(a.industry === firstIndustry),
        )
      : CUSTOMER_STORIES;
  return (
    <Section
      id="customer-stories"
      tone="gray"
      className={cn(storiesOnly && "pt-0 md:pt-0 lg:pt-0")}
      innerClassName="flex flex-col gap-10 md:gap-12 lg:gap-14"
    >
      {!storiesOnly && (
        <div className="flex flex-col items-center gap-5 md:gap-6">
          {awardOnTop && <Award />}
          <SectionHeader title={title} className="md:[&_h2]:text-h3" />
          {!awardOnTop && <Award />}
        </div>
      )}

      <div className="flex flex-col gap-6">
        {!storiesOnly && (
          <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {KEY_NUMBERS.map((stat) => (
              <li
                key={stat.value}
                className={cn(
                  "border-primary bg-secondary hover:bg-primary flex flex-col gap-2 rounded-2xl border px-4 py-6 md:px-7 md:py-8",
                  CARD_HOVER,
                )}
              >
                <MiniVisual bars={stat.bars} />
                <p className="text-h4 lg:text-h3 text-primary whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="text-body-md text-secondary">{stat.label}</p>
              </li>
            ))}
          </ul>
        )}

        {RESULTS_SECTION.stories && (
          <ul className="grid gap-6 lg:grid-cols-3">
            {stories.map((story) => (
              <li
                key={story.industry}
                className={cn(
                  "bg-primary border-primary hover:border-brand-200 flex flex-col gap-4 rounded-3xl border p-7",
                  // The fixed height was for the figure; without it the cards fit their quotes.
                  RESULTS_SECTION.storyStats && "lg:min-h-[363px]",
                  CARD_HOVER,
                )}
              >
                <p className="text-body-sm text-brand font-semibold">
                  {story.industry}
                </p>
                {RESULTS_SECTION.storyStats && (
                  <>
                    <div className="flex flex-col gap-1">
                      <p className="text-h3 text-primary">{story.value}</p>
                      <p className="text-body-md text-secondary">
                        {story.result}
                      </p>
                    </div>
                    <hr className="border-primary" />
                  </>
                )}
                <blockquote className="text-body-lg text-primary flex-1">
                  {story.quote}
                </blockquote>
                <div className="flex items-center gap-3">
                  <span
                    className="text-body-sm text-primary flex size-10 shrink-0 items-center justify-center rounded-full font-semibold"
                    style={{ backgroundColor: story.avatarColor }}
                  >
                    {story.initials}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-body-sm text-primary font-semibold">
                      {story.name}
                    </p>
                    <p className="text-body-xs text-tertiary">{story.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
