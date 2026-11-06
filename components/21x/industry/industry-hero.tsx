import { HERO } from "@/data/home-21x";
import type { IndustryPage } from "@/data/industries-21x";
import { VideoHero } from "../video-hero";

/** The homepage hero with the industry's own 20 s video, headline and live cards (four moments, then the closing line). */
export default function IndustryHero({ industry }: { industry: IndustryPage }) {
  const { hero } = industry;
  return (
    <VideoHero
      fog="industry"
      trackWidget
      content={{
        eyebrow: { icon: industry.icon, label: industry.name },
        lines: hero.lines,
        subtitle: hero.subtitle,
        primaryCta: HERO.primaryCta,
        secondaryCta: HERO.secondaryCta,
        video: hero.video,
        scenes: hero.scenes.map((scene) => ({ ...scene, industry: industry.name })),
        closing: hero.closing,
        closingSeconds: 4,
      }}
    />
  );
}
