/**
 * Drawn story backgrounds per industry, with the base color shown while they load. Sports has no image: its football field is
 * drawn live at the section's real size (see sports-field.tsx), so the whole field always shows.
 */
type StoryBackground = { desktop?: string; tablet?: string; mobile?: string; color: string };

const drawn = (slug: string, color: string): StoryBackground => ({
  desktop: `/assets/21x/industries/${slug}/story-desktop.svg`,
  tablet: `/assets/21x/industries/${slug}/story-tablet.svg`,
  mobile: `/assets/21x/industries/${slug}/story-mobile.svg`,
  color,
});

export const STORY_BACKGROUNDS: Record<string, StoryBackground> = {
  sports: { color: "bg-[#0c3d2b]" },
  mortgage: drawn("mortgage", "bg-[#072a35]"),
  aviation: drawn("aviation", "bg-[#132245]"),
  insurance: drawn("insurance", "bg-[#1f2352]"),
  universities: drawn("universities", "bg-[#42202b]"),
};
