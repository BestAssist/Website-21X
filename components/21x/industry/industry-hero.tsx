import { HERO, LIVE_CALL_FIELD } from "@/data/home-21x";
import type { IndustryPage } from "@/data/industries-21x";
import { getIndustryAgent, SHOW_INDUSTRY_AGENT_BUTTONS, tryAgentHref } from "@/data/try-agents-21x";
import { VideoHero } from "../video-hero";

/** The homepage hero with the industry's own 20 s video, headline and live cards (four moments, then the closing line). */
export default function IndustryHero({ industry }: { industry: IndustryPage }) {
  const { hero } = industry;
  // "Talk to the Sports agent": Try the AI with this industry's agent already picked.
  const agent = SHOW_INDUSTRY_AGENT_BUTTONS ? getIndustryAgent(industry.slug) : undefined;
  const secondaryCta = agent?.buttonLabel ? { label: agent.buttonLabel, href: tryAgentHref(agent) } : HERO.secondaryCta;
  return (
    <VideoHero
      fog="industry"
      trackWidget
      content={{
        eyebrow: { label: industry.short ?? industry.name },
        lines: hero.lines,
        subtitle: hero.subtitle,
        primaryCta: HERO.primaryCta,
        secondaryCta,
        // Without an agent button, the phone field takes the place of "Hear a live AI call" here too.
        phoneField: LIVE_CALL_FIELD.show && !agent?.buttonLabel,
        video: hero.video,
        scenes: hero.scenes.map((scene) => ({ ...scene, industry: industry.name })),
        closing: hero.closing,
        closingSeconds: 4,
      }}
    />
  );
}
