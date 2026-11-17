"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { useAiChatWidgetStore } from "@/stores/ai-chat-widget-store";
import { LiveCallField } from "./live-call-field";
import { BUTTON_HOVER, ButtonLink, CONTAINER, GUTTER, Mark21X } from "./ui";

export type HeroVideo = {
  /** H.264 loops at full size (2520 x 1080 and 1080 x 1920), playable everywhere. */
  desktop: string;
  mobile: string;
  /** The same loops in HEVC: about 40% smaller at the same sharpness, played where supported (Safari, iPhone, Mac, most Windows PCs). */
  desktopHevc?: string;
  mobileHevc?: string;
  posterDesktop: string;
  posterMobile: string;
  /** The full 21X video with sound (16:9), played by "Watch the video"; without it the loop is played. */
  film?: { src: string; poster: string };
};
export type HeroScene = { industry: string; channel: string; ask: string; answer: string };

export type VideoHeroContent = {
  /** Industry pages show "21X" and their name above the headline, such as "21X SPORTS". */
  eyebrow?: { label: string };
  /** Each line enters on its own. */
  lines: readonly ReactNode[];
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  /** The "Get a live demo call" phone field instead of the second button (homepage; Khalid, 11/17). */
  phoneField?: boolean;
  video: HeroVideo;
  /** One live card per 4 s scene, then the closing line over the last scene. */
  scenes: readonly HeroScene[];
  closing: readonly [string, string];
  /** Length of the closing scene: 2 s on the homepage loop, 4 s on the industry loops. */
  closingSeconds: number;
  /** A 21X opening before the first scene (homepage: 4 s); the closing line stays up across it and the loop point. */
  introSeconds?: number;
};

const MOBILE_QUERY = "(max-width: 767px)";
/** HEVC Main profile, level 5 (covers the 2520 x 1080 and 1080 x 1920 loops). */
const HEVC_TYPE = 'video/mp4; codecs="hvc1.1.6.L150.90"';
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Plays the muted hero loop (9:16 on mobile, 21:9 above) and pauses it when it leaves the screen.
 * The video keeps its own ratio and covers the stage (see the stage below).
 * With reduced motion turned on, only the still poster is shown.
 */
function useHeroVideo(video: HeroVideo) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<{ src: string; hevc?: string; poster: string } | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () =>
      setSource(
        reduced.matches
          ? null
          : mobile.matches
            ? { src: video.mobile, hevc: video.mobileHevc, poster: video.posterMobile }
            : { src: video.desktop, hevc: video.desktopHevc, poster: video.posterDesktop },
      );
    update();
    mobile.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      mobile.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, [video]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !source) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry.isIntersecting) void element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [source]);

  return { videoRef, source };
}

/**
 * Each loop is a row of 4 s scenes and a closing scene (homepage: a 4 s 21X opening, six industries, then 2 s;
 * an industry: four moments, then 4 s). Within a scene the customer asks, 21X types, the next step appears,
 * and the card leaves before the crossfade.
 */
const SCENE_S = 4;

type ChatStage = "wait" | "ask" | "typing" | "done" | "leave";

function stageAt(time: number, closingIndex: number, closingSeconds: number, introSeconds: number): string {
  // The opening carries on from the closing line at the end of the loop, so the line stays up across the loop point.
  if (time < introSeconds) return `${closingIndex}:${time < introSeconds - 0.5 ? "done" : "leave"}`;
  const t = time - introSeconds;
  const scene = Math.min(Math.floor(t / SCENE_S), closingIndex);
  const local = t - scene * SCENE_S;
  const stage: ChatStage =
    scene === closingIndex
      ? local < 0.2 ? "wait" : introSeconds > 0 || local < closingSeconds - 0.5 ? "done" : "leave"
      : local < 0.25 ? "wait" : local < 1.2 ? "ask" : local < 1.9 ? "typing" : local < 3.45 ? "done" : "leave";
  return `${scene}:${stage}`;
}

