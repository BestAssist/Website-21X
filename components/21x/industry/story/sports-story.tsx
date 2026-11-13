import type { IndustryPage } from "@/data/industries-21x";
import { Reveal } from "../../reveal";
import { StoryChat } from "../chat";
import { SportsField } from "./sports-field";
import { StorySection } from "./story-section";

/**
 * Sports: four ticket stubs across game week on a floodlit American football field drawn at the section's size. Each
 * stub tears in, one after another; then the football is thrown from stub to stub and each one lifts as it receives it.
 */
export default function SportsStory({ industry }: { industry: IndustryPage }) {
  const { story } = industry;
  return (
    <StorySection slug={industry.slug} title={story.title} subtitle={story.subtitle} backdrop={<SportsField />}>
      <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {story.moments.map((moment, index) => (
          <article
            key={moment.label}
            data-stub
            className="rv rv-tear flex flex-col overflow-hidden rounded-[18px] bg-white shadow-[0_24px_48px_-20px_rgba(0,0,0,0.5)] [scale:calc(1+var(--near,0)*0.03)] [translate:0_calc(var(--near,0)*-8px)] [[data-in=true]_&]:origin-center"
            style={{ ["--rv-delay" as string]: `${index * 0.18}s` }}
          >
            <div className="flex flex-col gap-1 bg-[#f2fbf6] px-5 pt-5 pb-4">
              <p className="text-brand text-body-xs font-semibold tracking-[0.08em] uppercase">Step {index + 1} · Admit one</p>
              <p className="text-primary text-body-xl font-semibold">{moment.label}</p>
            </div>
            {/* Perforation: a dashed tear line with a notch cut from each side. */}
            <div aria-hidden className="relative h-[18px]">
              <span className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-[#d7dbe5]" />
              <span className="absolute top-0 -left-[9px] size-[18px] rounded-full bg-[#0c3d2b]" />
              <span className="absolute top-0 -right-[9px] size-[18px] rounded-full bg-[#0c3d2b]" />
            </div>
            <StoryChat person={story.person} exchange={moment} className="px-5 pt-2 pb-5" />
          </article>
        ))}
      </Reveal>
    </StorySection>
  );
}
