/**
 * The Product page (21xai.com/product, formerly How it Works): the V12 design, which is V11 with
 * Khalid's and Corey's comments of 11/09 applied. Kept in code like the homepage until the page
 * moves to Sanity.
 */

export const PRODUCT_HERO = {
  // Khalid, 11/11.
  eyebrow: "Meet 21X",
  title: { start: "Put any lead to work with ", mark: "21X" },
  subtitle:
    "A conversational AI platform that engages, routes and dispositions every lead intelligently, across voice, SMS, RCS, email and chat.",
  stats: [
    { value: "500M+", label: "AI conversations" },
    { value: "24/7", label: "on every channel" },
  ],
  sourcesLabel: "Lead sources",
  outcomesLabel: "Outcomes",
  sources: [
    "Existing database",
    "Fresh leads",
    "Aggregator leads",
    "Direct mail",
    "Inbound inquiries",
  ],
  core: { mark: "21X", label: "AI agent" },
  outcomes: [
    "Appointment booked",
    "Call transferred",
    "Task completed",
    "CRM updated",
  ],
} as const;

/**
 * The CRMs 21X works with, as logos, from Khalid's "Compatible CRMs" (11/09), shown under the hero
 * flow. Heights are the logo's display height in px, so each mark reads at a similar size.
 */
export const PRODUCT_CRMS = {
  title: "Works with the CRM you already use",
  logos: [
    {
      name: "Salesforce",
      src: "/assets/21x/crm/salesforce.png",
      width: 92,
      height: 64,
      display: 34,
    },
    {
      name: "HubSpot",
      src: "/assets/21x/crm/hubspot.png",
      width: 110,
      height: 32,
      display: 22,
    },
    {
      name: "Follow Up Boss",
      src: "/assets/21x/crm/follow-up-boss.png",
      width: 115,
      height: 40,
      display: 24,
    },
    {
      name: "BoomTown",
      src: "/assets/21x/crm/boomtown.png",
      width: 104,
      height: 25,
      display: 18,
    },
    {
      name: "Bonzo",
      src: "/assets/21x/crm/bonzo.png",
      width: 111,
      height: 36,
      display: 22,
    },
    {
      name: "LP",
      src: "/assets/21x/crm/lp.png",
      width: 64,
      height: 64,
      display: 30,
    },
    {
      name: "AccuLynx",
      src: "/assets/21x/crm/acculynx.svg",
      width: 104,
      height: 20,
      display: 14,
    },
    {
      name: "MarketSharp",
      src: "/assets/21x/crm/marketsharp.png",
      width: 109,
      height: 26,
      display: 18,
    },
  ],
  more: "and any other CRM through webhooks and APIs",
} as const;

export const PRODUCT_STEPS = {
  eyebrow: "How it works",
  title: "From first touch to booked appointment",
  subtitle: "Four steps run on every lead, on every channel, around the clock.",
  steps: [
    {
      number: "01",
      title: "Capture",
      text: "Every lead source picked up in under a second, day or night.",
      icon: "fresh",
    },
    {
      number: "02",
      title: "Converse",
      text: "Natural conversations by voice, SMS, RCS, email and chat.",
      icon: "sms",
    },
    {
      number: "03",
      title: "Decide",
      text: "Real-time intelligence reads every reply and picks the next best action.",
      icon: "target",
    },
    {
      number: "04",
      title: "Engage and sync",
      text: "21X books, routes and follows up, and every outcome lands in your CRM.",
      icon: "sync",
    },
  ],
} as const;

export const PRODUCT_CAPTURE = {
  step: "01",
  label: "Capture",
  title: "Works every type of opportunity",
  text: "Every customer conversation starts somewhere. 21X picks it up instantly, whether it is a fresh web lead, a bought list or a reply to your mailer.",
  points: [
    "Responds in under a second, 24/7",
    "Works new, aged and cold leads in the same flow",
    "Every lead tagged by source, so you see what converts",
  ],
  inbox: {
    title: "New leads · live",
    note: "<1 sec avg. response",
    rows: [
      {
        source: "Fresh lead",
        detail: "Web form · Sarah M.",
        status: "Texted in 0.6 s",
        icon: "fresh",
      },
      {
        source: "Aggregator lead",
        detail: "Lead marketplace · James R.",
        status: "Called in 0.8 s",
        icon: "layers",
      },
      {
        source: "Inbound inquiry",
        detail: "Missed call · Priya K.",
        status: "Called back in 0.9 s",
        icon: "inbox",
      },
      {
        source: "Direct mail",
        detail: "QR code reply · Tom B.",
        status: "Texted in 0.7 s",
        icon: "mail",
      },
      {
        source: "Existing database",
        detail: "List upload · 1,240 leads",
        status: "Sequence started",
        icon: "database",
      },
    ],
  },
} as const;

