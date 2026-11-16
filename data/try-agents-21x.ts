/**
 * Try the AI: the demo agent a visitor talks to.
 *
 * The Try the AI form (HubSpot) already has a "Choose Sample Simulation" field (`structurely_tag`). Each of its
 * options is one AI agent, and HubSpot sends the test call and text from the agent picked there. The industry
 * buttons on the Try page and the "Talk to the ... agent" buttons on the industry pages only pre-select that field.
 *
 * To change an industry's agent: copy the option value from the HubSpot form (e.g. "TA:67fea958b6b3944933c9d817")
 * into `tag`. An industry without a `tag`, or whose option is no longer in the form, gets the general demo agent.
 */

/** "General Structurely AI Demo ("other" industry)" in the HubSpot form. */
export const GENERAL_AGENT_TAG = "TA:67fea0af5ddfbf06b8891297";

export type TryAgent = {
  /** Used in the address: /try?agent=sports */
  id: string;
  /** The button on the Try page. */
  label: string;
  /** The industry page this agent belongs to (data/industries-21x.ts slug), for its "Talk to the ... agent" button. */
  industry?: string;
  /** The industry page button: "Talk to the Sports agent". */
  buttonLabel?: string;
  /** The HubSpot option value; empty = the general demo agent. */
  tag?: string;
};

export const TRY_AGENTS: readonly TryAgent[] = [
  // No Sports agent in the form yet: the general demo agent answers.
  { id: "sports", label: "Sports", industry: "sports", buttonLabel: "Talk to the Sports agent" },
  // "Jet Better" (private jet charter). Other aviation options: "Avfuel Concierge — Network Agent (Demo)" TA:6a621cd43471bde894428658.
  { id: "aviation", label: "Private Aviation", industry: "aviation", buttonLabel: "Talk to the Aviation agent", tag: "TA:6a5647545352eec1ba75c9ce" },
  // "Mortgage Home Refinance". Others: "Mortgage New Home Loan" TA:67fea958b6b3944933c9d817, "Real Estate Buyer or Seller" TA:67e45038ce79a88175c4afff.
  { id: "mortgage", label: "Mortgage & Real Estate", industry: "mortgage", buttonLabel: "Talk to the Mortgage agent", tag: "TA:67fea85f440051b0ebe5e44b" },
  // No Education agent in the form yet: the general demo agent answers.
  { id: "education", label: "Education", industry: "universities", buttonLabel: "Talk to the Education agent" },
  // "Life Insurance Demo Agent". Other: "Health Insurance Demo Agent" TA:6a14a1a8d04d0cffc7c9d603.
  { id: "insurance", label: "Insurance", industry: "insurance", buttonLabel: "Talk to the Insurance agent", tag: "TA:6a149ce44e8c81c58f5e8817" },
  { id: "other", label: "Something else" },
];

/** The row of industry buttons above the Try the AI form. */
export const SHOW_AGENT_PICKER = true;

/** "Talk to the ... agent" on the industry pages (hero button and the Voice conversation cards). false = "Hear a live AI call" to /try as before. */
export const SHOW_INDUSTRY_AGENT_BUTTONS = true;

/**
 * The form's agent list also shows internal entries ("test campaign agent", "new test post deploy", ...).
 * true = those are taken out of the list on the website (the HubSpot form itself is not changed).
 */
export const HIDE_TEST_AGENTS = false;
export const TEST_AGENT_PATTERN = /\btest\b/i;

export const getTryAgent = (id: string | null | undefined) => TRY_AGENTS.find((agent) => agent.id === id);

export const getIndustryAgent = (industry: string) => TRY_AGENTS.find((agent) => agent.industry === industry);

/** The Try the AI address with the industry's agent already picked. */
export const tryAgentHref = (agent: TryAgent | undefined) => (agent ? `/try?agent=${agent.id}` : "/try");
