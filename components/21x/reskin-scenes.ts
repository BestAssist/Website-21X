import { HERO } from "@/data/home-21x";

/** The live cards in the reskinned page heroes: the homepage hero conversations, split between the two sides. */
export const RESKIN_SCENES = {
  left: [HERO.scenes[0], HERO.scenes[2], HERO.scenes[4]],
  right: [HERO.scenes[1], HERO.scenes[3], HERO.scenes[5]],
} as const;
