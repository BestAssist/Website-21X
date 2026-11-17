/**
 * Homepage content for the 21X redesign (final design V7, Option A).
 * Kept in one place so it can move into Sanity without touching the components.
 */

const ASSETS = "/assets/21x";

export const SITE_LINKS = {
  contact: "/contact",
  liveCall: "/try",
  signIn: "https://accounts.structurely.com/",
  /** Product pages are planned; until they exist, the offer links go to sales. */
  platform: "/contact",
  developers: "/contact",
} as const;

/**
 * The live call field: one green pill, the phone number on the left and buttonLabel on the right as the submit. It
 * takes the place of the "Hear a live AI call" button in the hero (where "Talk to our team" goes too), the closing
 * call to action and under the industry conversation cards (Khalid, 11/17: one of the top lead drivers; pill style
 * 11:31 am). show: false brings the buttons back.
 */
export const LIVE_CALL_FIELD = {
  show: true,
  buttonLabel: "Experience a real call with 21X AI",
};

export const HERO = {
  lines: ["Every conversation", "Every channel"],
  subtitle:
    "The enterprise AI-agent platform that turns customer conversations across voice, SMS/RCS, and email into revenue.",
  primaryCta: { label: "Talk to our team", href: SITE_LINKS.contact },
  secondaryCta: { label: "Hear a live AI call", href: SITE_LINKS.liveCall },
  video: {
    desktop: "/videos/21x-hero-desktop.mp4",
    mobile: "/videos/21x-hero-mobile.mp4",
    desktopHevc: "/videos/21x-hero-desktop-hevc.mp4",
    mobileHevc: "/videos/21x-hero-mobile-hevc.mp4",
    posterDesktop: `${ASSETS}/hero/hero-poster-desktop.jpg`,
    posterMobile: `${ASSETS}/hero/hero-poster-mobile.jpg`,
    /** The full 21X video with sound, opened by "Watch the video". */
    film: {
      src: "/videos/21x-film.mp4",
      poster: `${ASSETS}/hero/film-poster.jpg`,
    },
  },
  /**
   * The 30 s loop opens on 21X (the AI chip and the city, 0:00–0:04), then one 4 s scene per industry, and closes
   * on the globe (0:28–0:30). Live conversation cards are shown over the industry scenes, one per scene.
   * The video itself has no text, so these stay sharp and are easy to change.
   */
  introSeconds: 4,
  scenes: [
    {
      industry: "Sports",
      channel: "SMS",
      ask: "What are my season ticket options?",
      answer: "Seats held · Section 112",
    },
    {
      industry: "Mortgage & Home",
      channel: "SMS",
      ask: "Can I talk through my options?",
      answer: "Advisor call · Today, 3 PM",
    },
    {
      industry: "Aviation",
      channel: "SMS",
      ask: "Help me plan my next trip",
      answer: "Trip details sent to an advisor",
    },
    {
      industry: "Retail",
      channel: "SMS",
      ask: "Is this in my size?",
      answer: "Held for pickup today",
    },
    {
      industry: "Insurance",
      channel: "Voice",
      ask: "Can I add my new car to my policy?",
      answer: "Policy updated · Confirmation sent",
    },
    {
      industry: "Universities",
      channel: "Email",
      ask: "When is the application deadline?",
      answer: "Campus tour booked · Friday",
    },
  ],
  /** Shown over the 21X opening and closing (the globe, 0:28–0:30, then the chip and the city, 0:00–0:04). */
  closing: ["Every customer.", "A clear next step."],
};

export type CustomerLogo = {
  name: string;
  src: string;
  /** Size in the desktop grid; tablet keeps it, mobile scales it down. */
  width: number;
  height: number;
};

