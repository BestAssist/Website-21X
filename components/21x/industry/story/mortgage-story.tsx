import type { IndustryPage } from "@/data/industries-21x";
import { cn } from "@/lib/utils";
import { Reveal } from "../../reveal";
import { StoryChat } from "../chat";
import { NightSky } from "./night-sky";
import { ROAD, ROAD_PATH, STOPS, roadY } from "./road";
import { RoadRunner } from "./road-runner";
import { StorySection } from "./story-section";

const MILESTONE_ICONS = [
  "M4 5.5h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-3.5 2.5V14.5H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z",
  "M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4.5 16.5a5.5 5.5 0 0 1 11 0",
  "M3.5 9.5 10 4l6.5 5.5V16H12v-4H8v4H3.5V9.5Z",
  "M4 6h12v10H4zM4 9h12M7.5 3.5v3M12.5 3.5v3",
];

function Milestone({ index }: { index: number }) {
  return (
    <span
      data-stop={index}
      className="border-brand-solid text-brand data-[hit=true]:bg-brand-solid flex size-[52px] shrink-0 items-center justify-center rounded-full border-2 bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.08)] transition-[background-color,color,box-shadow,scale] duration-700 ease-out data-[hit=true]:[scale:1.08] data-[hit=true]:text-white data-[hit=true]:shadow-[0_0_0_8px_rgba(74,222,128,0.3)]"
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-5">
        <path d={MILESTONE_ICONS[index]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ClosingBadge({ className }: { className?: string }) {
  return (
    <span className={cn("bg-brand-solid text-body-sm flex w-fit items-center gap-2 rounded-full px-4 py-2 font-semibold whitespace-nowrap text-white", className)}>
      <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-4">
        <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM6.8 10.2l2.2 2.2 4.2-4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Closing
    </span>
  );
}

/**
 * Mortgage & Home: the road to closing. On desktop the dotted road draws itself across the section, the milestones
 * pop onto it and the moments rise in above and below; then a green point runs the road and each milestone and card
 * lights up as it arrives. Tablet and phone stack the moments in a grid of equal cards that grow in turn.
 */
export default function MortgageStory({ industry }: { industry: IndustryPage }) {
  const { story } = industry;
  /** A moment's card; it grows a little while the runner is at its milestone, from the side that faces the road. */
  const card = (index: number, origin: string) => {
    const moment = story.moments[index];
    return (
      <article
        data-moment={index}
        className={cn(
          "flex h-full flex-col gap-3 rounded-[18px] bg-white p-[18px] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.5)] transition-[scale,box-shadow] duration-1000 ease-in-out data-[hit=true]:[scale:1.05] data-[hit=true]:shadow-[0_32px_60px_-20px_rgba(0,0,0,0.6)]",
          origin,
        )}
      >
        <p className="text-primary text-body-lg font-semibold">{moment.label}</p>
        <StoryChat person={story.person} exchange={moment} />
      </article>
    );
  };

  return (
    <StorySection slug={industry.slug} title={story.title} subtitle={story.subtitle} backdrop={<NightSky />}>
      <Reveal className="relative mx-auto hidden w-full lg:block" style={{ height: ROAD.height }}>
        <svg viewBox={`0 0 ${ROAD.width} ${ROAD.height}`} className="road-draw absolute inset-0 size-full" aria-hidden>
          <path d={ROAD_PATH} fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="0.1 9" strokeLinecap="round" />
        </svg>
        <RoadRunner />
        {STOPS.map((stop, index) => {
          const y = roadY(stop * ROAD.width);
          const above = index % 2 === 0;
          return (
            <div
              key={index}
              className="absolute flex w-[264px] -translate-x-1/2 flex-col items-center"
              style={above ? { left: `${stop * 100}%`, bottom: ROAD.height - (y + 26) } : { left: `${stop * 100}%`, top: y - 26 }}
            >
              {above ? (
                <>
                  <div className="rv rv-up w-full" style={{ ["--rv-delay" as string]: `${0.5 + index * 0.25}s` }}>
                    {card(index, "origin-bottom")}
                  </div>
                  <span className="rv h-[18px] w-0.5 bg-white/40" style={{ ["--rv-delay" as string]: `${0.4 + index * 0.25}s` }} />
                  <span className="rv rv-pop" style={{ ["--rv-delay" as string]: `${0.3 + index * 0.25}s` }}>
                    <Milestone index={index} />
                  </span>
                </>
              ) : (
                <>
                  <span className="rv rv-pop" style={{ ["--rv-delay" as string]: `${0.3 + index * 0.25}s` }}>
                    <Milestone index={index} />
                  </span>
                  <span className="rv h-[18px] w-0.5 bg-white/40" style={{ ["--rv-delay" as string]: `${0.4 + index * 0.25}s` }} />
                  <div className="rv rv-down w-full" style={{ ["--rv-delay" as string]: `${0.5 + index * 0.25}s` }}>
                    {card(index, "origin-top")}
                  </div>
                </>
              )}
            </div>
          );
        })}
        <div className="rv rv-pop absolute" style={{ left: `calc(${STOPS[3] * 100}% + 38px)`, top: roadY(STOPS[3] * ROAD.width) - 20, ["--rv-delay" as string]: "1.6s" }}>
          <ClosingBadge />
        </div>
      </Reveal>

      <Reveal className="flex flex-col items-center gap-10 lg:hidden">
        <div className="grid w-full max-w-[560px] auto-rows-fr gap-6 md:max-w-none md:grid-cols-2">
          {story.moments.map((moment, index) => (
            <div key={moment.label} className="rv rv-up" style={{ ["--rv-delay" as string]: `${index * 0.15}s` }}>
              {card(index, "origin-center")}
            </div>
          ))}
        </div>
        <ClosingBadge className="rv rv-pop" />
      </Reveal>
    </StorySection>
  );
}
