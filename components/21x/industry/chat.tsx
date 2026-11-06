import Image from "next/image";
import type { Channel, Exchange } from "@/data/industries-21x";
import { cn } from "@/lib/utils";

/** Small line icon for each channel: a speech bubble for SMS and RCS, a phone for voice, an envelope for email. */
export function ChannelIcon({ channel, className }: { channel: Channel; className?: string }) {
  const path =
    channel === "Voice"
      ? "M4.5 2.5h2l1 2.5-1.25.75a6 6 0 0 0 3 3L10 7.5l2.5 1v2a1 1 0 0 1-1 1A8.5 8.5 0 0 1 3.5 3.5a1 1 0 0 1 1-1Z"
      : channel === "Email"
        ? "M2.5 4h10v7h-10zM2.5 4.5l5 3.5 5-3.5"
        : "M3 3.5h9a.5.5 0 0 1 .5.5v5.5a.5.5 0 0 1-.5.5H6.5L4 12V10H3a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5Z";
  return (
    <svg viewBox="0 0 15 15" fill="none" aria-hidden className={cn("size-3.5 shrink-0", className)}>
      <path d={path} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The conversation inside every story card: who and how, the question, and 21X's next step in green. */
export function StoryChat({ person, exchange, className }: { person: string; exchange: Exchange; className?: string }) {
  return (
    <div className={cn("flex flex-col items-start gap-2", className)}>
      <p className="text-tertiary flex items-center gap-1.5 text-body-xs font-medium">
        <ChannelIcon channel={exchange.channel} />
        {person} · {exchange.channel}
      </p>
      <p className="text-primary w-full rounded-xl bg-[#f2f4f7] px-3 py-2 text-body-sm">{exchange.ask}</p>
      <p className="text-primary flex items-start gap-1.5 rounded-[14px] bg-[#f2fbf6] px-3 py-2 text-body-sm font-semibold">
        <Image src="/assets/21x/icons/check-sm.svg" alt="" width={14} height={14} className="mt-[3px] shrink-0" />
        {exchange.answer}
      </p>
    </div>
  );
}

/**
 * The live card over the use-case photos: two see-through white layers (a soft rim around a slightly smaller panel),
 * a little more solid than the cards on the hero video so it reads over busy photos.
 */
export function PhotoChatCard({ industry, exchange, className }: { industry: string; exchange: Exchange; className?: string }) {
  return (
    <div
      className={cn(
        "hero-chat w-[min(300px,calc(100vw-80px))] rounded-[17px] bg-white/42 p-[5px] shadow-[0_6px_20px_-8px_rgba(29,36,56,0.12)] backdrop-blur-xl",
        className,
      )}
    >
      <div className="rounded-xl bg-white/62 p-[11px]">
        <p className="text-tertiary flex items-center justify-between text-body-xs">
          <span className="flex items-center gap-1.5">
            <span className="bg-brand-solid size-1.5 rounded-full" />
            {industry}
          </span>
          <span className="text-secondary rounded-full bg-white/80 px-2 py-px text-[11px] leading-4 font-medium">{exchange.channel}</span>
        </p>
        <p className="text-primary mt-2.5 w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-white/90 px-3 py-2 text-body-xs lg:text-body-sm">{exchange.ask}</p>
        <div className="mt-2 flex flex-col items-end gap-1">
          <span className="hero-chat-step text-brand text-[11px] leading-4 font-semibold">21X AI agent</span>
          <p className="hero-chat-step text-primary flex w-fit max-w-[92%] items-center gap-1.5 rounded-2xl rounded-br-md border border-[#c6efd8] bg-[#ecf9f2]/90 px-3 py-2 text-body-xs font-semibold lg:text-body-sm">
            <Image src="/assets/21x/icons/check-sm.svg" alt="" width={14} height={14} className="shrink-0" />
            {exchange.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
