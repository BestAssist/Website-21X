"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ConversationExample } from "@/data/industries-21x";

/**
 * "Watch the RCS example": opens the recorded phone conversation in a portrait player over the page.
 * The player is rendered on <body>, not inside the card: the card lifts and scales on hover, and a transformed parent
 * would pin the fixed overlay to the card (it jumped with every mouse move and was cut off by the next section).
 */
export function ConversationExampleButton({ example }: { example: ConversationExample }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-primary hover:text-brand group flex w-fit cursor-pointer items-center gap-2 text-body-md font-semibold transition-colors duration-300"
      >
        <span className="bg-brand-soft text-brand flex size-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden>
            <path d="M0 1.2v9.6a.8.8 0 0 0 1.2.7l8-4.8a.8.8 0 0 0 0-1.4l-8-4.8A.8.8 0 0 0 0 1.2Z" />
          </svg>
        </span>
        {example.label}
      </button>
      {open
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={example.label}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d111c]/80 p-4 md:p-10"
              onClick={() => setOpen(false)}
            >
              <div className="relative" onClick={(event) => event.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  className="absolute -top-11 right-0 cursor-pointer rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                {/* The recording is a phone screen: it keeps its own shape, as tall as the window allows. It has no sound, so
                    it is muted, which lets it start on its own in every browser. */}
                <video
                  src={example.video}
                  poster={example.poster}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="max-h-[calc(100dvh-6rem)] w-auto max-w-[calc(100vw-2rem)] rounded-3xl bg-[#eef0f4]"
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
