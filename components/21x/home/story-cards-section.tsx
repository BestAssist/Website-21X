"use client";

import { useEffect, useRef, useState } from "react";
import { STORY_CARDS, STORY_SECTION, type StoryCard } from "@/data/home-21x";
import { CheckIcon, Section, SectionHeader } from "../ui";

/**
 * Shows the still frame, then starts the animation once about a third of the card is on screen.
 * The cards also breathe in turn (a little smaller, back to full size), so the row keeps flowing.
 */
function AnimatedCard({ card, index }: { card: StoryCard; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.33 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="card-wave relative aspect-[420/480] w-full overflow-hidden rounded-[17px]"
      style={{ animationDelay: `${index * 0.7}s` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF must not be re-encoded */}
      <img
        src={playing ? card.animation : card.still}
        alt={card.description}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
}

export default function StoryCardsSection() {
  return (
    <Section id="why-21x" innerClassName="flex flex-col items-center gap-10 md:gap-12 lg:gap-16">
      <SectionHeader title={STORY_SECTION.title} subtitle={STORY_SECTION.subtitle} />

      <ul className="grid w-full max-w-[300px] gap-6 min-[700px]:max-w-[616px] min-[700px]:grid-cols-2 min-[1200px]:max-w-[1000px] min-[1200px]:grid-cols-4">
        {STORY_CARDS.map((card, index) => (
          <li key={card.painPoint} className="flex flex-col gap-4">
            <AnimatedCard card={card} index={index} />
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
