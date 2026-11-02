export type Industry = {
  slug: string;
  name: string;
  summary: string;
  /** Featured industries get a full card on the homepage; the rest sit under "Built for More". */
  featured: boolean;
};

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: "sports",
    name: "Sports",
    summary:
      "Turn fans into customers. Sell more tickets, grow merchandise revenue, engage donors, and deliver personalized experiences before, during, and after the game.",
    featured: true,
  },
  {
    slug: "mortgage",
    name: "Mortgage & Home",
    summary:
      "Convert more leads, engage borrowers, automate follow-up, and connect customers with the right people at the right time.",
    featured: true,
  },
  {
    slug: "aviation",
    name: "Aviation",
    summary:
      "Deliver exceptional service around the clock. Automate flight requests, coordinate ground services, and connect passengers, operators, and FBOs.",
    featured: true,
  },
  {
    slug: "retail",
    name: "Retail",
    summary:
      "Reach shoppers on the channels they already use. Answer product questions, recover abandoned carts, confirm orders, and turn every conversation into a sale.",
    featured: false,
  },
  {
    slug: "insurance",
    name: "Insurance",
    summary:
      "Respond to every quote request in seconds. Qualify applicants, book time with agents, and follow up on renewals across voice, SMS, and email.",
    featured: false,
  },
  {
    slug: "universities",
    name: "Universities",
    summary:
      "Engage prospective students from first inquiry to enrollment. Answer questions, book campus visits, and keep every applicant on track.",
    featured: false,
  },
];

export const FEATURED_INDUSTRIES = INDUSTRIES.filter(
  (industry) => industry.featured,
);

export const MORE_INDUSTRIES = INDUSTRIES.filter(
  (industry) => !industry.featured,
);

export function getIndustryBySlug(slug: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}

export function getIndustryHref(slug: string): string {
  return `/industries/${slug}`;
}