export const CUSTOMER_LOGOS: readonly CustomerLogo[] = [
  { name: "Rocket", src: "rocket.png", width: 151, height: 28 },
  {
    name: "Mutual of Omaha",
    src: "mutual-of-omaha.png",
    width: 78,
    height: 54,
  },
  { name: "UWM", src: "uwm.png", width: 99, height: 42 },
  { name: "Lower", src: "lower.png", width: 114, height: 37 },
  { name: "Ethos", src: "ethos.png", width: 150, height: 28 },
  { name: "AVFlight", src: "avflight.png", width: 151, height: 28 },
  {
    name: "eMortgage Capital",
    src: "emortgage-capital.png",
    width: 136,
    height: 31,
  },
  {
    name: "Sierra Interactive",
    src: "sierra-interactive.png",
    width: 160,
    height: 19,
  },
  { name: "QuinStreet", src: "quinstreet.png", width: 143, height: 29 },
  {
    name: "ValleyDreamTeam",
    src: "valleydreamteam.png",
    width: 88,
    height: 48,
  },
  { name: "Follow Up Boss", src: "follow-up-boss.svg", width: 103, height: 41 },
  {
    name: "Detroit Pistons",
    src: "detroit-pistons.svg",
    width: 56,
    height: 56,
  },
  { name: "GameAbove", src: "gameabove.svg", width: 152, height: 26 },
  { name: "eXp Realty", src: "exp-realty.png", width: 90, height: 47 },
  { name: "HomeGenius", src: "homegenius.svg", width: 162, height: 30 },
  { name: "Salesforce", src: "salesforce.svg", width: 74, height: 52 },
  { name: "Golf Channel", src: "golf-channel.svg", width: 116, height: 36 },
  { name: "Avfuel", src: "avfuel.png", width: 40, height: 57 },
  { name: "Premier Jets", src: "premier-jets.png", width: 140, height: 44 },
].map((logo) => ({ ...logo, src: `${ASSETS}/customer-logos/${logo.src}` }));

export const INDUSTRY_ICONS: Record<string, string> = {
  sports: `${ASSETS}/icons/trophy.svg`,
  mortgage: `${ASSETS}/icons/landmark.svg`,
  aviation: `${ASSETS}/icons/plane.svg`,
};

export const INDUSTRIES_SECTION = {
  title: "Built for the industries where conversations matter",
  subtitle:
    "A decade of AI experience. Millions of conversations. Built to deliver real business outcomes.",
};

export type StoryCard = {
  /** Two-line title and caption on the card; the conversation in between is drawn live. */
  title: readonly [string, string];
  body: readonly [string, string];
  /** Card color, from deep purple to the 21X green. */
  color: string;
  /** Screen reader description of the animated scene. */
  description: string;
  painPoint: string;
};

export const STORY_SECTION = {
  title: "Better conversations. More opportunities.",
  subtitle: "One customer story. A better experience at every touchpoint.",
  footnote:
    "An example customer story · Voice, text and email, connected around your customer.",
};

export const STORY_CARDS: readonly StoryCard[] = [
  {
    title: ["Be there.", "Right away."],
    body: ["A quick answer keeps", "the conversation warm."],
    color: "#3B2470",
    description:
      "Be there. Right away. James calls in the morning and the 21X AI answers live: “Hi James. Happy to help.”",
    painPoint: "No more leads waiting hours for a first reply.",
  },
  {
    title: ["Every channel.", "One conversation."],
    body: ["Customers switch channels.", "Their story stays with them."],
    color: "#1E3A8A",
    description:
      "Every channel. One conversation. James moves from voice to text to email, and his story stays with him.",
    painPoint: "No more customers repeating themselves on every channel.",
  },
  {
    title: ["A warm handoff.", "The full story."],
    body: ["Your team has the context.", "Customers feel understood."],
    color: "#115E67",
    description:
      "A warm handoff. The full story. James is transferred live to Alex, a loan officer who joins with full context.",
    painPoint: "No more cold transfers without context.",
  },
  {
    title: ["The next step.", "Made easy."],
    body: ["From a conversation", "to a confirmed appointment."],
    color: "#007A43",
    description:
      "The next step. Made easy. James picks 9:30 AM and gets a calendar invite by email: you're booked.",
    painPoint: "No more back-and-forth to book a time.",
  },
];

export type KeyNumber = {
  value: string;
  label: string;
  /** Bar heights of the mini chart (the last bar is green). */
  bars: readonly number[];
};

