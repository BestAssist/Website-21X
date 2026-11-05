import { HERO } from "@/data/home-21x";
import { Mark21X } from "../ui";
import { VideoHero } from "../video-hero";

/** The homepage hero: the 30 s loop, a 21X opening and six industries; the "Try our AI now" widget waits until it is passed. */
export default function HeroSection() {
  return (
    <VideoHero
      trackWidget
      content={{
        ...HERO,
        lines: [
          ...HERO.lines,
          <>
            Powered by <Mark21X /> AI
          </>,
        ],
        closing: [HERO.closing[0], HERO.closing[1]],
        closingSeconds: 2,
      }}
    />
  );
}
