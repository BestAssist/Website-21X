import type { IndustryPage } from "@/data/industries-21x";
import { Reveal } from "../../reveal";
import { StoryChat } from "../chat";
import { FlightRoute } from "./flight-route";
import { StorySection } from "./story-section";

/**
 * Aviation: a charter told as boarding passes under the flight route. Each pass is tinted glass in a faint rim, so the
 * flight chart and routes behind show through; on phones the time stub moves to the bottom of the pass. As the plane passes
 * a waypoint, its pass swells a little and turns solid, then eases back to glass.
 */
export default function AviationStory({ industry }: { industry: IndustryPage }) {
  const { story } = industry;
  return (
    <StorySection slug={industry.slug} title={story.title} subtitle={story.subtitle} className="lg:py-32">
      <div data-flight className="flex flex-col gap-12 md:gap-14 lg:gap-16">
        <Reveal className="rv rv-up">
          <FlightRoute times={story.route ?? []} labels={story.moments.map((moment) => moment.label)} />
        </Reveal>
        <Reveal className="grid gap-6 lg:grid-cols-2">
          {story.moments.map((moment, index) => (
            <article
              key={moment.label}
              data-pass
              className="rv rv-board rounded-[22px] bg-white/10 p-1.5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] backdrop-blur-[4px] [scale:calc(1+var(--near,0)*0.04)]"
              style={{ ["--rv-delay" as string]: `${index * 0.15}s` }}
            >
              <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-[rgb(244_247_255/calc(0.6+var(--near,0)*0.4))] md:flex-row">
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <p className="text-brand flex items-center gap-2 text-body-xs font-bold tracking-[0.08em] uppercase">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-4">
                      <path d="M8.3 11.7 2.5 9.2l.8-1.7 5.8.8 3.4-5h1.6l-1.6 5.8 4.1.8.9 1.7-5 .8-1.6 4.2H9.2l.8-4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Boarding pass · {moment.label}
                  </p>
                  <StoryChat person={story.person} exchange={moment} className="[&>p:nth-child(2)]:bg-white/80" />
                </div>
                <div className="flex items-center justify-between gap-1 border-t-2 border-dashed border-white/50 bg-[rgb(220_230_250/calc(0.45+var(--near,0)*0.55))] px-5 py-3 md:w-[150px] md:flex-col md:justify-center md:border-t-0 md:border-l-2 md:py-5">
                  <p className="text-primary text-body-lg font-semibold whitespace-nowrap md:text-body-xl">{moment.detail}</p>
                  <p className="text-tertiary text-[11px] leading-4 font-semibold tracking-[0.1em] uppercase">21X handled</p>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </StorySection>
  );
}
