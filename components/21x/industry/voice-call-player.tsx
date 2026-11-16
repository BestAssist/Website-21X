"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { getVoiceDemo, LIVE_HOSTS, type VoiceCall } from "@/data/voice-calls-21x";
import { ChannelIcon } from "./chat";

/** Starting one call pauses any other on the page. */
const PLAY_EVENT = "21x-voice-call-play";

const clock = (seconds: number) =>
  Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}` : "0:00";

/** Real recordings show at once; a sample waits until the page knows it is not on the live site. */
function useShown(sample?: boolean) {
  const [shown, setShown] = useState(!sample);
  useEffect(() => {
    if (sample) setShown(!LIVE_HOSTS.includes(window.location.hostname));
  }, [sample]);
  return shown;
}

/** "Listen to the call": play/pause, position and time for one recorded call, with a "Sample audio" tag on a sample. */
export function VoiceCallPlayer({ call, title }: { call: VoiceCall; title: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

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
    if (element && element.readyState >= 1) setDuration(element.duration);
  }, []);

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

/**
 * The industry's featured voice demo (data/voice-calls-21x.ts): what happens in the call, and the player.
 * A sample is left out on the live site.
 */
export function FeaturedVoiceDemo({ industry }: { industry: string }) {
  const demo = getVoiceDemo(industry);
  const shown = useShown(demo?.sample);
  if (!demo || !shown) return null;
  return (
    <div className="bg-primary border-primary flex flex-col gap-5 rounded-3xl border p-6 md:p-7 lg:flex-row lg:items-center lg:gap-10">
      <div className="flex flex-1 flex-col gap-3">
        <p className="bg-brand-soft text-brand flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-body-xs font-semibold">
          <ChannelIcon channel="Voice" />
          Featured voice demo
        </p>
        <h3 className="text-h6 text-primary font-semibold">{demo.title}</h3>
        <p className="text-body-md text-secondary max-w-[560px]">{demo.text}</p>
      </div>
      <div className="w-full lg:max-w-[440px] lg:flex-1">
        <VoiceCallPlayer call={demo} title={demo.title} />
      </div>
    </div>
  );
}
