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
  /** Shorter label for phones, so all four tabs fit on one line. */
  short?: string;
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
  /** Search keywords for the page, alongside the title and description. */
  keywords?: readonly string[];
  hero: {
    lines: readonly [string, string];
    subtitle: string;
    video: { desktop: string; mobile: string; desktopHevc: string; mobileHevc: string; posterDesktop: string; posterMobile: string };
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
  desktopHevc: `/videos/21x-industry-${slug}-desktop-hevc.mp4`,
  mobileHevc: `/videos/21x-industry-${slug}-mobile-hevc.mp4`,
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

// The order of Khalid's list (11/11).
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
          short: "Tickets",
          items: [
            { title: "Instant answers on seats and prices", text: "Fans get seat options, prices and parking the moment they ask, by text or voice, at any hour." },
            { title: "Holds and checkout links", text: "21X holds the best seats and sends a secure checkout link, so a question turns into a sale." },
            { title: "Win back lapsed fans", text: "Personal follow-ups before key games bring casual and lapsed fans back to the stadium." },
          ],
          card: { channel: "SMS", ask: "What are my season ticket options?", answer: "Seats held · Section 112" },
        },
        {
          label: "Season members",
          short: "Members",
          items: [
            { title: "Renewals before the deadline", text: "21X reminds members, answers seat and payment questions and confirms the renewal in one conversation." },
            { title: "Payment plans in a message", text: "Members choose a plan by text, and 21X sets it up and sends the confirmation." },
            { title: "Perks members actually use", text: "Upgrades, parking and member events are offered at the right moment before each game." },
          ],
          card: { channel: "Voice", ask: "Can I spread my renewal over a few payments?", answer: "Payment plan set · Renewal confirmed" },
        },
        {
          label: "Premium & hospitality",
          short: "Premium",
          items: [
            { title: "Suite and club inquiries answered", text: "Groups get options, capacity and pricing right away, day or night." },
            { title: "Proposals with a call booked", text: "21X sends the proposal and books a call with the premium team." },
            { title: "Game-day requests handled", text: "Catering, parking and guest lists are confirmed before the doors open." },
          ],
          card: { channel: "Voice", ask: "Do you have a suite for twelve?", answer: "Suite proposal sent · Call booked" },
        },
        {
          label: "Sponsorship",
          short: "Sponsors",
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
    slug: "aviation",
    // Private aviation, never "Travel" (Corey and Khalid, 11/11).
    name: "Private Aviation",
    icon: `${ICONS}/plane.svg`,
    menuText: "Answer every charter request and coordinate ground services.",
    hero: {
      lines: ["Answer every charter request,", "day or night"],
      subtitle:
        "Quote trips, arrange ground services and keep every passenger informed, with AI that answers and follows up by voice, SMS and email.",
      video: video("aviation"),
      scenes: [
        { channel: "SMS", ask: "I need a jet to Aspen on Friday.", answer: "Charter quote sent" },
        { channel: "SMS", ask: "Can you have fuel and catering ready by 8?", answer: "Ground services confirmed" },
        { channel: "Voice", ask: "Is there a car waiting when we land?", answer: "Car booked · Arrival 2:40 PM" },
        { channel: "SMS", ask: "Can we add one more passenger?", answer: "Manifest updated" },
      ],
      closing: ["Every flight.", "A clear next step."],
    },
    customers: { title: "Charter operators and FBOs grow with", logos: ["AVFlight", "Avfuel", "Premier Jets"] },
    useCases: {
      title: "Built for every leg of the trip",
      subtitle: "From the first charter request to the car waiting at landing, 21X answers every client and handles the details.",
      tabs: [
        {
          label: "Charter",
          items: [
            { title: "Instant charter quotes", text: "Clients get aircraft options and a quote the moment they ask, day or night." },
            { title: "Ground services, arranged", text: "Fuel, catering and cars are confirmed with the FBO before the client has to ask twice." },
            { title: "Every passenger kept informed", text: "Manifest changes, timing updates and arrival details go out by text or voice automatically." },
          ],
          card: { channel: "Voice", ask: "I need a jet to Aspen on Friday.", answer: "Charter quote sent" },
        },
        {
          label: "FBO services",
          short: "FBO",
          items: [
            { title: "Arrivals planned ahead", text: "Fuel, hangar space and crew cars are booked before the aircraft lands." },
            { title: "Requests answered day and night", text: "Pilots and dispatchers get answers on services and fees at any hour." },
            { title: "Front desk freed up", text: "21X handles routine calls so the team can focus on the people in the lobby." },
          ],
          card: { channel: "SMS", ask: "Can you have fuel and catering ready by 8?", answer: "Ground services confirmed" },
        },
        {
          label: "Aircraft owners",
          short: "Owners",
          items: [
            { title: "Trips booked in one conversation", text: "Owners request flights by text or voice and 21X confirms crew and aircraft." },
            { title: "Owner updates without the chase", text: "Hours, costs and schedules are shared the moment owners ask." },
            { title: "A person when it matters", text: "21X hands off to the owner's account manager with full context." },
          ],
          card: { channel: "Voice", ask: "Is there a car waiting when we land?", answer: "Car booked · Arrival 2:40 PM" },
        },
        {
          label: "Maintenance",
          items: [
            { title: "Service visits scheduled", text: "21X books inspections and repairs around the flying schedule." },
            { title: "Parts and status updates", text: "Owners and crews get status updates without calling the shop." },
            { title: "Reminders before due dates", text: "Upcoming inspections are flagged early so the aircraft stays available." },
          ],
          card: { channel: "SMS", ask: "When is the next inspection due?", answer: "Inspection booked · Mon 7 AM" },
        },
      ],
      photos: [photo("aviation", 1, "A couple on a phone call inside a private jet cabin"), photo("aviation", 2, "A traveler at the terminal glass with private jets behind")],
    },
    story: {
      style: "passes",
      title: "Every request, wheels up on time",
      subtitle: "A charter story from the first call to landing, with every detail handled before it's asked twice.",
      person: "Daniel",
      route: ["09:02", "09:20", "13:10", "13:45"],
      moments: [
        { label: "Request", detail: "FRI 08:00", channel: "Voice", ask: "I need a jet to Aspen on Friday.", answer: "Charter quote sent · 2 options" },
        { label: "Ground services", detail: "READY 08:00", channel: "SMS", ask: "Can you have fuel and catering ready by 8?", answer: "Confirmed with the FBO" },
        { label: "Arrival", detail: "LAND 13:10", channel: "Voice", ask: "Is there a car waiting when we land?", answer: "Car booked · 2:40 PM" },
        { label: "Change", detail: "PAX 5 → 6", channel: "SMS", ask: "Can we add one more passenger?", answer: "Manifest updated" },
      ],
    },
    results: { title: "Results in aviation", first: "Aviation" },
    conversations: {
      title: "Hear 21X in real charter conversations",
      subtitle: conversationsSubtitle("clients and passengers"),
      items: [
        { channel: "Voice", title: "Charter request", text: "A client calls for a jet on Friday. 21X checks aircraft, sends a quote and confirms the trip." },
        { channel: "SMS", title: "Ground services", text: "21X confirms fuel, catering and a car with the FBO and texts the client when everything is set." },
        { channel: "Voice", title: "Passenger change", text: "A late extra passenger is added, the manifest is updated and everyone gets the new details." },
      ],
    },
    cta: { subtitle: "Find out how 21X can turn more client conversations into booked charters, smooth trips and repeat flyers." },
  },
  {
    slug: "mortgage",
    // Khalid 11/11: this page covers mortgage and real estate services; the hero keeps "21X Home".
    name: "Mortgage and Real Estate Services",
    short: "Home",
    icon: `${ICONS}/home.svg`,
    menuText: "Convert more buyer and borrower leads and connect them with the right people.",
    // The search terms Khalid named (11/11).
    keywords: ["Mortgage Banking", "Mortgage Lending", "Home Refinancing", "Real Estate", "Mortgage and Real Estate Services"],
    hero: {
      lines: ["Turn every inquiry", "into a closed loan"],
      subtitle:
        "Answer borrowers and buyers the moment they ask, book loan officers and agents, and follow up by voice, SMS and email, day and night.",
      video: video("mortgage"),
      scenes: [
        { channel: "SMS", ask: "Can I lower my monthly payment?", answer: "Refinance options sent" },
        { channel: "Voice", ask: "Can I talk to a loan officer today?", answer: "Advisor call · Today, 3 PM" },
        { channel: "RCS", ask: "Can we view this home on Saturday?", answer: "Viewing booked · Saturday 10 AM" },
        { channel: "SMS", ask: "Can the appraiser come this week?", answer: "Appraisal booked · Thursday 9 AM" },
      ],
      closing: ["Every homeowner.", "A clear next step."],
    },
    customers: {
      title: "Lenders and agents grow with",
      logos: ["Rocket", "UWM", "Lower", "eMortgage Capital", "HomeGenius", "Follow Up Boss", "eXp Realty", "Sierra Interactive", "ValleyDreamTeam"],
    },
    useCases: {
      title: "Built for every step to closing",
      subtitle: "From the first rate question to closing day, 21X answers every borrower, buyer and agent and books the next step.",
      tabs: [
        {
          // Khalid's Figma comments (11/11): the full names, kept short on phones.
          label: "Mortgage Lending",
          short: "Lending",
          items: [
            { title: "Instant answers on every loan inquiry", text: "Borrowers get rates, programs and next steps the moment they ask, by text or voice, at any hour." },
            { title: "Booked calls with loan officers", text: "21X qualifies each inquiry and books a call on the officer's calendar, so no lead waits." },
            { title: "Applications that keep moving", text: "Reminders for documents, appraisals and closing dates keep every file on track." },
          ],
          card: { channel: "SMS", ask: "Can I get pre-approved this week?", answer: "Pre-approval call · Today, 4 PM" },
        },
        {
          label: "Home Refinancing",
          short: "Refinancing",
          items: [
            { title: "Rate-drop alerts that start conversations", text: "When rates move, 21X reaches out with options and answers questions on the spot." },
            { title: "Savings explained clearly", text: "Homeowners see what a new rate means for their payment before they talk to anyone." },
            { title: "A call when they're ready", text: "21X books the loan officer the moment the homeowner wants to go ahead." },
          ],
          card: { channel: "Voice", ask: "Is now a good time to refinance?", answer: "Options sent · Call booked" },
        },
        {
          label: "Real Estate",
          items: [
            { title: "Listings answered in seconds", text: "Buyers get the price, open-house times and next steps the moment they ask about a home." },
            { title: "Viewings booked with agents", text: "21X books the showing on the agent's calendar and sends a reminder the day before." },
            { title: "From offer to closing, on track", text: "Updates on offers, inspections and closing dates reach buyers before they have to ask." },
          ],
          card: { channel: "RCS", ask: "Can we view this home on Saturday?", answer: "Viewing booked · Saturday 10 AM" },
        },
      ],
      photos: [photo("mortgage", 1, "A family hugging by tall sunlit windows in a white room"), photo("mortgage", 2, "A couple walking into their bright, empty new home")],
    },
    story: {
      style: "road",
      title: "From the first question to closing",
      subtitle: "A refinance story: every question answered, every next step booked, all the way to closing day.",
      person: "Jordan",
      moments: [
        { label: "First question", channel: "SMS", ask: "Can I lower my monthly payment?", answer: "3 refinance options sent" },
        { label: "Rate review", channel: "Voice", ask: "Can I talk to a loan officer today?", answer: "Advisor call · Today, 3 PM" },
        { label: "Appraisal", channel: "RCS", ask: "Can the appraiser come this week?", answer: "Appraisal booked · Thu 10 AM" },
        { label: "Closing date", channel: "SMS", ask: "Can we sign the papers on Friday?", answer: "Signing booked · Fri 11 AM" },
      ],
    },
    results: { title: "Results in mortgage & real estate", first: "Mortgage" },
    conversations: {
      title: "Hear 21X in real conversations",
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
