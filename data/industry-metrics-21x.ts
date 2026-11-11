/**
 * The metrics row under each industry hero: four numbers that show why fast, always-on conversations
 * matter in that industry. Until Corey's numbers arrive (Thursday 11/12), they come from published
 * industry studies, each linked to its source. Swapping in 21X's own numbers only means editing this
 * file (a number without a source shows no source line).
 */

export type IndustryMetric = {
  value: string;
  label: string;
  /** Bar heights of the mini chart (the last bar is green), as on the homepage numbers. */
  bars: readonly number[];
  source?: { name: string; url: string };
};

export type IndustryMetrics = {
  title: string;
  metrics: readonly IndustryMetric[];
};

const RISING = [16, 22, 30, 40] as const;
const GROWING = [10, 18, 28, 40] as const;
const FALLING = [40, 30, 22, 14] as const;
const STEADY = [30, 30, 30, 30] as const;

export const BAR_SHAPES = { RISING, GROWING, FALLING, STEADY };

export const INDUSTRY_METRICS: Record<string, IndustryMetrics> = {
  sports: {
    title: "Why every fan conversation counts",
    metrics: [
      {
        value: "66%",
        label: "of fans feel disconnected by poor club communication",
        bars: FALLING,
        source: { name: "Infobip fan engagement study, 2025", url: "https://www.infobip.com/news/sport-fan-engagement-study" },
      },
      {
        value: "70%+",
        label: "of fans want to hear from their team off-season",
        bars: GROWING,
        source: { name: "Infobip fan engagement study, 2025", url: "https://www.infobip.com/news/sport-fan-engagement-study" },
      },
      {
        value: "67%",
        label: "of fans would buy from a team's text or email offer",
        bars: RISING,
        source: { name: "Attentive sports fan survey, 2024", url: "https://www.attentive.com/blog/sports-fans-consumer-survey-results" },
      },
      {
        value: "20%+",
        label: "of season ticket holders often don't renew",
        bars: FALLING,
        source: { name: "Journal of Sport Management, 2010", url: "https://doi.org/10.1123/jsm.24.6.676" },
      },
    ],
  },
  mortgage: {
    title: "Why the first responsive call wins the borrower",
    metrics: [
      {
        value: "75%",
        label: "of home buyers interview only one agent",
        bars: RISING,
        source: { name: "NAR Home Buyers and Sellers Generational Trends, 2025", url: "https://www.nar.realtor/sites/default/files/2025-04/2025-home-buyers-and-sellers-generational-trends-04-01-2025.pdf" },
      },
      {
        value: "95%",
        label: "of buyers rate agent responsiveness very important",
        bars: GROWING,
        source: { name: "NAR Home Buyers and Sellers Generational Trends, 2025", url: "https://www.nar.realtor/sites/default/files/2025-04/2025-home-buyers-and-sellers-generational-trends-04-01-2025.pdf" },
      },
      {
        value: "66%",
        label: "of home buyers apply to only one lender",
        bars: RISING,
        source: { name: "FHFA and CFPB National Survey of Mortgage Originations, 2025", url: "https://www.fhfa.gov/document/nsmo-appendix-d-v60.pdf" },
      },
      {
        value: "71%",
        label: "of buyers value agents who text property info",
        bars: GROWING,
        source: { name: "NAR Home Buyers and Sellers Generational Trends, 2025", url: "https://www.nar.realtor/sites/default/files/2025-04/2025-home-buyers-and-sellers-generational-trends-04-01-2025.pdf" },
      },
    ],
  },
  aviation: {
    title: "Why the fastest reply wins the charter",
    metrics: [
      {
        value: "22%",
        label: "of US charter requests are for flights within 24 hours",
        bars: RISING,
        source: { name: "Avinode, 2025", url: "https://avinode.com/last-minute-charter-in-apac-why-the-region-books-ahead/" },
      },
      {
        value: "3x",
        label: "more requests for operators who reply within 30 minutes",
        bars: GROWING,
        source: { name: "Avinode, 2015", url: "https://avinode.com/?p=3954" },
      },
      {
        value: "80%",
        label: "chance the trip is booked if you reply after 48 hours",
        bars: FALLING,
        source: { name: "Avinode, 2016", url: "https://avinode.com/the-early-bird-catches-most-of-the-bizav-flights/" },
      },
      {
        value: "65%",
        label: "of flyers rate response time key when booking charter",
        bars: STEADY,
        source: { name: "Air Charter Guide survey, 2024", url: "https://privatejetcardcomparisons.com/2024/04/01/new-study-tracks-on-demand-private-jet-charter-preferences/" },
      },
    ],
  },
  retail: {
    title: "Why shoppers need answers now",
    metrics: [
      {
        value: "70%+",
        label: "of online shopping carts are abandoned",
        bars: FALLING,
        source: { name: "Baymard Institute", url: "https://baymard.com/lists/cart-abandonment-rate" },
      },
      {
        value: "46%",
        label: "of shoppers left a site over an unanswered question",
        bars: FALLING,
        source: { name: "Gladly shopper survey, 2026", url: "https://agilebrandguide.com/46-of-frequent-shoppers-have-left-a-site-ready-to-buy-gladly-survey-finds/" },
      },
      {
        value: "53%",
        label: "gave up buying while waiting for a reply",
        bars: FALLING,
        source: { name: "Gladly shopper survey, 2026", url: "https://agilebrandguide.com/46-of-frequent-shoppers-have-left-a-site-ready-to-buy-gladly-survey-finds/" },
      },
      {
        value: "49%",
        label: "of shoppers abandoned a purchase over ordering friction",
        bars: STEADY,
        source: { name: "Salesforce Connected Shoppers Report, 2025", url: "https://www.salesforce.com/news/stories/ai-agent-retail-trends-2025/" },
      },
    ],
  },
  insurance: {
    title: "Why every policyholder conversation counts",
    metrics: [
      {
        value: "57%",
        label: "of auto insurance customers shopped around this year",
        bars: RISING,
        source: { name: "J.D. Power Insurance Shopping Study, 2025", url: "https://www.insurancejournal.com/news/national/2025/05/02/822373.htm" },
      },
      {
        value: "52%",
        label: "of unhappy claimants are likely to leave or not renew",
        bars: FALLING,
        source: { name: "J.D. Power Claims Digital Experience Study, 2025", url: "https://www.carriermanagement.com/news/2025/12/11/282196.htm" },
      },
      {
        value: "51%",
        label: "say fast response matters most in a storm claim",
        bars: GROWING,
        source: { name: "Insurity Severe Weather Consumer Pulse, 2025", url: "https://www.carriermanagement.com/news/2025/09/16/279493.htm" },
      },
      {
        value: "22%",
        label: "of the time insurers give adequate digital claim updates",
        bars: FALLING,
        source: { name: "J.D. Power Claims Digital Experience Study, 2025", url: "https://www.carriermanagement.com/news/2025/12/11/282196.htm" },
      },
    ],
  },
  universities: {
    title: "Why every applicant conversation counts",
    metrics: [
      {
        value: "44%",
        label: "of prospective student inquiries got no response",
        bars: FALLING,
        source: { name: "UPCEA Secret Shopper Analysis, 2025", url: "https://upcea.edu/secret-shopper-2025/" },
      },
      {
        value: "14h 23m",
        label: "average time to answer a prospective student",
        bars: FALLING,
        source: { name: "UPCEA Secret Shopper Analysis, 2025", url: "https://upcea.edu/secret-shopper-2025/" },
      },
      {
        value: "84%",
        label: "of students find texts from admissions counselors helpful",
        bars: GROWING,
        source: { name: "RNL E-Expectations Trend Report, 2025", url: "https://learn.ruffalonl.com/rs/395-EOG-977/images/2025_E-Expectations_Report.pdf" },
      },
      {
        value: "3%",
        label: "of students say colleges should never text them",
        bars: [40, 22, 10, 4],
        source: { name: "RNL E-Expectations Trend Report, 2025", url: "https://learn.ruffalonl.com/rs/395-EOG-977/images/2025_E-Expectations_Report.pdf" },
      },
    ],
  },
};

export function getIndustryMetrics(slug: string): IndustryMetrics | null {
  return INDUSTRY_METRICS[slug] ?? null;
}
