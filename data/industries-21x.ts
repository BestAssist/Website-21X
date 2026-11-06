/**
 * Industry page content (final design V8, one page per industry built from the homepage template).
 * Kept in one place so each industry can move into its own Sanity document without touching the components.
 * Copy is a first draft for Marketing review.
 */

const ASSETS = "/assets/21x";
const ICONS = `${ASSETS}/icons`;

export type Channel = "SMS" | "RCS" | "Voice" | "Email";

/** One exchange: the customer asks, 21X answers with the next step. */
export type Exchange = { channel: Channel; ask: string; answer: string };

export type StoryMoment = Exchange & {
  /** The step's label, such as "2 days before" or "Size check". */
  label: string;
  /** Extra detail some designs show, such as the boarding pass time ("FRI 08:00"). */
  detail?: string;
};

export type StoryStyle = "tickets" | "road" | "passes" | "tags" | "moments" | "notes";

export type UseCaseTab = {
  label: string;
  items: readonly { title: string; text: string }[];
  card: Exchange;
};

export type IndustryPage = {
  slug: string;
  name: string;
  /** The name in the hero badge ("21X MORTGAGE"), when it is shorter than the full name. */
  short?: string;
  icon: string;
  /** Short line for the Industries menu. */
  menuText: string;
  hero: {
    lines: readonly [string, string];
    subtitle: string;
    video: { desktop: string; mobile: string; posterDesktop: string; posterMobile: string };
    /** One live card per 4 s scene of the 20 s loop; the last scene shows the closing line. */
    scenes: readonly Exchange[];
    closing: readonly [string, string];
  };
  customers: { title: string; logos: readonly string[] | null };
  useCases: {
    title: string;
    subtitle: string;
    tabs: readonly UseCaseTab[];
    /** Photo 1 shows on the first two tabs, photo 2 crossfades in on the others. */
    photos: readonly [Photo, Photo];
  };
  story: { style: StoryStyle; title: string; subtitle: string; person: string; moments: readonly StoryMoment[]; route?: readonly string[] };
  results: { title: string; first: string | null };
  conversations: { title: string; subtitle: string; items: readonly { channel: Channel; title: string; text: string }[] };
  cta: { subtitle: string };
};

export type Photo = { src: string; alt: string; position?: string };

const video = (slug: string) => ({
  desktop: `/videos/21x-industry-${slug}-desktop.mp4`,
  mobile: `/videos/21x-industry-${slug}-mobile.mp4`,
  posterDesktop: `${ASSETS}/industries/${slug}/poster-desktop.jpg`,
  posterMobile: `${ASSETS}/industries/${slug}/poster-mobile.jpg`,
});

const photo = (slug: string, n: 1 | 2, alt: string, position?: string): Photo => ({
  src: `${ASSETS}/industries/${slug}/photo-${n}.jpg`,
  alt,
  position,
});

const conversationsSubtitle = (audience: string) =>
  `Calls and messages the way your ${audience} would have them: natural, quick and always ending in a clear next step.`;

