import type { ConversationItem } from "@/data/industries-21x";
import { ChannelIcon } from "./chat";

/** The 9:16 frame under each example card; phones and laptops fill the card, tablets keep it beside the text. */
const FRAME =
  "relative mx-auto aspect-[9/16] w-full max-w-[280px] shrink-0 overflow-hidden rounded-[22px] border border-[#e4e7ec] bg-[#eef0f4] md:w-[220px] lg:w-full lg:max-w-none";

/**
 * The example's 9:16 video (Khalid, 11/17 5:24 pm: the media has to be visible). It plays on its own, muted and looping,
 * with controls to unmute it. Until the video arrives,
 * the frame shows the exchange it will cover, on the channel's own screen.
 */
export function ConversationMedia({ item }: { item: ConversationItem }) {
  if (item.video) {
    return (
      <div className={FRAME}>
        <video
          src={item.video.src}
          poster={item.video.poster}
          aria-label={`${item.channel} example: ${item.title}`}
          autoPlay
          muted
          loop
          playsInline
          controls
          className="absolute inset-0 size-full object-contain"
        />
      </div>
    );
  }
  const voice = item.channel === "Voice";
  return (
    <div className={FRAME} aria-label={`${item.channel} example: ${item.title}`} role="img">
      <div className="absolute inset-0 flex flex-col p-4">
        <p className="text-tertiary flex items-center justify-between text-body-xs font-medium">
          <span className="flex items-center gap-1.5">
            <span className="bg-brand-solid size-1.5 rounded-full" />
            21X AI
          </span>
          <span className="text-secondary flex items-center gap-1 rounded-full bg-white px-2 py-px text-[11px] leading-4 font-medium">
            <ChannelIcon channel={item.channel} className="size-3" />
            {voice ? "Live call" : item.channel}
          </span>
        </p>
        <div className="flex flex-1 flex-col justify-center gap-3">
          {voice ? (
            <div className="flex items-center justify-center gap-[3px] pb-2" aria-hidden>
              {[10, 18, 26, 14, 30, 20, 12, 24, 16, 28, 12, 20, 8].map((h, i) => (
                <span key={i} className="bg-brand-solid/70 w-[3px] rounded-full" style={{ height: h }} />
              ))}
            </div>
          ) : null}
          <p className="text-primary w-fit max-w-[88%] rounded-2xl rounded-tl-md bg-white px-3 py-2 text-body-sm">{item.preview.ask}</p>
          <div className="flex flex-col items-end gap-1">
            <span className="text-brand text-[11px] leading-4 font-semibold">21X AI agent</span>
            <p className="text-primary w-fit max-w-[88%] rounded-2xl rounded-br-md border border-[#c6efd8] bg-[#ecf9f2] px-3 py-2 text-body-sm font-semibold">
              {item.preview.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
