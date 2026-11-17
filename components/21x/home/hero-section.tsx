import { Fragment } from "react";
import { HERO, LIVE_CALL_FIELD } from "@/data/home-21x";
import { Mark21X } from "../ui";
import { VideoHero } from "../video-hero";

/** The homepage hero: the 30 s loop, a 21X opening and six industries; the "Try our AI now" widget waits until it is passed. */
export default function HeroSection() {
  return (
    <VideoHero
      trackWidget
      content={{
        ...HERO,
        phoneField: LIVE_CALL_FIELD.show,
        lines: [
          ...HERO.lines,
          <Fragment key="powered">
            Powered by <Mark21X /> AI
          </Fragment>,
        ],
        closing: [HERO.closing[0], HERO.closing[1]],
        closingSeconds: 2,
      }}
    />
  );
}
