export type Industry = {
  slug: string;
  name: string;
  summary: string;
  /** Featured industries get a full card on the homepage; the rest sit under "Built for More". */
  featured: boolean;
};

// In the order of Khalid's list (11/11).
export const INDUSTRIES: readonly Industry[] = [
  {
    slug: "sports",
    name: "Sports",
    summary:
      "Turn fans into customers. Sell more tickets, grow merchandise revenue, engage donors, and deliver personalized experiences before, during, and after the game.",
    featured: true,
  },
  {
    slug: "aviation",
    name: "Private Aviation",
    summary:
      "Deliver exceptional service around the clock. Automate flight requests, coordinate ground services, and connect passengers, operators, and FBOs.",
    featured: true,
  },
  {
    slug: "mortgage",
    name: "Mortgage & Real Estate",
    summary:
      "Convert more leads, engage borrowers, automate follow-up, and connect customers with the right people at the right time.",
    featured: true,
  },
  {
    slug: "universities",
    name: "Private & Public Education",
    summary:
      "Engage prospective students and families from first inquiry to enrollment. Answer questions, book campus visits, and keep every applicant on track.",
    featured: false,
  },
  {
    slug: "home-services",
    name: "Home Services",
    summary:
      "Answer every homeowner the moment they reach out. Qualify jobs, book estimates, and keep crews and customers in sync across voice, SMS, and email.",
    featured: false,
  },
  {
    slug: "insurance",
    name: "Insurance",
    summary:
      "Respond to every quote request in seconds, from auto and home to life insurance. Qualify applicants, book time with agents, and follow up on renewals across voice, SMS, and email.",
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
