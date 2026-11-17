"use client";

import { LiveDemoPhoneRow } from "@/components/home/live-demo-phone-row";
import { LIVE_CALL_FIELD } from "@/data/home-21x";
import { cn } from "@/lib/utils";

/**
 * The live call field (data/home-21x.ts, LIVE_CALL_FIELD): a green pill, the number on the left and "Experience a real
 * call with 21X AI" on the right; the 21X AI calls the number. It goes through the hidden HubSpot call form that the
 * "Try our AI now" box keeps on every page (components/ai-chat-widget.tsx). On phones it stays 300px wide at most
 * (Khalid, 11/17 5:24 pm: too wide on mobile).
 */
export function LiveCallField({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-[300px] sm:w-fit sm:max-w-none", className)}>
      <LiveDemoPhoneRow layout="pill" submitLabel={LIVE_CALL_FIELD.buttonLabel} trackInView={false} />
    </div>
  );
}