export const PRODUCT_CONVERSE = {
  step: "02",
  label: "Converse",
  title: "Conversations across every channel",
  subtitle:
    "All channels tied together, and every conversation logged in your CRM.",
  channels: [
    {
      name: "Voice AI",
      text: "Natural, human-sounding calls, inbound and outbound.",
      icon: "voice",
    },
    {
      name: "SMS AI",
      text: "Two-way texts that get replies, at any hour.",
      icon: "sms",
    },
    {
      name: "RCS",
      text: "Rich messages with buttons, images and a verified brand.",
      icon: "rcs",
    },
    {
      name: "Email AI",
      text: "Personal follow-ups that keep every thread moving.",
      icon: "mail",
    },
    {
      name: "Website chat",
      text: "Answers visitors on your site and books the next step.",
      icon: "web",
    },
  ],
  engineLabel: "Under the hood",
  engine: [
    "Speech to text (STT)",
    "Text to speech (TTS)",
    "Large language models (LLM)",
    "Multi-provider voice and LLMs",
  ],
} as const;

export const PRODUCT_DECIDE = {
  step: "03",
  label: "Decide",
  title: "Real-time conversation intelligence",
  subtitle:
    "21X evaluates every interaction against customer context, business rules and compliance guardrails to determine the right next action.",
  signalsLabel: "Signals 21X reads",
  signals: [
    {
      name: "Urgency",
      detail: "Wants to lock a rate this week",
      icon: "urgency",
    },
    {
      name: "Customer history",
      detail: "2 past loans · last contact 3 weeks ago",
      icon: "history",
    },
    {
      name: "Consent status",
      detail: "Opted in to SMS and calls",
      icon: "consent",
    },
    {
      name: "Objections",
      detail: "Worried about closing costs",
      icon: "objection",
    },
  ],
  live: {
    head: "21X AI agent · live",
    message: "Can someone call me after 5? I want to lock a rate this week.",
    nextLabel: "Next best action",
    next: "Schedule a callback · Today 5:15 pm",
    rows: [
      { label: "Routed to", value: "Loan officer team" },
      { label: "CRM", value: "Updated · disposition: callback set" },
    ],
  },
  actionsLabel: "Based on your routing logic, 21X can",
  actions: [
    "Book appointments",
    "Schedule callbacks",
    "Route or transfer calls",
    "Trigger CRM workflows",
    "Collect and upload documents",
    "Escalate to a human",
    "Suppress outreach when needed",
    "Extract conversation insights",
    "Update dispositions automatically",
    "Intelligent call cadences",
  ],
} as const;

export const PRODUCT_ENGAGE = {
  step: "04",
  label: "Engage and sync",
  title: "Works inside your existing systems",
  subtitle:
    "Every conversation, action, outcome and disposition syncs to your CRM automatically.",
  timeline: [
    {
      title: "Message",
      time: "9:02 am",
      text: "21X texts the new lead within a second of the form.",
    },
    {
      title: "Call attempt",
      time: "9:03 am",
      text: "Calls as soon as the lead opens the text.",
    },
    {
      title: "Response",
      time: "9:04 am",
      text: "The lead picks up and asks about rates.",
    },
    {
      title: "Qualification update",
      time: "9:07 am",
      text: "Budget, timeline and consent captured on the call.",
    },
    {
      title: "Appointment booked",
      time: "9:08 am",
      text: "Call with a loan officer, Thursday 4 pm.",
    },
  ],
  record: {
    title: "CRM record",
    synced: "Synced · just now",
    rows: [
      ["Lead", "Sarah Miller"],
      ["Source", "Fresh lead · Web form"],
      ["Status", "Appointment booked"],
      ["Disposition", "Qualified · Refinance"],
      ["Next step", "Thu 4:00 pm · Loan officer call"],
      ["Conversation", "4 texts and 1 call · transcript and summary attached"],
      ["Owner", "Mike, loan officer"],
    ],
  },
  note: "Works with the CRM you already use, through native integrations, webhooks and APIs.",
} as const;

export const PRODUCT_GUARDRAILS = {
  eyebrow: "Built in",
  title: "Built-in communication guardrails",
  subtitle:
    "Support for consent, DNC suppression, timezone restrictions, call disclosures, recording rules and configurable outreach policies.",
  items: [
    {
      title: "Consent",
      text: "Every message checks opt-in first, and opt-outs are honored instantly.",
      icon: "consent",
    },
    {
      title: "DNC suppression",
      text: "Numbers on do-not-call lists are suppressed before any outreach.",
      icon: "phoneOff",
    },
    {
      title: "Timezone restrictions",
      text: "Calls and texts go out only in the hours allowed where the customer lives.",
      icon: "clock",
    },
    {
      title: "Call disclosures",
      text: "The right disclosure is given at the start of every call.",
      icon: "megaphone",
    },
    {
      title: "Recording rules",
      text: "Call recording follows the consent rules of each state.",
      icon: "record",
    },
    {
      title: "Outreach policies",
      text: "Set your own limits on cadence, channels and frequency.",
      icon: "sliders",
    },
  ],
  note: "Designed to support TCPA, DNC and configurable communication policies.",
} as const;

export const PRODUCT_CTA = {
  title: {
    start: "Put AI to work. Grow your revenue with ",
    mark: "21X",
    end: ".",
  },
  subtitle: "See how 21X turns every lead source into booked conversations.",
} as const;