/** Follows the video's clock so each conversation card matches the scene on screen. */
function useHeroScene(
  videoRef: RefObject<HTMLVideoElement | null>,
  playing: boolean,
  closingIndex: number,
  closingSeconds: number,
  introSeconds: number,
) {
  const [key, setKey] = useState("0:wait");

  useEffect(() => {
    // With reduced motion only the still is shown, so the conversation on that still is shown complete.
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      setKey(introSeconds > 0 ? `${closingIndex}:done` : "0:done");
      return;
    }
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const video = videoRef.current;
      if (video) setKey(stageAt(video.currentTime, closingIndex, closingSeconds, introSeconds));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [videoRef, playing, closingIndex, closingSeconds, introSeconds]);

  const [scene, stage] = key.split(":");
  return { scene: Number(scene), stage: stage as ChatStage };
}

function HeroConversation({
  scenes,
  closing,
  scene,
  stage,
}: {
  scenes: readonly HeroScene[];
  closing: readonly [string, string];
  scene: number;
  stage: ChatStage;
}) {
  if (stage === "wait") return null;
  const card = cn(
    "w-[min(300px,calc(100vw-48px))] rounded-[17px] bg-[#e4f8ff]/50 p-[5px] shadow-[0_6px_20px_-8px_rgba(29,36,56,0.12)] backdrop-blur-xl backdrop-saturate-150 md:w-[280px] lg:w-[300px]",
    stage === "leave" ? "hero-chat-leave" : "hero-chat",
  );
  // Two layers instead of a border: the outer, more see-through layer shows as a soft rim around the inner panel.
  const panel = "rounded-xl bg-[#f4fcff]/60 p-[9px] lg:p-[11px]";

  if (scene === scenes.length) {
    return (
      <div key="closing" className={cn(card, "w-fit!")}>
        <div className={cn(panel, "flex items-center gap-3 pr-4 lg:pr-5")}>
          <span className="bg-brand-solid flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
            21X
          </span>
          <p className="text-primary text-body-sm font-semibold whitespace-nowrap">
            {closing[0]} <span className="text-brand">{closing[1]}</span>
          </p>
        </div>
      </div>
    );
  }

  const { industry, channel, ask, answer } = scenes[scene];
  return (
    <div key={scene} className={card}>
      <div className={panel}>
        <p className="text-tertiary flex items-center justify-between text-body-xs">
          <span className="flex items-center gap-1.5">
            <span className="bg-brand-solid size-1.5 rounded-full" />
            {industry}
          </span>
          <span className="text-secondary rounded-full bg-[#f8fdff]/86 px-2 py-px text-[11px] leading-4 font-medium">{channel}</span>
        </p>
        <p className="text-primary mt-2.5 w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-[#fcfeff]/90 px-3 py-2 text-body-xs lg:text-body-sm">
          {ask}
        </p>
        <div className="mt-2 flex min-h-[54px] flex-col items-end justify-end gap-1 lg:min-h-[58px]">
          {stage === "typing" ? (
            <span className="hero-chat-step flex gap-1 rounded-2xl rounded-br-md bg-[#ecf9f2]/85 px-3 py-3">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="demo-typing bg-brand-solid/60 size-1.5 rounded-full" style={{ animationDelay: `${dot * 0.18}s` }} />
              ))}
            </span>
          ) : stage === "ask" ? null : (
            <>
              <span className="hero-chat-step text-brand text-[11px] leading-4 font-semibold">21X AI agent</span>
              <p className="hero-chat-step text-primary flex w-fit max-w-[92%] items-center gap-1.5 rounded-2xl rounded-br-md border border-[#c6efd8] bg-[#ecf9f2]/85 px-3 py-2 text-body-xs font-semibold lg:text-body-sm">
                <Image src="/assets/21x/icons/check-sm.svg" alt="" width={14} height={14} className="shrink-0" />
                {answer}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * The headline and subtitle take turns between three entrances, then repeat:
 * 1. lines wipe in from left to right, the subtitle fades in;
 * 2. lines drop from the top, the subtitle flips up from the center while it grows;
 * 3. lines grow from nothing, the subtitle rises from below.
 * Each entrance holds for 3 seconds, fades out, and the next one starts.
 */
const HERO_MODES = 3;
const HERO_ENTER_MS = 5500;
const HERO_HOLD_MS = 3000;
const HERO_EXIT_MS = 1200;

function useHeroMode() {
  const [mode, setMode] = useState(1);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    if (leaving) {
      const timer = window.setTimeout(() => {
        setMode((current) => (current % HERO_MODES) + 1);
        setLeaving(false);
      }, HERO_EXIT_MS);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => setLeaving(true), HERO_ENTER_MS + HERO_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [mode, leaving]);

  return leaving ? "hero-exit" : `hero-mode-${mode}`;
}

/** On the homepage, tells the "Try our AI now" widget whether the hero is on screen; it waits until the visitor scrolls past it. */
function useHeroInView(enabled: boolean) {
  const ref = useRef<HTMLElement>(null);
  const setHomeHeroInView = useAiChatWidgetStore((state) => state.setHomeHeroInView);

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    const observer = new IntersectionObserver((entries) => setHomeHeroInView(entries[entries.length - 1].intersectionRatio >= 0.2), {
      threshold: [0, 0.2],
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      setHomeHeroInView(true);
    };
  }, [enabled, setHomeHeroInView]);

  return ref;
}

