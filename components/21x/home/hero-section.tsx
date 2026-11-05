"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { HERO } from "@/data/home-21x";
import { useAiChatWidgetStore } from "@/stores/ai-chat-widget-store";
import { BUTTON_HOVER, ButtonLink, CONTAINER, GUTTER, Mark21X } from "../ui";

const MOBILE_QUERY = "(max-width: 767px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Plays the muted hero loop (9:16 on mobile, 21:9 above) and pauses it when it leaves the screen.
 * The video keeps its own ratio and covers the stage (see the stage below).
 * With reduced motion turned on, only the still poster is shown.
 */
function useHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<{ src: string; poster: string } | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () =>
      setSource(
        reduced.matches
          ? null
          : mobile.matches
            ? { src: HERO.video.mobile, poster: HERO.video.posterMobile }
            : { src: HERO.video.desktop, poster: HERO.video.posterDesktop },
      );
    update();
    mobile.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      mobile.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [source]);

  return { videoRef, source };
}

/**
 * The 30 s loop has seven 4 s scenes (one per industry) and a 2 s closing scene.
 * Within a scene the customer asks, 21X types, the next step appears, and the card leaves before the crossfade.
 */
const SCENE_S = 4;
const CLOSING_INDEX = HERO.scenes.length;

type ChatStage = "wait" | "ask" | "typing" | "done" | "leave";

function stageAt(time: number): string {
  const scene = Math.min(Math.floor(time / SCENE_S), CLOSING_INDEX);
  const local = time - scene * SCENE_S;
  const stage: ChatStage =
    scene === CLOSING_INDEX
      ? local < 0.2 ? "wait" : local < 1.5 ? "done" : "leave"
      : local < 0.25 ? "wait" : local < 1.2 ? "ask" : local < 1.9 ? "typing" : local < 3.45 ? "done" : "leave";
  return `${scene}:${stage}`;
}

/** Follows the video's clock so each conversation card matches the scene on screen. */
function useHeroScene(videoRef: RefObject<HTMLVideoElement | null>, playing: boolean) {
  const [key, setKey] = useState("0:wait");

  useEffect(() => {
    // With reduced motion only the still is shown, so the first conversation is shown complete.
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      setKey("0:done");
      return;
    }
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const video = videoRef.current;
      if (video) setKey(stageAt(video.currentTime));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [videoRef, playing]);

  const [scene, stage] = key.split(":");
  return { scene: Number(scene), stage: stage as ChatStage };
}

