import type { IndustryPage } from "@/data/industries-21x";
import { Reveal } from "../../reveal";
import { StoryChat } from "../chat";
import { StorySection } from "./story-section";

/**
 * The life line on desktop: a wave that keeps flowing to the right. The line is drawn over a 1168-wide view that
 * stretches with the row, so the shields (at the centers of four columns) always sit on the same points of the wave.
 */
const LINE = { width: 1168, height: 92, mid: 46, amp: 12, wave: 584, seconds: 9 };
const linePath = (() => {
  const from = -LINE.wave, to = LINE.width + LINE.wave, steps = 220;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / steps;
    return `${i ? "L" : "M"} ${x.toFixed(1)} ${(LINE.mid + LINE.amp * Math.sin((2 * Math.PI * x) / LINE.wave)).toFixed(1)}`;
  }).join(" ");
})();
/** Each shield bobs with the wave under it: the same period as the flow, offset by its place along the line. */
const shieldDelay = (index: number) => {
  const x = ((index + 0.5) / 4) * LINE.width;
  const phase = (x / LINE.wave) % 1;
  return `${((phase - 1) * LINE.seconds).toFixed(2)}s`;
};

function Shield({ number }: { number: number }) {
  return (
    <svg viewBox="0 0 84 92" className="h-[92px] w-[84px]" aria-hidden>
      <path d="M42 4 76 16v26c0 22-15 38-34 46C23 80 8 64 8 42V16Z" fill="#1f2352" stroke="#22c46e" strokeWidth="3" strokeLinejoin="round" />
      <text x="42" y="56" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="600" fontFamily="inherit">
        {number}
      </text>
    </svg>
  );
}

/**
 * Insurance: four life moments under shields along one flowing life line. The shields pop in and then ride the wave;
 * on tablet and phone the line steps aside and the moments sit in a grid.
 */
export default function InsuranceStory({ industry }: { industry: IndustryPage }) {
  const { story } = industry;
  return (
    <StorySection slug={industry.slug} title={story.title} subtitle={story.subtitle}>
      <Reveal className="relative">
        <svg aria-hidden viewBox={`0 0 ${LINE.width} ${LINE.height}`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[92px] w-full overflow-hidden lg:block">
          <path
            className="life-flow"
            d={linePath}
            fill="none"
            stroke="#22c46e"
            strokeOpacity="0.75"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            style={{ animationDuration: `${LINE.seconds}s` }}
          />
        </svg>
        <ul className="relative grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {story.moments.map((moment, index) => (
            <li key={moment.label} className="flex flex-col items-center gap-4">
              <span className="rv rv-pop" style={{ ["--rv-delay" as string]: `${index * 0.18}s` }}>
                <span className="shield-ride block" style={{ animationDuration: `${LINE.seconds}s`, animationDelay: shieldDelay(index) }}>
                  <Shield number={index + 1} />
                </span>
              </span>
              <p className="rv rv-up text-body-lg font-semibold text-white" style={{ ["--rv-delay" as string]: `${0.15 + index * 0.18}s` }}>
                {moment.label}
              </p>
              <article
                className="rv rv-up w-full rounded-[20px] bg-white/12 p-1.5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] backdrop-blur-[4px]"
                style={{ ["--rv-delay" as string]: `${0.3 + index * 0.18}s` }}
              >
                <div className="h-full rounded-[14px] bg-white/95 p-4">
                  <StoryChat person={story.person} exchange={moment} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </StorySection>
  );
}