export const RESULTS_SECTION = {
  title: "The results speak for themselves",
  /** Shown under the title on the homepage and the industry pages. */
  award: { by: "Twilio", title: "Top Conversational AI Platform 2026" },
  /**
   * The key numbers on the industry pages. Off until each industry has legit numbers of its own
   * (Khalid, 11/10 and 11/11); the sourced metrics row stands in, and the customer stories stay.
   */
  onIndustryPages: false,
  /**
   * The figure on each customer story ("22% transfer to application rate"). Off for now (Khalid,
   * 11/11: "Remove the Testimonial Stats for now. Once we get more, we'll add them").
   */
  storyStats: false,
  /**
   * The customer story cards (Sports, Mortgage, Aviation and the Universities story). Off across the site
   * for now (Khalid, 11/11 4:32 pm: "remove all these for now… throughout the entire site").
   */
  stories: false,
};

export const KEY_NUMBERS: readonly KeyNumber[] = [
  {
    value: "$1B+",
    label: "revenue generated for enterprises",
    bars: [16, 22, 30, 40],
  },
  { value: "500M+", label: "AI conversations", bars: [10, 18, 28, 40] },
  { value: "<1 sec", label: "speed to lead", bars: [40, 30, 22, 14] },
  {
    value: "10 years",
    label: "of AI voice calls, SMS, RCS and email conversations",
    bars: [30, 30, 30, 30],
  },
];

export type CustomerStory = {
  industry: string;
  value: string;
  result: string;
  quote: string;
  initials: string;
  avatarColor: string;
  name: string;
  role: string;
};

export const CUSTOMER_STORIES: readonly CustomerStory[] = [
  {
    industry: "Sports",
    value: "60%",
    result: "more ticket sales with RCS",
    quote:
      "The campaign also produced up to 70% higher engagement among casual and lapsing fans.",
    initials: "LA",
    avatarColor: "#eaf1fe",
    name: "LA Rams",
    role: "RCS ticket sales campaign",
  },
  {
    industry: "Mortgage",
    value: "22%",
    result: "transfer to application rate",
    quote:
      "“Our transfer-to-application rate with 21x Structurely speaks volumes about the quality of conversations our AI agents are having. They’re meaningful engagements with high-quality borrowers that translate into real applications and measurable business outcomes.”",
    initials: "R",
    avatarColor: "#f0ebfd",
    name: "Rachel",
    role: "Lower.com",
  },
  {
    industry: "Aviation",
    value: "5.3X",
    result: "ROI on charter bookings",
    quote:
      "“Every charter request gets an answer, day or night. Our team steps in when the trip is ready to book.”",
    initials: "DR",
    avatarColor: "#fff6d9",
    name: "Daniel Reyes",
    role: "Director of Charter Sales · Skyline Jet Services",
  },
];

/**
 * Stories shown only on their own industry page: there the story leads the row and takes the
 * place of the story named in `replaces`, so the row keeps three cards.
 */
export const INDUSTRY_ONLY_STORIES: readonly (CustomerStory & {
  replaces: string;
})[] = [
  {
    industry: "Universities",
    value: "100%",
    result:
      "of inbound enrollment inquiries answered via phone, SMS, email or chat",
    quote:
      "“It’s great having students and third parties help with enrollment, but most calls and inquiries are missed. Calls, texts, and emails are not responded to quickly or not responded to at all. This completely changes how students interact with our university.”",
    initials: "M",
    avatarColor: "#e3f6eb",
    name: "Mike",
    role: "Oakland University",
    replaces: "Mortgage",
  },
];

export const PRODUCT_SECTION = {
  subtitle:
    "The conversational AI API platform built for voice, SMS, RCS, web, and email.",
  /** Each tab shows its own live view of the demo below. */
  tabs: [
    "AI portal",
    "Performance & reporting",
    "CRM integration",
    "Conversation tracking",
  ],
  captions: [
    {
      title: "See every conversation",
      text: "Calls, texts and emails in one timeline.",
    },
    {
      title: "Track real outcomes",
      text: "Appointments, transfers and revenue by channel.",
    },
    {
      title: "Step in any time",
      text: "Your team can take over a conversation in one click.",
    },
  ],
};