function HeroConversation({ scene, stage }: { scene: number; stage: ChatStage }) {
  if (stage === "wait") return null;
  const card = cn(
    "w-[min(300px,calc(100vw-48px))] rounded-[17px] bg-[#cdf3ff]/36 p-[5px] shadow-[0_6px_20px_-8px_rgba(29,36,56,0.12)] backdrop-blur-xl backdrop-saturate-150 md:w-[280px] lg:w-[300px]",
    stage === "leave" ? "hero-chat-leave" : "hero-chat",
  );
  // Two layers instead of a border: the outer, more see-through layer shows as a soft rim around the inner panel.
  const panel = "rounded-xl bg-[#eafaff]/46 p-[9px] lg:p-[11px]";

  if (scene === CLOSING_INDEX) {
    return (
      <div key="closing" className={cn(card, "w-fit!")}>
        <div className={cn(panel, "flex items-center gap-3 pr-4 lg:pr-5")}>
          <span className="bg-brand-solid flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
            21X
          </span>
          <p className="text-primary text-body-sm font-semibold whitespace-nowrap">
            {HERO.closing[0]} <span className="text-brand">{HERO.closing[1]}</span>
          </p>
        </div>
      </div>
    );
  }

  const { industry, channel, ask, answer } = HERO.scenes[scene];
  return (
    <div key={scene} className={card}>
      <div className={panel}>
        <p className="text-tertiary flex items-center justify-between text-body-xs">
          <span className="flex items-center gap-1.5">
            <span className="bg-brand-solid size-1.5 rounded-full" />
            {industry}
          </span>
          <span className="text-secondary rounded-full bg-[#f0fbff]/80 px-2 py-px text-[11px] leading-4 font-medium">{channel}</span>
        </p>
        <p className="text-primary mt-2.5 w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-[#f8fdff]/86 px-3 py-2 text-body-xs lg:text-body-sm">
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

/** Tells the "Try our AI now" widget whether the hero is on screen; it waits until the visitor scrolls past it. */
function useHeroInView() {
  const ref = useRef<HTMLElement>(null);
  const setHomeHeroInView = useAiChatWidgetStore((state) => state.setHomeHeroInView);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver((entries) => setHomeHeroInView(entries[entries.length - 1].intersectionRatio >= 0.2), {
      threshold: [0, 0.2],
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      setHomeHeroInView(true);
    };
  }, [setHomeHeroInView]);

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

function VideoModal({ onClose }: { onClose: () => void }) {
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
          src={HERO.video.desktop}
          poster={HERO.video.posterDesktop}
          controls
          autoPlay
          playsInline
          className="aspect-[21/9] w-full rounded-2xl bg-black"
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

export default function HeroSection() {
  const { videoRef, source } = useHeroVideo();
  const { scene, stage } = useHeroScene(videoRef, source !== null);
  const heroMode = useHeroMode();
  const heroRef = useHeroInView();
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
            src={source.src}
            poster={source.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden
            className="absolute inset-0 size-full object-cover object-center md:object-[80%_50%]"
          />
        ) : null}

        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0.66)_14%,rgba(255,255,255,0.42)_27%,rgba(255,255,255,0.2)_38%,rgba(255,255,255,0.07)_47%,rgba(255,255,255,0)_55%)] md:bg-[linear-gradient(90deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.6)_18%,rgba(255,255,255,0.4)_32%,rgba(255,255,255,0.2)_44%,rgba(255,255,255,0.07)_54%,rgba(255,255,255,0)_62%)]"
        />

        {/* Live conversation card for the scene on screen: lower right on tablet and desktop, bottom center on mobile. */}
        <div aria-hidden className={cn("absolute inset-x-0 bottom-4 md:bottom-6 lg:bottom-8", GUTTER)}>
          <div className={cn(CONTAINER, "flex justify-center md:justify-end")}>
            <HeroConversation scene={scene} stage={stage} />
          </div>
        </div>

        <div className={cn("absolute inset-x-0 top-16 md:top-8 lg:top-[clamp(48px,7vw,104px)]", GUTTER)}>
          <div className={cn(CONTAINER, "flex flex-col items-start gap-4 lg:gap-6")}>
            <h1 className="text-primary text-[24px] leading-[32px] font-semibold tracking-[-0.02em] md:text-[32px] md:leading-[40px] lg:text-[40px] lg:leading-[50px]">
              {HERO.lines.map((line, index) => (
                <span key={line} className="hero-title-line block w-fit" style={{ "--line": index } as CSSProperties}>
                  {line}
                </span>
              ))}
              <span className="hero-title-line block w-fit" style={{ "--line": HERO.lines.length } as CSSProperties}>
                Powered by <Mark21X /> AI
              </span>
            </h1>

            <p className="hero-copy text-body-lg text-secondary hidden max-w-[500px] lg:block">{HERO.subtitle}</p>

            <div className="hero-fade flex flex-wrap items-center gap-6">
              <div className="hidden items-start gap-6 lg:flex">
                <ButtonLink href={HERO.primaryCta.href}>{HERO.primaryCta.label}</ButtonLink>
                <ButtonLink href={HERO.secondaryCta.href} variant="glass">
                  {HERO.secondaryCta.label}
                </ButtonLink>
              </div>
              <WatchVideoButton onClick={() => setModalOpen(true)} />
            </div>
          </div>
        </div>
      </div>

      <div className={cn("flex flex-col items-center gap-6 pt-6 pb-8 md:gap-7 md:pt-8 md:pb-10 lg:hidden", GUTTER)}>
        <p className="hero-copy text-body-md text-secondary max-w-[520px] text-center">{HERO.subtitle}</p>
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <ButtonLink href={HERO.primaryCta.href}>{HERO.primaryCta.label}</ButtonLink>
          <ButtonLink href={HERO.secondaryCta.href} variant="secondary">
            {HERO.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>

      {modalOpen ? <VideoModal onClose={() => setModalOpen(false)} /> : null}
    </section>
  );
}
