import Image from "next/image";
import type { IndustryPage } from "@/data/industries-21x";
import { Reveal } from "../../reveal";
import { StoryChat } from "../chat";
import { StorySection } from "./story-section";

const TILT = ["-3deg", "2deg", "-2deg", "3deg"];

function PaperClip() {
  return (
    <svg viewBox="-2 -2 24 66" className="h-[80px] w-[30px]" aria-hidden>
      <path d="M10 24v22a4 4 0 0 0 8 0V10a8 8 0 0 0-16 0v42a6 6 0 0 0 12 0V30" fill="none" stroke="#aeb6c2" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M10 24v22a4 4 0 0 0 8 0V10a8 8 0 0 0-16 0v42a6 6 0 0 0 12 0V30" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" transform="translate(-0.6 -0.6)" />
    </svg>
  );
}

/**
 * Universities: four paper notes on a maroon notebook page under a desk lamp. Each note has a peeled bottom-right
 * corner and a paper clip on the top-right corner; the notes peel on one after another.
 */
export default function UniversitiesStory({ industry }: { industry: IndustryPage }) {
  const { story } = industry;
  return (
    <StorySection slug={industry.slug} title={story.title} subtitle={story.subtitle} subtitleClassName="text-[#e8d3d8]">
      <Reveal className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
        {story.moments.map((moment, index) => (
          <div key={moment.label} className="rv rv-peel flex justify-center" style={{ ["--rv-delay" as string]: `${index * 0.18}s` }}>
            <div className="relative w-full max-w-[300px]" style={{ rotate: TILT[index] }}>
              {/* The paper casts its own shadow, so the peeled corner stays see-through. */}
              <div className="drop-shadow-[0_14px_20px_rgba(0,0,0,0.42)]">
                <article className="paper-note flex min-h-[236px] flex-col gap-3 bg-[#fdfdfb] px-5 pt-6 pb-8">
                  <p className="text-primary flex items-center gap-2 text-body-lg font-semibold">
                    <span className="bg-brand-solid flex size-5 items-center justify-center rounded-md">
                      <Image src="/assets/21x/icons/check-sm.svg" alt="" width={12} height={12} className="brightness-0 invert" />
                    </span>
                    {moment.label}
                  </p>
                  <span aria-hidden className="h-[1.5px] w-full bg-[#e5484d]/55" />
                  <StoryChat person={story.person} exchange={moment} />
                </article>
                <span aria-hidden className="paper-flap absolute right-0 bottom-0 size-[38px]" />
              </div>
              <span className="absolute -top-6 right-3 rotate-[8deg]">
                <PaperClip />
              </span>
            </div>
          </div>
        ))}
      </Reveal>
    </StorySection>
  );
}