export const INDUSTRY_PAGES: readonly IndustryPage[] = [
  {
    slug: "sports",
    name: "Sports",
    icon: `${ICONS}/trophy.svg`,
    menuText: "Sell more tickets and memberships, and keep every fan close.",
    hero: {
      lines: ["Turn every fan", "into a lifelong customer"],
      subtitle:
        "Sell more tickets, grow memberships and keep every fan close, with AI that answers and follows up by voice, SMS and email, day and night.",
      video: video("sports"),
      scenes: [
        { channel: "SMS", ask: "Are there two seats together for Sunday?", answer: "Seats held · Section 112" },
        { channel: "SMS", ask: "Can I spread my season tickets over a few payments?", answer: "Payment plan set · Renewal confirmed" },
        { channel: "RCS", ask: "Which gate is closest to our seats?", answer: "Gate B · Parking pass sent" },
        { channel: "Voice", ask: "Do you have a suite for twelve?", answer: "Suite proposal sent · Call booked" },
      ],
      closing: ["Every fan.", "A clear next step."],
    },
    customers: { title: "Teams and leagues grow with", logos: ["Detroit Pistons", "Golf Channel", "GameAbove"] },
    useCases: {
      title: "Built for every part of the game",
      subtitle: "From the first ticket question to a renewed membership, 21X answers every fan and books the next step.",
      tabs: [
        {
          label: "Ticketing",
          items: [
            { title: "Instant answers on seats and prices", text: "Fans get seat options, prices and parking the moment they ask, by text or voice, at any hour." },
            { title: "Holds and checkout links", text: "21X holds the best seats and sends a secure checkout link, so a question turns into a sale." },
            { title: "Win back lapsed fans", text: "Personal follow-ups before key games bring casual and lapsed fans back to the stadium." },
          ],
          card: { channel: "SMS", ask: "What are my season ticket options?", answer: "Seats held · Section 112" },
        },
        {
          label: "Season members",
          items: [
            { title: "Renewals before the deadline", text: "21X reminds members, answers seat and payment questions and confirms the renewal in one conversation." },
            { title: "Payment plans in a message", text: "Members choose a plan by text, and 21X sets it up and sends the confirmation." },
            { title: "Perks members actually use", text: "Upgrades, parking and member events are offered at the right moment before each game." },
          ],
          card: { channel: "Voice", ask: "Can I spread my renewal over a few payments?", answer: "Payment plan set · Renewal confirmed" },
        },
        {
          label: "Premium & hospitality",
          items: [
            { title: "Suite and club inquiries answered", text: "Groups get options, capacity and pricing right away, day or night." },
            { title: "Proposals with a call booked", text: "21X sends the proposal and books a call with the premium team." },
            { title: "Game-day requests handled", text: "Catering, parking and guest lists are confirmed before the doors open." },
          ],
          card: { channel: "Voice", ask: "Do you have a suite for twelve?", answer: "Suite proposal sent · Call booked" },
        },
        {
          label: "Sponsorship",
          items: [
            { title: "Partner leads qualified", text: "Brands that reach out get a fast answer and a call with the partnerships team." },
            { title: "Activation details on time", text: "21X keeps partners updated on dates, assets and on-site needs." },
            { title: "Renewal conversations started early", text: "Recaps and renewal talks begin before the season ends." },
          ],
          card: { channel: "Email", ask: "Can we sponsor the family zone next season?", answer: "Partnership call · Tuesday" },
        },
      ],
      photos: [photo("sports", 1, "Friends cheering at home while they watch a game"), photo("sports", 2, "Three friends in a sunny park smiling at one phone")],
    },
    story: {
      style: "tickets",
      title: "One fan. Four moments. Every one answered.",
      subtitle: "A season-ticket story across game week, from the first question to next season's suite.",
      person: "Maya",
      moments: [
        { label: "2 days before", channel: "SMS", ask: "Two seats together for Sunday?", answer: "Seats held · Section 112" },
        { label: "Next morning", channel: "Voice", ask: "Can I spread the price over three months?", answer: "Payment plan set" },
        { label: "Game day", channel: "RCS", ask: "Which gate is closest to our seats?", answer: "Gate B · Parking pass sent" },
        { label: "After the win", channel: "Voice", ask: "Could we get a suite next season?", answer: "Premium team call · 4 PM" },
      ],
    },
    results: { title: "Results in sports", first: "Sports" },
    conversations: {
      title: "Hear 21X in real fan conversations",
      subtitle: conversationsSubtitle("fans"),
      items: [
        { channel: "Voice", title: "Season ticket renewal", text: "21X calls members before renewal day, answers questions about seats and payment plans, and renews them on the call." },
        { channel: "SMS", title: "Game-day upgrade", text: "A fan texts about better seats. 21X offers club seats, holds them and sends the upgrade link in seconds." },
        { channel: "RCS", title: "Lapsed fan win-back", text: "Rich messages with seat maps and offers bring back fans who haven't been to a game this season." },
      ],
    },
    cta: { subtitle: "Find out how 21X can turn more fan conversations into ticket sales, renewals and partnerships." },
  },
  {
    slug: "mortgage",
    name: "Mortgage & Home",
    short: "Mortgage",
    icon: `${ICONS}/home.svg`,
    menuText: "Convert more leads and connect borrowers with the right people.",
    hero: {
      lines: ["Turn every inquiry", "into a closed loan"],
      subtitle:
        "Answer borrowers and homeowners the moment they ask, book loan officers and home services, and follow up by voice, SMS and email, day and night.",
      video: video("mortgage"),
      scenes: [
        { channel: "SMS", ask: "Can I lower my monthly payment?", answer: "Refinance options sent" },
        { channel: "Voice", ask: "Can I talk to a loan officer today?", answer: "Advisor call · Today, 3 PM" },
        { channel: "RCS", ask: "Can we view this home on Saturday?", answer: "Viewing booked · Saturday 10 AM" },
        { channel: "SMS", ask: "Can someone fix my AC this week?", answer: "Technician booked · Thursday 9 AM" },
      ],
      closing: ["Every homeowner.", "A clear next step."],
    },
    customers: {
      title: "Lenders and home-service brands grow with",
      logos: ["Rocket", "UWM", "Lower", "eMortgage Capital", "HomeGenius", "Follow Up Boss", "eXp Realty", "Sierra Interactive", "ValleyDreamTeam"],
    },
    useCases: {
      title: "Built for every step to the keys",
      subtitle: "From the first rate question to the last service call, 21X answers every borrower and homeowner and books the next step.",
      tabs: [
        {
          label: "Buyers",
          items: [
            { title: "Instant answers on rates and payments", text: "Borrowers get options and next steps the moment they ask, by text or voice, at any hour." },
            { title: "Booked calls with loan officers", text: "21X qualifies each inquiry and books a call on the officer's calendar, so no lead waits." },
            { title: "Follow-ups that keep loans moving", text: "Timely reminders for documents, appraisals and closing dates keep every file on track." },
          ],
          card: { channel: "SMS", ask: "Can I lower my monthly payment?", answer: "Refinance options sent" },
        },
        {
          label: "Refinance",
          items: [
            { title: "Rate-drop alerts that start conversations", text: "When rates move, 21X reaches out with options and answers questions on the spot." },
            { title: "Savings explained clearly", text: "Homeowners see what a new rate means for their payment before they talk to anyone." },
            { title: "A call when they're ready", text: "21X books the loan officer the moment the homeowner wants to go ahead." },
          ],
          card: { channel: "Voice", ask: "Is now a good time to refinance?", answer: "Options sent · Call booked" },
        },
        {
          label: "Servicing",
          items: [
            { title: "Payment questions answered", text: "Borrowers check balances, due dates and escrow without waiting on hold." },
            { title: "Documents collected on time", text: "Reminders and quick answers keep every file complete before closing." },
            { title: "Escalations to the right person", text: "When a borrower needs a person, 21X hands off with the full context." },
          ],
          card: { channel: "SMS", ask: "When is my next payment due?", answer: "Due Nov 1 · Autopay on" },
        },
        {
          label: "Home services",
          items: [
            { title: "Service requests booked fast", text: "Homeowners book repairs and inspections by text or voice, day or night." },
            { title: "Technicians confirmed with a reminder", text: "21X confirms the visit and sends a reminder the day before." },
            { title: "Follow-ups after every visit", text: "A quick check-in after the job brings reviews and repeat bookings." },
          ],
          card: { channel: "SMS", ask: "Can someone fix my AC this week?", answer: "Technician booked · Thursday 9 AM" },
        },
      ],
      photos: [photo("mortgage", 1, "A family hugging by tall sunlit windows in a white room"), photo("mortgage", 2, "A couple walking into their bright, empty new home")],
    },
    story: {
      style: "road",
      title: "From the first question to the keys",
      subtitle: "A home-buying story: every question answered, every next step booked, all the way to moving day.",
      person: "Jordan",
      moments: [
        { label: "First question", channel: "SMS", ask: "Can I lower my monthly payment?", answer: "3 refinance options sent" },
        { label: "Pre-approval", channel: "Voice", ask: "Can I talk to a loan officer today?", answer: "Advisor call · Today, 3 PM" },
        { label: "The viewing", channel: "RCS", ask: "Can we see the house on Saturday?", answer: "Viewing booked · Sat 10 AM" },
        { label: "Moving in", channel: "SMS", ask: "Can someone check the AC before we move in?", answer: "Technician booked · Thu 9 AM" },
      ],
    },
    results: { title: "Results in mortgage & home", first: "Mortgage" },
    conversations: {
      title: "Hear 21X in real borrower conversations",
      subtitle: conversationsSubtitle("borrowers and homeowners"),
      items: [
        { channel: "Voice", title: "Refinance check-in", text: "21X calls homeowners when rates move, explains their options and books a call with a loan officer." },
        { channel: "SMS", title: "Home viewing request", text: "A buyer texts about a listing. 21X shares open times, books the viewing and sends a reminder." },
        { channel: "Email", title: "Document follow-up", text: "21X reminds borrowers about missing documents and answers their questions until the file is complete." },
      ],
    },
    cta: { subtitle: "Find out how 21X can turn more borrower and homeowner conversations into booked calls, closed loans and repeat business." },
  },
];

export function getIndustryPage(slug: string) {
  return INDUSTRY_PAGES.find((industry) => industry.slug === slug);
}
