import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Line icons for How it Works (24px grid, 1.6 stroke), in one style so the page reads as one set.
 * Each section picks its icon from the item's label, so content edited in Sanity keeps a fitting icon.
 */
const PATHS: Record<string, ReactNode> = {
  outbound: (
    <>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      <path d="M15 3h6v6M21 3l-7 7" />
    </>
  ),
  fresh: (
    <>
      <circle cx="10" cy="8" r="4" />
      <path d="M3 20a7 7 0 0 1 14 0M19 8v6M16 11h6" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.75" />
      <path d="M4.5 5.5v6.5c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75V5.5" />
      <path d="M4.5 12v6.5c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75V12" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  inbox: (
    <>
      <path d="M3 13l3-8h12l3 8v6H3z" />
      <path d="M3 13h5l1 3h6l1-3h5" />
    </>
  ),
  sms: (
    <>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
    </>
  ),
  rcs: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="3" />
      <path d="M8 21l4-4 4 4M7 9h10M7 12.5h6" />
    </>
  ),
  voice: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  web: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  urgency: (
    <>
      <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
    </>
  ),
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5M12 7v5l3 2" />
    </>
  ),
  consent: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  objection: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.6 5.6l12.8 12.8" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" />
    </>
  ),
  callback: (
    <>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      <path d="M21 3v5h-5M21 8a6 6 0 0 0-7-4" />
    </>
  ),
  transfer: (
    <>
      <path d="M4 8h13l-3-3M20 16H7l3 3" />
    </>
  ),
  sync: (
    <>
      <path d="M20 11a8 8 0 0 0-14.3-4.9L3 9" />
      <path d="M3 4v5h5M4 13a8 8 0 0 0 14.3 4.9L21 15" />
      <path d="M21 20v-5h-5" />
    </>
  ),
  phoneOff: (
    <>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      <path d="M3 3l18 18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1z" />
      <path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11" />
    </>
  ),
  record: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  code: (
    <>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </>
  ),
  webhook: (
    <>
      <circle cx="6" cy="17" r="2.5" />
      <circle cx="18" cy="17" r="2.5" />
      <circle cx="12" cy="6" r="2.5" />
      <path d="M10.7 8.2L7.3 14.8M8.5 17h7M13.3 8.2l3.4 6.6" />
    </>
  ),
  tool: (
    <>
      <path d="M14.5 6.5a4 4 0 0 0 5 5L21 13l-8 8-2-2 8-8-1.5-1.5a4 4 0 0 1-5-5L14 3" />
      <path d="M3 21l7-7" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="3" width="7" height="6" rx="1.5" />
      <rect x="14" y="15" width="7" height="6" rx="1.5" />
      <path d="M6.5 9v4a2 2 0 0 0 2 2H14" />
    </>
  ),
  wave: (
    <>
      <path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4M21 12h0" />
    </>
  ),
  tower: (
    <>
      <path d="M12 10v11M8 21h8M9 14l3-4 3 4" />
      <path d="M7.5 6.5a6 6 0 0 0 0 7M16.5 6.5a6 6 0 0 1 0 7M5 4a10 10 0 0 0 0 12M19 4a10 10 0 0 1 0 12" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
};

/** Picks an icon by matching words in a label; the fallback keeps a neutral mark. */
export function iconFor(
  label: string,
  rules: readonly [RegExp, string][],
  fallback = "target",
): string {
  for (const [pattern, name] of rules) if (pattern.test(label)) return name;
  return fallback;
}

export function HiwIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-5 shrink-0", className)}
    >
      {PATHS[name] ?? PATHS.target}
    </svg>
  );
}

export const SOURCE_ICONS: readonly [RegExp, string][] = [
  [/outbound|cold/i, "outbound"],
  [/fresh|new/i, "fresh"],
  [/aggregat|marketplace|third/i, "layers"],
  [/mail|letter/i, "mail"],
  [/inbound|inquir|form|web/i, "inbox"],
];

export const CHANNEL_ICONS: readonly [RegExp, string][] = [
  [/email/i, "mail"],
  [/sms|text/i, "sms"],
  [/rcs/i, "rcs"],
  [/voice|call/i, "voice"],
  [/web|chat/i, "web"],
];

export const SIGNAL_ICONS: readonly [RegExp, string][] = [
  [/urgen/i, "urgency"],
  [/history/i, "history"],
  [/consent/i, "consent"],
  [/objection/i, "objection"],
  [/next|action/i, "target"],
];

export const OUTCOME_ICONS: readonly [RegExp, string][] = [
  [/appointment|book/i, "calendar"],
  [/callback/i, "callback"],
  [/route|transfer/i, "transfer"],
  [/crm|workflow|sync|disposition/i, "sync"],
];

export const GUARDRAIL_ICONS: readonly [RegExp, string][] = [
  [/dnc|do not call|suppress/i, "phoneOff"],
  [/consent/i, "consent"],
  [/time ?zone/i, "clock"],
  [/disclosure/i, "megaphone"],
  [/record/i, "record"],
  [/polic|outreach|rule/i, "sliders"],
];

export const API_ICONS: readonly [RegExp, string][] = [
  [/rest|api/i, "code"],
  [/webhook/i, "webhook"],
  [/tool/i, "tool"],
  [/workflow/i, "workflow"],
  [/voice|orchestr/i, "wave"],
  [/telco|carrier|number/i, "tower"],
];