export type DemoChannel = "SMS" | "RCS" | "Voice" | "Email";

export type DemoScenario = {
  industry: string;
  channel: DemoChannel;
  /** Shown on the floating lead card, as in the design. */
  lead: {
    name: string;
    initials: string;
    phone: string;
    source: string;
    assistant: string;
    tone: "purple" | "blue" | "green";
  };
  /** The example conversation, shown message by message on the lead card. */
  messages: readonly { from: "ai" | "lead"; text: string }[];
  /** What the conversation turns into, added to the dashboard when it ends. */
  outcome: {
    kind: "appointment" | "transfer" | "qualified";
    title: string;
    detail: string;
  };
};

export type DemoActivity = {
  name: string;
  status: string;
  tone: "blue" | "green" | "red" | "amber";
  text: string;
  ago: string;
};

/**
 * Live product demo for "Meet 21X", in the layout of the design: the dashboard in the middle,
 * the lead card with the conversation floating on the left and the pipeline chart on the right.
 */
export const PRODUCT_DEMO = {
  scenarios: [
    {
      industry: "Mortgage",
      channel: "SMS",
      lead: {
        name: "James Miller",
        initials: "JM",
        phone: "(555) 123-4567",
        source: "Follow Up Boss",
        assistant: "Mortgage Assistant",
        tone: "purple",
      },
      messages: [
        {
          from: "ai",
          text: "Hi James, it's Ava from Harbor Point Mortgage. You asked about refinancing. Is now a good time?",
        },
        { from: "lead", text: "Yes! Have rates dropped?" },
        {
          from: "ai",
          text: "They have. You could lower your monthly payment. Want to talk it through with a loan officer?",
        },
        {
          from: "lead",
          text: "Tuesday at 2pm works for the consultation. I'll have my W2s ready by then.",
        },
        {
          from: "ai",
          text: "You're booked for Tuesday at 2:00 PM with Mike Ross. I've sent the invite.",
        },
      ],
      outcome: {
        kind: "appointment",
        title: "Requested appointment.",
        detail: "Tuesday at 2pm consultation scheduled",
      },
    },
    {
      industry: "Sports",
      channel: "RCS",
      lead: {
        name: "Sofia Park",
        initials: "SP",
        phone: "(555) 284-1190",
        source: "Ticketing list",
        assistant: "Ticketing Assistant",
        tone: "blue",
      },
      messages: [
        {
          from: "ai",
          text: "Hi Sofia! Two seats together just opened in Section 112 for Sunday's home game. Want me to hold them?",
        },
        { from: "lead", text: "How much are they?" },
        { from: "ai", text: "$89 each, and parking is included this week." },
        { from: "lead", text: "Let's do it!" },
        {
          from: "ai",
          text: "Done! Your tickets are in your wallet. Enjoy the game, Sofia.",
        },
      ],
      outcome: {
        kind: "qualified",
        title: "Tickets purchased.",
        detail: "2 seats in Section 112 synced to the CRM",
      },
    },
    {
      industry: "Aviation",
      channel: "Voice",
      lead: {
        name: "Daniel Kim",
        initials: "DK",
        phone: "(555) 806-3321",
        source: "Website call",
        assistant: "Charter Assistant",
        tone: "green",
      },
      messages: [
        {
          from: "lead",
          text: "I need a jet from Teterboro to Miami on Friday morning, six passengers.",
        },
        {
          from: "ai",
          text: "I can help with that. A midsize jet is available at 9:00 AM. Any pets or extra luggage?",
        },
        { from: "lead", text: "Just two sets of golf clubs." },
        {
          from: "ai",
          text: "Noted. I'm connecting you with a charter specialist to confirm your quote now.",
        },
      ],
      outcome: {
        kind: "transfer",
        title: "Live transfer success.",
        detail: "Transfer answered by Mike Ross",
      },
    },
  ],
  stats: {
    enrolled: 12,
    answered: 34,
    calls: 47,
    transfers: 6,
    appointments: 3,
    qualified: 5,
  },
  activity: [
    {
      name: "Robert Johnson",
      status: "Live transfer success.",
      tone: "blue",
      text: "Transfer answered by Mike Ross",
      ago: "44m ago",
    },
    {
      name: "James Morgan",
      status: "Lead qualified",
      tone: "green",
      text: "by Follow Up Boss, assigned to Mike Ross",
      ago: "44m ago",
    },
    {
      name: "Howard Hamlin",
      status: "Live transfer failed.",
      tone: "red",
      text: "No agent available, transfer missed",
      ago: "44m ago",
    },
    {
      name: "Martin Lewandowsky",
      status: "Requested appointment.",
      tone: "amber",
      text: "Tuesday at 2pm consultation scheduled",
      ago: "44m ago",
    },
  ],
  /** Pipeline overview card: stage names and starting bar heights (px at design size), from the design. */
  pipeline: [
    { name: "New lead", height: 125, color: "#ddd3fd" },
    { name: "Contacted", height: 95, color: "#d1c0fb" },
    { name: "Application", height: 46, color: "#b08bf8" },
    { name: "Docs needed", height: 78, color: "#9b5ff5" },
    { name: "Pre-approval", height: 43, color: "#8e36f0" },
    { name: "Searching", height: 81, color: "#7a22dc" },
    { name: "Underwriting", height: 61, color: "#6520b8" },
  ],
} as const;

