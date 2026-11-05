import { STORY_CARDS, STORY_SECTION } from "@/data/home-21x";
import { CheckIcon, Section, SectionHeader } from "../ui";
import StoryCardLive from "./story-card";

export default function StoryCardsSection() {
  return (
    <Section id="why-21x" innerClassName="flex flex-col items-center gap-10 md:gap-12 lg:gap-16">
      <SectionHeader title={STORY_SECTION.title} subtitle={STORY_SECTION.subtitle} />

      <ul className="grid w-full max-w-[300px] gap-6 min-[700px]:max-w-[616px] min-[700px]:grid-cols-2 min-[1200px]:max-w-[1000px] min-[1200px]:grid-cols-4">
        {STORY_CARDS.map((card, index) => (
          <li key={card.painPoint} className="flex flex-col gap-4">
            <StoryCardLive card={card} index={index} />
            <p className="text-body-sm text-primary flex items-start gap-2 px-1 font-medium">
              <CheckIcon size={16} className="mt-0.5" />
              <span>{card.painPoint}</span>
            </p>
          </li>
        ))}
      </ul>

      <p className="text-body-sm text-tertiary text-center">{STORY_SECTION.footnote}</p>
    </Section>
  );
}
