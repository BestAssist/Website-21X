"use client";

import { LiveDemoPhoneRow } from "@/components/home/live-demo-phone-row";
import { LIVE_CALL_FIELD } from "@/data/home-21x";
import { cn } from "@/lib/utils";

/**
 * "Get a live demo call": the visitor enters a phone number and the 21X AI calls them (data/home-21x.ts, LIVE_CALL_FIELD).
 * glass: on the hero video; card: on a page section. The number goes through the hidden HubSpot call form that the
 * "Try our AI now" box keeps on every page (components/ai-chat-widget.tsx).
 */
export function LiveCallField({ variant = "card", className }: { variant?: "card" | "glass"; className?: string }) {
  return (
    <div
      className={cn(
        "flex w-full max-w-[380px] flex-col gap-1 rounded-2xl border px-4 pt-3.5 pb-3 text-left",
        variant === "glass"
          ? "border-white/80 bg-white/75 backdrop-blur-[8px]"
          : "bg-primary border-primary shadow-[0_24px_48px_-24px_rgba(29,36,56,0.25)]",
        className,
      )}
    >
      <p className="text-primary flex items-center gap-2 text-body-xs font-semibold tracking-[0.06em] uppercase">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M20 2v4M22 4h-4M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM6 20a2 2 0 1 1-4 0 2 2 0 0 1 4 0"
            stroke="#009B49"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {LIVE_CALL_FIELD.title}
      </p>
      <div className="-mx-1.5 -my-2">
        <LiveDemoPhoneRow trackInView={false} tone="brand" />
      </div>
      <p className="text-tertiary text-body-xs italic">{LIVE_CALL_FIELD.helper}</p>
    </div>
  );
}
