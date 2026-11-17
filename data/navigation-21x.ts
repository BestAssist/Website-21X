import { getIndustryHref } from "@/data/industries";
import { SITE_LINKS } from "@/data/home-21x";
import { INDUSTRY_PAGES } from "@/data/industries-21x";

export type NavLink = {
  label: string;
  href: string;
  icon?: string;
  description?: string;
};
export type NavGroup = {
  label: string;
  href?: string;
  links?: readonly NavLink[];
  /** A wide panel with icons and descriptions (Industries), with a closing line and link. */
  panel?: { note: string; more: NavLink };
};

/** The Product overview first; the planned product pages go to the homepage offers until they exist. */
const PRODUCT_LINKS: readonly NavLink[] = [
  { label: "Product overview", href: "/product" },
  { label: "Pricing", href: "/pricing" },
  { label: "21X Platform", href: "/#build" },
  { label: "21X Developer Platform", href: "/#build" },
  { label: "Voice AI", href: "/#product" },
  { label: "SMS & Email AI", href: "/#product" },
  { label: "Integrations", href: "/#product" },
];

const INDUSTRY_LINKS: readonly NavLink[] = INDUSTRY_PAGES.map((industry) => ({
  label: industry.name,
  href: getIndustryHref(industry.slug),
  icon: industry.icon,
  description: industry.menuText,
}));

const COMPANY_LINKS: readonly NavLink[] = [
  { label: "About", href: "/about" },
  { label: "News", href: "/news" },
];

export const HEADER_NAV: readonly NavGroup[] = [
  // Product is the former How it Works page (Khalid, 11/09); Pricing sits next to it (11/10).
  { label: "Product", href: "/product" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Industries",
    links: INDUSTRY_LINKS,
    // The panel ends on a call to action to the Contact page (Khalid, 11/16; wording 11/17).
    panel: {
      note: "21X AI is capable across various industries. Ask us about how we can support your business.",
      more: { label: "Contact Us", href: SITE_LINKS.contact },
    },
  },
  // The customer stories move to the News page, so no Customers link (Khalid, 11/11).
  { label: "Company", links: COMPANY_LINKS },
  // Contact Sales on its own, not under Company (Khalid, 11/11).
  { label: "Contact Sales", href: SITE_LINKS.contact },
];

export const HEADER_ACTIONS = {
  signIn: { label: "Sign in", href: SITE_LINKS.signIn },
  // The featured button goes to the live demo page (Khalid, 11/11).
  talk: { label: "Live demo", href: SITE_LINKS.liveCall },
};

export const FOOTER = {
  tagline: "Multiply the power of connection.",
  contacts: [
    { label: "sales@21Xai.com", href: "mailto:sales@21Xai.com" },
    { label: "help@21Xai.com", href: "mailto:help@21Xai.com" },
    { label: "Aspen, Colorado" },
  ],
  columns: [
    { title: "Product", links: PRODUCT_LINKS },
    {
      title: "Industries",
      links: [
        // Khalid's list (11/11). Home Services goes to its page once it is built.
        { label: "Sports", href: getIndustryHref("sports") },
        { label: "Private Aviation", href: getIndustryHref("aviation") },
        { label: "Mortgage & Real Estate", href: getIndustryHref("mortgage") },
        { label: "Education", href: getIndustryHref("universities") },
        { label: "Home Services", href: "/#industries" },
        { label: "Insurance", href: getIndustryHref("insurance") },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "News", href: "/news" },
        { label: "Careers", href: "/about" },
        { label: "Contact sales", href: SITE_LINKS.contact },
      ],
    },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms of use", href: "/terms-of-use" },
    { label: "SMS terms", href: "/sms-terms" },
  ],
} as const;