export type Offering = {
  tag: string;
  tagTone: "green" | "blue";
  name: string;
  tagline: string;
  description: string;
  points: readonly string[];
  link: { label: string; href: string };
};

export const BUILD_SECTION = {
  subtitle:
    "Deploy powerful conversational AI agents on our platform, or build your own AI products using our APIs.",
};

export const OFFERINGS: readonly Offering[] = [
  {
    tag: "No code required",
    tagTone: "green",
    name: "Platform",
    tagline: "Powerful AI agents. Ready for your business.",
    description:
      "Build, deploy, and manage conversational AI agents across voice, SMS, RCS, and email, all from one platform.",
    points: [
      "Launch AI agents without writing code",
      "Automate conversations, workflows, and customer engagement",
      "Connect your existing systems and turn conversations into outcomes",
    ],
    link: { label: "Explore 21X Platform", href: SITE_LINKS.platform },
  },
  {
    tag: "For developers · Plug and play",
    tagTone: "blue",
    name: "Developer Platform",
    tagline: "Your AI product. Powered by 21X.",
    description:
      "Build and scale your own conversational AI products using our APIs. We handle the carriers, compliance, voice technology, and AI models.",
    points: [
      "One API platform for voice, SMS, RCS, and email",
      "Carrier connectivity, messaging compliance, and voice optimization",
      "Access leading AI models without rebuilding your technology stack",
    ],
    link: { label: "Explore the APIs", href: SITE_LINKS.developers },
  },
];

/** hidden: the badge stays off the site for now (SOC 2 Type II, Khalid 11/17 5:24 pm); delete the line to bring it back. */
export const COMPLIANCE_SECTION = {
  title: "Enterprise-grade security and compliance",
  badges: [
    {
      name: "SOC 2 Type II",
      hidden: true,
      text: "Independently audited security controls",
      seal: "soc2-aicpa.png",
      sealAlt: "AICPA SOC 2 seal",
    },
    {
      name: "GDPR",
      text: "EU data protection and privacy",
      seal: "gdpr.png",
      sealAlt: "GDPR seal",
    },
    {
      name: "EU AI Act",
      text: "Responsible, transparent AI",
      seal: "eu-ai-act.png",
      sealAlt: "EU AI Act seal",
    },
    {
      name: "PCI DSS",
      text: "Secure payment card handling",
      seal: "pci-dss.png",
      sealAlt: "PCI DSS seal",
    },
  ]
    .filter((badge: { hidden?: boolean }) => !badge.hidden)
    .map((badge) => ({ ...badge, seal: `${ASSETS}/compliance/${badge.seal}` })),
};

export const CTA_SECTION = {
  subtitleStart: "Find out how ",
  subtitleEnd: " can turn more of your conversations into customers.",
  footnote: "#1 conversational AI platform in the US, AI Magazine",
};