/** Measures the real header, so the hero fills exactly the rest of the screen on every device. */
function useHeaderHeight(target: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const header = document.querySelector("header");
    const section = target.current;
    if (!header || !section) return;
    const update = () => section.style.setProperty("--header-h", `${header.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, [target]);
}

function VideoModal({ video, onClose }: { video: HeroVideo; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="21X video"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d111c]/80 p-4 md:p-10"
      onClick={onClose}
    >
      <div className="relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-11 right-0 cursor-pointer rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <video
          src={video.film?.src ?? video.desktop}
          poster={video.film?.poster ?? video.posterDesktop}
          controls
          autoPlay
          playsInline
          className={cn("w-full rounded-2xl bg-black", video.film ? "aspect-video" : "aspect-[21/9]")}
        />
      </div>
    </div>
  );
}

function WatchVideoButton({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group text-primary flex cursor-pointer items-center gap-2 rounded-full border border-white/70 bg-white/35 py-1 pr-3 pl-1 font-medium backdrop-blur-[8px] transition-[background-color,box-shadow,transform,translate,scale,rotate] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-white/55 hover:shadow-[0_14px_28px_-12px_rgba(29,36,56,0.35)] lg:pr-3.5",
        BUTTON_HOVER,
        className,
      )}
    >
      <span className="flex size-[26px] items-center justify-center rounded-full bg-white/50 backdrop-blur-[4px] lg:size-[30px]">
        <Image src="/assets/21x/icons/play.svg" alt="" width={12} height={12} />
      </span>
      <span className="text-body-xs lg:text-body-sm">Watch the video</span>
    </button>
  );
}

/** The text fog behind the headline: a light, eased white fade; the industry videos get a little more. */
const FOG = {
  home: "bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0.66)_14%,rgba(255,255,255,0.42)_27%,rgba(255,255,255,0.2)_38%,rgba(255,255,255,0.07)_47%,rgba(255,255,255,0)_55%)] md:bg-[linear-gradient(90deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.6)_18%,rgba(255,255,255,0.4)_32%,rgba(255,255,255,0.2)_44%,rgba(255,255,255,0.07)_54%,rgba(255,255,255,0)_62%)]",
  industry:
    "bg-[linear-gradient(180deg,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.72)_14%,rgba(255,255,255,0.48)_27%,rgba(255,255,255,0.24)_38%,rgba(255,255,255,0.09)_48%,rgba(255,255,255,0)_57%)] md:bg-[linear-gradient(90deg,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0.68)_18%,rgba(255,255,255,0.46)_32%,rgba(255,255,255,0.24)_44%,rgba(255,255,255,0.09)_55%,rgba(255,255,255,0)_64%)]",
};

/** The full-screen video hero shared by the homepage and the industry pages. */
export function VideoHero({
  content,
  fog = "home",
  trackWidget = false,
}: {
  content: VideoHeroContent;
  fog?: keyof typeof FOG;
  trackWidget?: boolean;
}) {
  const HERO = content;
  const { videoRef, source } = useHeroVideo(content.video);
  const { scene, stage } = useHeroScene(
    videoRef,
    source !== null,
    content.scenes.length,
    content.closingSeconds,
    content.introSeconds ?? 0,
  );
  const heroMode = useHeroMode();
  const heroRef = useHeroInView(trackWidget);
  useHeaderHeight(heroRef);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section ref={heroRef} className={cn("bg-primary", heroMode)}>
      {/* The stage fills the screen height below the header (16:9 on tablet). The video keeps its ratio and covers
          the stage, held toward the right where the people are, so any trim falls on the calm left side. */}
      <div className="relative h-[calc(100svh-var(--header-h,61px))] max-h-[240vw] min-h-[480px] w-full overflow-hidden bg-[#eef1f5] md:h-[min(56.25vw,calc(100svh-var(--header-h,69px)))] md:max-h-none md:min-h-0 lg:h-[calc(100svh-var(--header-h,77px))] lg:min-h-[560px]">
        <picture>
          <source media="(min-width: 768px)" srcSet={HERO.video.posterDesktop} />
          <img
            src={HERO.video.posterMobile}
            alt=""
            className="absolute inset-0 size-full object-cover object-center md:object-[80%_50%]"
            fetchPriority="high"
          />
        </picture>
        {source ? (
          <video
            key={source.src}
            ref={videoRef}
            poster={source.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden
            className="absolute inset-0 size-full object-cover object-center md:object-[80%_50%]"
          >
            {/* The browser takes the first source it can play: HEVC where supported, otherwise H.264. */}
            {source.hevc ? <source src={source.hevc} type={HEVC_TYPE} /> : null}
            <source src={source.src} type="video/mp4" />
          </video>
        ) : null}

        <div
          aria-hidden
          className={cn("absolute inset-0", FOG[fog])}
        />

        {/* Live conversation card for the scene on screen: lower right on tablet and desktop, bottom center on mobile. */}
        <div aria-hidden className={cn("absolute inset-x-0 bottom-4 md:bottom-6 lg:bottom-8", GUTTER)}>
          <div className={cn(CONTAINER, "flex justify-center md:justify-end")}>
            <HeroConversation scenes={content.scenes} closing={content.closing} scene={scene} stage={stage} />
          </div>
        </div>

        <div className={cn("absolute inset-x-0 top-16 md:top-8 lg:top-[clamp(48px,7vw,104px)]", GUTTER)}>
          <div className={cn(CONTAINER, "flex flex-col items-start gap-4 lg:gap-6")}>
            {content.eyebrow ? (
              <p className="hero-fade text-primary flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-body-xs font-semibold backdrop-blur-[6px] lg:text-body-sm">
                <Mark21X />
                <span className="tracking-[0.06em] uppercase">{content.eyebrow.label}</span>
              </p>
            ) : null}
            <h1 className="text-primary text-[24px] leading-[32px] font-semibold tracking-[-0.02em] md:text-[32px] md:leading-[40px] lg:text-[40px] lg:leading-[50px]">
              {HERO.lines.map((line, index) => (
                <span key={index} className="hero-title-line block w-fit" style={{ "--line": index } as CSSProperties}>
                  {line}
                </span>
              ))}
            </h1>

            <p className="hero-copy text-body-lg text-secondary hidden max-w-[500px] lg:block">{HERO.subtitle}</p>

            <div className="hero-fade flex flex-wrap items-center gap-6">
              <div className="hidden items-start gap-6 lg:flex">
                <ButtonLink href={HERO.primaryCta.href}>{HERO.primaryCta.label}</ButtonLink>
                {HERO.phoneField ? null : (
                  <ButtonLink href={HERO.secondaryCta.href} variant="glass">
                    {HERO.secondaryCta.label}
                  </ButtonLink>
                )}
              </div>
              <WatchVideoButton onClick={() => setModalOpen(true)} />
            </div>
            {HERO.phoneField ? <LiveCallField variant="glass" className="hero-fade hidden lg:flex" /> : null}
          </div>
        </div>
      </div>

      <div className={cn("flex flex-col items-center gap-6 pt-6 pb-8 md:gap-7 md:pt-8 md:pb-10 lg:hidden", GUTTER)}>
        <p className="hero-copy text-body-md text-secondary max-w-[520px] text-center">{HERO.subtitle}</p>
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <ButtonLink href={HERO.primaryCta.href}>{HERO.primaryCta.label}</ButtonLink>
          {HERO.phoneField ? null : (
            <ButtonLink href={HERO.secondaryCta.href} variant="secondary">
              {HERO.secondaryCta.label}
            </ButtonLink>
          )}
        </div>
        {HERO.phoneField ? <LiveCallField /> : null}
      </div>

      {modalOpen ? <VideoModal video={content.video} onClose={() => setModalOpen(false)} /> : null}
    </section>
  );
}
