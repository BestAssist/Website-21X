import { getIndustryHref } from "@/data/industries";
import { SITE_LINKS } from "@/data/home-21x";

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; href?: string; links?: readonly NavLink[] };

/** The Product overview first; the planned product pages go to the homepage offers until they exist. */
const PRODUCT_LINKS: readonly NavLink[] = [
  { label: "Product overview", href: "/product" },
  { label: "21X Platform", href: "/#build" },
  { label: "21X Developer Platform", href: "/#build" },
  { label: "Voice AI", href: "/#product" },
  { label: "SMS & Email AI", href: "/#product" },
  { label: "Integrations", href: "/#product" },
];

const INDUSTRY_LINKS: readonly NavLink[] = [
  { label: "Sports", href: getIndustryHref("sports") },
  { label: "Mortgage & Home", href: getIndustryHref("mortgage") },
  { label: "Aviation", href: getIndustryHref("aviation") },
  { label: "Retail", href: getIndustryHref("retail") },
  { label: "Insurance", href: getIndustryHref("insurance") },
  { label: "Universities", href: getIndustryHref("universities") },
];

const COMPANY_LINKS: readonly NavLink[] = [
  { label: "About", href: "/about" },
  { label: "News", href: "/news" },
  { label: "Contact sales", href: SITE_LINKS.contact },
];

export const HEADER_NAV: readonly NavGroup[] = [
  // Product is the former How it Works page (Khalid, 11/09); its sub pages (Agent Builder, Sonar,
  // Ignite, Power-Connect, API) are planned and join a menu here once they exist.
  { label: "Product", href: "/product" },
  { label: "Industries", links: INDUSTRY_LINKS },
  { label: "Customers", href: "/#customer-stories" },
  { label: "Company", links: COMPANY_LINKS },
];

export const HEADER_ACTIONS = {
  signIn: { label: "Sign in", href: SITE_LINKS.signIn },
  talk: { label: "Talk to us", href: SITE_LINKS.contact },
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
        { label: "Mortgage", href: getIndustryHref("mortgage") },
        { label: "Aviation", href: getIndustryHref("aviation") },
        { label: "Sports", href: getIndustryHref("sports") },
        { label: "Retail", href: getIndustryHref("retail") },
        { label: "Life Insurance", href: getIndustryHref("insurance") },
        { label: "Real Estate", href: getIndustryHref("mortgage") },
        { label: "Home Services", href: getIndustryHref("mortgage") },
        { label: "Universities", href: getIndustryHref("universities") },
      ],
    },
    {
      title: "Customers",
      links: [{ label: "Customer stories", href: "/#customer-stories" }],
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
