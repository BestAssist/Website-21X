"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { getVoiceCall, LIVE_HOSTS, type VoiceCall } from "@/data/voice-calls-21x";

/** Starting one call pauses any other on the page. */
const PLAY_EVENT = "21x-voice-call-play";

const clock = (seconds: number) =>
  Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}` : "0:00";

/**
 * "Listen to the call": a small audio player on a Voice conversation card (data/voice-calls-21x.ts).
 * A sample recording is left out on the live site and carries a "Sample audio" tag everywhere else.
 */
export function VoiceCallPlayer({ call, title }: { call: VoiceCall; title: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  // Real recordings show at once; a sample waits until the page knows it is not on the live site.
  const [shown, setShown] = useState(!call.sample);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (call.sample) setShown(!LIVE_HOSTS.includes(window.location.hostname));
  }, [call.sample]);

  useEffect(() => {
    const pauseOthers = (event: Event) => {
      if ((event as CustomEvent<HTMLAudioElement>).detail !== audio.current) audio.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, pauseOthers);
    return () => window.removeEventListener(PLAY_EVENT, pauseOthers);
  }, []);

  // The length may have loaded before the page came to life (and before onLoadedMetadata was listened to).
  useEffect(() => {
    const element = audio.current;
    if (shown && element && element.readyState >= 1) setDuration(element.duration);
  }, [shown]);

  if (!shown) return null;

  const toggle = () => {
    const element = audio.current;
    if (!element) return;
    if (element.paused) {
      window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: element }));
      // A browser that refuses to play (no sound allowed yet) leaves the button as it was.
      element.play().catch(() => setPlaying(false));
    } else {
      element.pause();
    }
  };

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    if (audio.current) audio.current.currentTime = value;
    setCurrent(value);
  };

  return (
    <div className="bg-secondary border-secondary flex items-center gap-3 rounded-2xl border px-3 py-2.5">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause the call: ${title}` : `Play the call: ${title}`}
        className="bg-brand-solid hover:bg-brand-solid-hover flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors duration-200"
      >
        {playing ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
            <rect x="1.5" y="1" width="3" height="10" rx="1" />
            <rect x="7.5" y="1" width="3" height="10" rx="1" />
          </svg>
        ) : (
          <svg width="11" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden className="ml-0.5">
            <path d="M0 1.2v9.6a.8.8 0 0 0 1.2.7l8-4.8a.8.8 0 0 0 0-1.4l-8-4.8A.8.8 0 0 0 0 1.2Z" />
          </svg>
        )}
      </button>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-body-xs text-primary flex flex-wrap items-center gap-x-2 gap-y-0.5 font-semibold">
          <span className="whitespace-nowrap">Listen to the call</span>
          {call.sample ? (
            <span className="text-tertiary rounded-full border border-current/30 px-1.5 text-[10px] leading-[16px] font-medium whitespace-nowrap">
              Sample audio
            </span>
          ) : null}
        </p>
        <div className="flex items-center gap-2.5">
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={current}
            onChange={seek}
            aria-label={`Position in the call: ${title}`}
            className="h-1 min-w-0 flex-1 cursor-pointer accent-[#009b49]"
          />
          <span className="text-tertiary shrink-0 text-[11px] leading-[16px] whitespace-nowrap tabular-nums">
            {clock(current)} / {clock(duration)}
          </span>
        </div>
      </div>
      <audio
        ref={audio}
        src={call.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      />
    </div>
  );
}

/** The player for one conversation card, when that card has a recording. */
export function CardVoiceCall({ industry, title }: { industry: string; title: string }) {
  const call = getVoiceCall(industry, title);
  return call ? <VoiceCallPlayer call={call} title={title} /> : null;
}
