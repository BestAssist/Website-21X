import type { ComponentType } from "react";
import type { IndustryPage, StoryStyle } from "@/data/industries-21x";
import AviationStory from "./aviation-story";
import MortgageStory from "./mortgage-story";
import SportsStory from "./sports-story";

/** Each industry tells its customer story in its own design instead of repeating the homepage story cards. */
const STORIES: Partial<Record<StoryStyle, ComponentType<{ industry: IndustryPage }>>> = {
  tickets: SportsStory,
  road: MortgageStory,
  passes: AviationStory,
};

export default function IndustryStory({ industry }: { industry: IndustryPage }) {
  const Story = STORIES[industry.story.style];
  return Story ? <Story industry={industry} /> : null;
}
