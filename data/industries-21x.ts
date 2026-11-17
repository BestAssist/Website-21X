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

export type StoryStyle = "tickets" | "road" | "passes" | "moments" | "notes";

export type UseCaseTab = {
  label: string;
  /** Shorter label for phones, so the tabs fit on one line. */
  short?: string;
  items: readonly { title: string; text: string }[];
  card: Exchange;
};

/** A 9:16 video of a real conversation, shown under its card (Khalid's RCS demos 11/12; one per card, 11/17 5:24 pm). */
export type ConversationVideo = { src: string; poster: string };

/**
 * One example card: Voice, RCS or SMS (Khalid, 11/17 5:24 pm: just these three, the best example of each). The 9:16
 * video goes under the card; until it arrives the frame shows `preview`, the exchange the video will show.
 * link: false drops "Hear a live AI call" (only shown with the live call field off).
 */
export type ConversationItem = {
  channel: Channel;
  title: string;
  text: string;
  preview: { ask: string; answer: string };
  video?: ConversationVideo;
  link?: boolean;
};

export type IndustryPage = {
  slug: string;
  name: string;
  /** The name in the hero badge ("21X CAMPUS"), when it differs from the full name; the menu and footer keep `name`. */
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
  /**
   * hidden: the logo section stays off the page for now (Private and Public Education, Khalid 11/12).
   * mark: false when the title does not end with the 21X mark (Insurance, Khalid 11/12).
   */
  customers: { title: string; logos: readonly string[] | null; hidden?: boolean; mark?: boolean };
  useCases: {
    title: string;
    subtitle: string;
    tabs: readonly UseCaseTab[];
    /** Photo 1 shows on the first two tabs, photo 2 crossfades in on the others. */
    photos: readonly [Photo, Photo];
  };
  story: { style: StoryStyle; title: string; subtitle: string; person: string; moments: readonly StoryMoment[]; route?: readonly string[] };
  results: { title: string; first: string | null };
  /** hidden: the section stays off the page for now (Insurance, until there are real conversations; Khalid 11/12). */
  conversations: {
    title: string;
    subtitle: string;
    hidden?: boolean;
    items: readonly [ConversationItem, ConversationItem, ConversationItem];
  };
  /** The security section title when the industry has its own; otherwise the homepage title. */
  security?: { title: string };
  /** title: the closing headline when the industry has its own; otherwise "See what 21X can do for your team". */
  cta: { title?: string; subtitle: string };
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

// The order of Khalid's list (11/11): Sports, Private Aviation, Mortgage and Real Estate Services, Private and Public
// Education, Home Services (being built) and Insurance.
export const INDUSTRY_PAGES: readonly IndustryPage[] = [
  {
    slug: "sports",
    name: "Sports",
    // Hero badge only: "21X SPORTS POWERED BY GAMEABOVE" (Khalid, 11/13).
    short: "Sports powered by GameAbove",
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
      title: "Experience 21X in real fan conversations",
      subtitle: conversationsSubtitle("fans"),
      items: [
        {
          channel: "Voice",
          title: "Season ticket renewal",
          text: "21X calls members before renewal day, answers questions about seats and payment plans, and renews them on the call.",
          preview: { ask: "Can I keep my seats and pay monthly?", answer: "Seats kept · Payment plan set" },
        },
        {
          channel: "RCS",
          title: "Lapsed fan win-back",
          text: "Rich messages with seat maps and offers bring back fans who haven't been to a game this season.",
          preview: { ask: "Any good seats left for Sunday?", answer: "Seat map sent · Offer applied" },
          // Khalid's Detroit Lions game-day RCS demo (11/12).
          video: { src: "/videos/21x-rcs-example-sports.mp4", poster: `${ASSETS}/industries/sports/rcs-example-poster.jpg` },
        },
        {
          channel: "SMS",
          title: "Game-day upgrade",
          text: "A fan texts about better seats. 21X offers club seats, holds them and sends the upgrade link in seconds.",
          preview: { ask: "Any better seats for tonight?", answer: "Club seats held · Upgrade link sent" },
          link: false,
        },
      ],
    },
    cta: { subtitle: "Find out how 21X can turn more fan conversations into ticket sales, renewals and partnerships." },
  },
  {
    slug: "aviation",
    // Private aviation, never "Travel" (Corey and Khalid, 11/11).
    name: "Private Aviation",
    // Hero badge only: "21X AVIATION"; the menu keeps "Private Aviation" (Khalid, 11/13).
    short: "Aviation",
    icon: `${ICONS}/plane.svg`,
    menuText: "Answer every charter request and coordinate FBO concierge services.",
    hero: {
      lines: ["Answer every charter request,", "day or night"],
      subtitle:
        "Quote trips, arrange FBO concierge services and keep every passenger informed, with AI that answers and follows up by voice, SMS and email.",
      video: video("aviation"),
      scenes: [
        { channel: "SMS", ask: "I need a jet to Aspen on Friday.", answer: "Charter quote sent" },
        { channel: "SMS", ask: "Can you have fuel and catering ready by 8?", answer: "FBO Concierge confirmed" },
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
            { title: "FBO Concierge, arranged", text: "Fuel, catering and cars are confirmed with the FBO before the client has to ask twice." },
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
          card: { channel: "SMS", ask: "Can you have fuel and catering ready by 8?", answer: "FBO Concierge confirmed" },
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
        { label: "FBO Concierge", detail: "READY 08:00", channel: "SMS", ask: "Can you have fuel and catering ready by 8?", answer: "Confirmed with the FBO" },
        { label: "Arrival", detail: "LAND 13:10", channel: "Voice", ask: "Is there a car waiting when we land?", answer: "Car booked · 2:40 PM" },
        { label: "Change", detail: "PAX 5 → 6", channel: "SMS", ask: "Can we add one more passenger?", answer: "Manifest updated" },
      ],
    },
    results: { title: "Results in aviation", first: "Aviation" },
    conversations: {
      title: "Hear 21X in real charter conversations",
      subtitle: conversationsSubtitle("clients and passengers"),
      items: [
        {
          channel: "Voice",
          title: "Charter request",
          text: "A client calls for a jet on Friday. 21X checks aircraft, sends a quote and confirms the trip.",
          preview: { ask: "I need a jet to Aspen on Friday.", answer: "Charter quote sent · 2 options" },
        },
        {
          channel: "RCS",
          title: "FBO Concierge",
          text: "21X confirms fuel, catering and a car with the FBO and texts the client when everything is set.",
          preview: { ask: "Can you have fuel and catering ready by 8?", answer: "Fuel, catering and car confirmed" },
          // Khalid's FBO RCS demo (11/12): ramp, fuel and a rental car booked with Susquehanna Jet Center.
          video: { src: "/videos/21x-rcs-example-aviation.mp4", poster: `${ASSETS}/industries/aviation/rcs-example-poster.jpg` },
        },
        {
          channel: "SMS",
          title: "Passenger change",
          text: "A client texts to add a late passenger. 21X updates the manifest and sends everyone the new details.",
          preview: { ask: "Can we add one more passenger?", answer: "Manifest updated · Details sent" },
        },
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
        {
          channel: "Voice",
          title: "Refinance check-in",
          text: "21X calls homeowners when rates move, explains their options and books a call with a loan officer.",
          preview: { ask: "Is now a good time to refinance?", answer: "Options shared · Loan officer call booked" },
        },
        {
          channel: "RCS",
          title: "Home viewing request",
          text: "A buyer asks about a listing. 21X sends photos and open times in a rich message, books the viewing and sends a reminder.",
          preview: { ask: "Can we see this home on Saturday?", answer: "Viewing booked · Saturday 10 AM" },
        },
        {
          channel: "SMS",
          title: "Document follow-up",
          text: "21X texts borrowers about missing documents and answers their questions until the file is complete.",
          preview: { ask: "Which documents are still missing?", answer: "Checklist sent · Upload link shared" },
        },
      ],
    },
    cta: { subtitle: "Find out how 21X can turn more borrower and homeowner conversations into booked calls, closed loans and repeat business." },
  },
  {
    slug: "universities",
    // Private and public schools, colleges and universities (Khalid, 11/11). The hero keeps the product name,
    // "21X Campus" (11/10).
    name: "Private and Public Education",
    short: "Campus",
    icon: `${ICONS}/cap.svg`,
    menuText: "Guide students and families from the first question to enrollment.",
    hero: {
      // Copy from here down is Khalid's (Figma comments, 11/12): the full campus relationship, from prospective
      // students to alumni and donors.
      lines: ["Turn every campus conversation", "into the next right action"],
      subtitle:
        "From prospective students and families to current students and alumni, 21X handles conversations across voice, SMS and email, then answers, follows up, schedules or routes each person to the right campus team.",
      video: video("universities"),
      scenes: [
        { channel: "SMS", ask: "When is the application deadline?", answer: "Deadline and checklist sent" },
        { channel: "Email", ask: "Do I qualify for financial aid?", answer: "Aid advisor call · Monday" },
        { channel: "Voice", ask: "Can I talk to someone in admissions?", answer: "Advisor call booked · Tomorrow" },
        { channel: "SMS", ask: "Can we join a campus tour?", answer: "Campus tour booked · Friday" },
      ],
      closing: ["Every student.", "A clear next step."],
    },
    customers: { title: "Institutions grow with", logos: null, hidden: true },
    useCases: {
      title: "Built for the full campus relationship",
      subtitle:
        "From a prospective student's first question to an alum's next opportunity to give back, 21X keeps conversations responsive, connected and moving toward a clear next step.",
      tabs: [
        {
          label: "Recruitment & admissions",
          short: "Admissions",
          items: [
            {
              title: "Questions answered when they are asked",
              text: "Prospective students and families get timely answers about programs, deadlines, requirements and next steps across voice, SMS and email.",
            },
            {
              title: "Counselor conversations scheduled",
              text: "When a question needs a person, 21X schedules time with the right admissions counselor or routes the conversation based on the institution's workflow.",
            },
            {
              title: "Follow-up through enrollment",
              text: "21X keeps important deadlines, missing steps and yield conversations moving so admitted students know what to do next.",
            },
          ],
          card: { channel: "SMS", ask: "What is the application deadline?", answer: "Deadline and checklist sent" },
        },
        {
          label: "Financial aid",
          short: "Aid",
          items: [
            {
              title: "Common aid questions answered",
              text: "Families get clear, institution-approved information about aid, scholarships, costs and required documents.",
            },
            { title: "Aid appointments booked", text: "21X schedules time with a financial-aid advisor when a family needs guidance from a person." },
            {
              title: "Forms kept on track",
              text: "Timely reminders help students and families stay on top of FAFSA steps and institution-specific documentation.",
            },
          ],
          card: { channel: "Email", ask: "Do we need another aid document?", answer: "Checklist shared and advisor call booked" },
        },
        {
          label: "Student services",
          short: "Services",
          items: [
            {
              title: "Routine questions handled",
              text: "Students can get timely answers about campus services, office hours and common processes without waiting for a team member to become available.",
            },
            {
              title: "Appointments routed and scheduled",
              text: "21X connects students with advising, student accounts or another appropriate campus office when the next step requires staff support.",
            },
            {
              title: "Follow-up that closes the loop",
              text: "Reminders and check-ins help keep service requests and scheduled appointments from going quiet.",
            },
          ],
          card: { channel: "Voice", ask: "I need to speak with an academic advisor.", answer: "Advising appointment booked for Thursday" },
        },
        {
          label: "Campus visits",
          short: "Visits",
          items: [
            {
              title: "Tours booked in a conversation",
              text: "Students and families can find and schedule available campus tours through a natural voice, text or email conversation.",
            },
            { title: "Visitors prepared before arrival", text: "21X confirms the visit and shares institution-approved directions, timing and reminders." },
            {
              title: "Interest followed after the tour",
              text: "A timely check-in answers follow-up questions and helps the prospective student take the next step.",
            },
          ],
          card: { channel: "SMS", ask: "Can we join a campus tour?", answer: "Campus tour booked for Friday" },
        },
        {
          label: "Alumni & advancement",
          short: "Alumni",
          items: [
            {
              title: "Alumni relationships reactivated",
              text: "21X helps alumni teams reconnect around reunions, events, volunteer opportunities, annual giving and institution priorities through timely, relevant outreach.",
            },
            {
              title: "Giving interest routed to the right person",
              text: "When an alumnus wants to discuss a program, fund or larger gift, 21X captures the interest and schedules a conversation with the appropriate development officer.",
            },
            {
              title: "Campaign follow-up kept moving",
              text: "21X follows up across voice, SMS and email, records the outcome and gives advancement teams a clear next action without replacing the human relationship at the center of giving.",
            },
          ],
          card: {
            channel: "Email",
            ask: "I would like to learn more about supporting first-generation students.",
            answer: "Development conversation booked for Tuesday",
          },
        },
      ],
      photos: [
        photo("universities", 1, "Two women talking on a sunny, tree-lined path"),
        photo("universities", 2, "Two students under sunny trees looking at a notebook", "0% 50%"),
      ],
    },
    story: {
      style: "notes",
      title: "Every stage of the campus relationship, connected",
      subtitle:
        "One person can move from prospective student to graduate, alumnus, volunteer and donor. 21X helps campus teams keep each conversation responsive and carry the relationship toward the next useful action.",
      person: "Ava",
      moments: [
        { label: "Prospective student", channel: "SMS", ask: "When is the application due?", answer: "Deadline and checklist sent" },
        { label: "Family", channel: "Email", ask: "Can we speak with financial aid?", answer: "Advisor call booked" },
        { label: "Current student", channel: "Voice", ask: "I need help choosing classes.", answer: "Advising appointment scheduled" },
        { label: "Prospective donor", channel: "SMS", ask: "Can I support the nursing program?", answer: "Development conversation booked" },
      ],
    },
    results: { title: "Results in education", first: "Universities" },
    conversations: {
      title: "Hear 21X in real applicant conversations",
      subtitle: conversationsSubtitle("applicants and families"),
      items: [
        {
          channel: "Voice",
          title: "Student-services request",
          text: "A student explains what they need. 21X answers, routes or schedules the appropriate campus support.",
          preview: { ask: "I need to speak with an academic advisor.", answer: "Advising appointment booked · Thursday" },
        },
        {
          channel: "RCS",
          title: "Alumni giving outreach",
          text: "21X reconnects with an alum in a rich message, learns which priorities matter and schedules a development conversation when interest is present.",
          preview: { ask: "I'd like to support first-generation students.", answer: "Development conversation booked · Tuesday" },
        },
        {
          channel: "SMS",
          title: "Deadline reminder",
          text: "21X reaches prospective students before a deadline, answers questions and shares the next step.",
          preview: { ask: "When is the application due?", answer: "Deadline and checklist sent" },
        },
      ],
    },
    cta: {
      title: "See what 21X can do across your campus",
      subtitle:
        "Explore how 21X can help your teams respond, follow up, schedule and route conversations across enrollment, student services, alumni engagement and advancement.",
    },
  },
  {
    slug: "insurance",
    name: "Insurance",
    icon: `${ICONS}/shield.svg`,
    // For insurance companies, life insurance included (Khalid, 11/11).
    menuText: "Quote, renew and update policies, from auto and home to life insurance.",
    hero: {
      lines: ["Be there for every policyholder,", "at every turn"],
      // Copy from here down is Khalid's (Figma comments, 11/12); the live cards use his story exchanges.
      subtitle:
        "From a first quote to a claim after a storm, 21X handles routine conversations across voice, SMS, and email, gathers the right information, and moves each customer toward the next step.",
      video: video("insurance"),
      scenes: [
        { channel: "SMS", ask: "I need to add a car to my policy.", answer: "Request captured · Required details collected" },
        { channel: "Voice", ask: "Am I covered for a rental?", answer: "Approved answer provided · Next step confirmed" },
        { channel: "Voice", ask: "Can I speak with my agent?", answer: "Call scheduled · Context attached" },
        { channel: "SMS", ask: "A storm damaged my fence.", answer: "Loss details collected · Claims workflow initiated" },
      ],
      closing: ["Every policyholder.", "A clear next step."],
    },
    customers: { title: "Trusted by insurance and financial services teams", logos: ["Mutual of Omaha", "Ethos", "QuinStreet"], mark: false },
    useCases: {
      title: "Built for the conversations insurance teams handle every day",
      subtitle:
        "From quote follow-up to policy service and claims intake, 21X keeps context moving across voice, SMS, and email and brings in a licensed professional when judgment or expertise is required.",
      tabs: [
        {
          label: "Sales and quotes",
          short: "Quotes",
          items: [
            { title: "Instant quote follow-up", text: "Respond as soon as a prospect asks and continue follow-up across voice, SMS, and email." },
            {
              title: "Coverage needs captured",
              text: "Ask the right questions, capture intent and timing, and prepare the licensed agent for the conversation.",
            },
            { title: "Appointments that keep moving", text: "Schedule callbacks and route ready prospects to the right person." },
          ],
          card: { channel: "Voice", ask: "Am I covered for a rental?", answer: "Approved answer provided · Next step confirmed" },
        },
        {
          label: "Policy service",
          short: "Service",
          items: [
            {
              title: "Vehicle and driver change requests",
              text: "Collect the required details, initiate the connected policy workflow, and send confirmation when the change is complete.",
            },
            {
              title: "Address and coverage change requests",
              text: "Answer routine questions, capture the requested change, and route it for review when needed.",
            },
            { title: "Renewal support", text: "Send proactive reminders, answer common questions, and involve a licensed agent when needed." },
          ],
          card: { channel: "SMS", ask: "I need to add a car to my policy.", answer: "Request captured · Required details collected" },
        },
        {
          label: "Licensed agent handoffs",
          short: "Agents",
          items: [
            { title: "Warm handoffs to licensed agents", text: "Transfer or schedule the conversation with the customer's needs and context attached." },
            { title: "Qualified before the call", text: "Capture intent, coverage needs, and timing before a licensed agent connects." },
            {
              title: "Follow-up without gaps",
              text: "Continue configured outreach until the prospect responds, opts out, or is ready for a licensed agent.",
            },
          ],
          card: { channel: "Voice", ask: "Can I speak with my agent?", answer: "Call scheduled · Context attached" },
        },
        {
          label: "Claims intake",
          short: "Claims",
          items: [
            { title: "First notice of loss, any hour", text: "Gather incident details immediately and initiate the appropriate claims workflow." },
            { title: "Inspection scheduling", text: "Offer available times and confirm the appointment through connected workflows." },
            { title: "Proactive status updates", text: "Keep claimants informed without requiring another inbound call." },
          ],
          card: { channel: "SMS", ask: "A storm damaged my fence.", answer: "Loss details collected · Claims workflow initiated" },
        },
      ],
      photos: [photo("insurance", 1, "A man relaxing on a white sofa in a bright loft, on a call"), photo("insurance", 2, "A couple on a sofa by a bright window while she takes a call")],
    },
    story: {
      style: "moments",
      title: "One connected conversation from policy change to claim",
      subtitle:
        "21X carries context forward as customer needs change, keeping routine requests moving and involving your team at the right moment.",
      person: "Sam",
      moments: [
        { label: "Policy change", channel: "SMS", ask: "I need to add a car to my policy.", answer: "Request captured · Required details collected" },
        { label: "Coverage question", channel: "Voice", ask: "Am I covered for a rental?", answer: "Approved answer provided · Next step confirmed" },
        { label: "Licensed agent handoff", channel: "Voice", ask: "Can I speak with my agent?", answer: "Call scheduled · Context attached" },
        { label: "Claim intake", channel: "SMS", ask: "A storm damaged my fence.", answer: "Loss details collected · Claims workflow initiated" },
      ],
    },
    results: { title: "Results in insurance", first: null },
    conversations: {
      title: "Hear 21X in real policyholder conversations",
      subtitle: conversationsSubtitle("policyholders"),
      hidden: true,
      items: [
        {
          channel: "Voice",
          title: "Rental coverage question",
          text: "A caller asks if a rental is covered. 21X checks the policy and sends the details.",
          preview: { ask: "Am I covered for a rental?", answer: "Approved answer provided · Details sent" },
        },
        {
          channel: "RCS",
          title: "Adding a new car",
          text: "A customer messages about a new car. 21X adds it to the policy and sends the updated ID card in a rich message.",
          preview: { ask: "I need to add a car to my policy.", answer: "Car added · New ID card sent" },
        },
        {
          channel: "SMS",
          title: "Claim after a storm",
          text: "A homeowner texts about fence damage. 21X collects the loss details and books the adjuster.",
          preview: { ask: "A storm damaged my fence.", answer: "Loss details collected · Adjuster booked" },
        },
      ],
    },
    security: { title: "Security and governance built for enterprise review" },
    cta: {
      title: "See what 21X can do for your insurance team",
      subtitle:
        "Explore how 21X can support quote follow-up, policy service, claims intake, and licensed agent handoffs across voice, SMS, and email.",
    },
  },
];

export function getIndustryPage(slug: string) {
  return INDUSTRY_PAGES.find((industry) => industry.slug === slug);
}
