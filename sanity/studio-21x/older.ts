/**
 * The older Structurely types and what happens to each one with the 21X content model (11/18).
 * Nothing is deleted from the dataset: retired documents stay readable under "Older content (not on the site)" and
 * are removed only once Khalid agrees. Each page singleton's document id is the same as its type name.
 */

/** Reused as they are. */
export const REUSED = {
  news: 'News page: posts, unchanged',
  category: 'News categories',
  tag: 'News tags',
  seo: 'The SEO block, now also on the homepage, Product and every industry page',
} as const

/** Still read by the reskinned pages; their fields are brought in line with the new look (12/07–12/10). */
export const CHANGED = {
  pricingPage: 'Pricing: plans, comparison, add-ons, FAQ; old fields the reskin no longer shows get hidden',
  aboutPage: 'About: hero, numbers, beliefs, team; the problem and structured system sections are off the page (Khalid, 11/11) and get hidden',
  contactPage: 'Contact Sales: texts around the HubSpot form',
  tryPage: 'Try the AI: texts around the form; the industry agents come from the industry pages',
} as const

/** Replaced by a 21X type and no longer shown on the new pages. */
export const RETIRED = {
  homePage: 'Old homepage, replaced by Homepage (homePage21x); last edited 11/06, not shown since the redesign',
  siteHeader: 'Old header, replaced by Header (siteHeader21x); still read by the legal pages until they move to the new header',
  siteFooter: 'Old footer, replaced by Footer (siteFooter21x); same as the header',
  howItWorksPage: 'How it Works, replaced by Product (productPage21x); /how-it-works redirects to /product',
  useCasesPage: 'Old Use cases page, replaced by the industry pages',
  page: 'Generic pages: the old /private-aviation and /mortgage, replaced by the industry pages',
} as const

/** Page types edited as one fixed document. */
export const OLDER_SINGLETONS = new Set(['pricingPage', 'aboutPage', 'contactPage', 'tryPage', 'homePage', 'siteHeader', 'siteFooter', 'howItWorksPage', 'useCasesPage'])

/** Titles in the Studio menu. */
export const OLDER_TITLES: Record<string, string> = {
  news: 'News',
  category: 'News categories',
  tag: 'News tags',
  pricingPage: 'Pricing',
  aboutPage: 'About',
  contactPage: 'Contact Sales',
  tryPage: 'Try the AI',
  homePage: 'Old homepage',
  siteHeader: 'Old header (legal pages)',
  siteFooter: 'Old footer (legal pages)',
  howItWorksPage: 'How it Works (now Product)',
  useCasesPage: 'Use cases',
  page: 'Old generic pages',
}
