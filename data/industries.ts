export type Industry = {
  slug: string;
  name: string;
  summary: string;
};

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: "sports",
    name: "Sports",
    summary:
      "Turn fans into customers. Sell more tickets, grow merchandise revenue, engage donors, and deliver personalized experiences before, during, and after the game.",
  },
  {
    slug: "mortgage",
    name: "Mortgage & Home",
    summary:
      "Convert more leads, engage borrowers, automate follow-up, and connect customers with the right people at the right time.",
  },
  {
    slug: "aviation",
    name: "Aviation",
    summary:
      "Deliver exceptional service around the clock. Automate flight requests, coordinate ground services, and connect passengers, operators, and FBOs.",
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}

export function getIndustryHref(slug: string): string {
  return `/industries/${slug}`;
}
