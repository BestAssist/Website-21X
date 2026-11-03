"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { HERO } from "@/data/home-21x";
import { BUTTON_HOVER, ButtonLink, CONTAINER, GUTTER, Mark21X } from "../ui";

const MOBILE_QUERY = "(max-width: 767px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Plays the muted hero loop (9:16 on mobile, 16:9 above) and pauses it when it leaves the screen.
 * The video always keeps its own ratio and is never cropped (see the stage below).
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
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [source]);

  return { videoRef, source };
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
          className="aspect-video w-full rounded-2xl bg-black"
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
  const heroMode = useHeroMode();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className={cn("bg-primary", heroMode)}>
      {/* The stage is as large as the screen allows at the video's own ratio: full width, or the screen
          height below the header on wide screens. A soft blurred still fills any space at the sides. */}
      <div className="relative h-[min(177.78vw,calc(100svh-61px))] w-full overflow-hidden bg-[#eef1f5] md:h-[min(56.25vw,calc(100svh-69px))] lg:h-[min(56.25vw,calc(100svh-77px))] lg:min-h-[540px]">
        <div
          aria-hidden
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-70 blur-2xl md:hidden"
          style={{ backgroundImage: `url(${HERO.video.posterMobile})` }}
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden scale-110 bg-cover bg-center opacity-70 blur-2xl md:block"
          style={{ backgroundImage: `url(${HERO.video.posterDesktop})` }}
        />
        <picture>
          <source media="(min-width: 768px)" srcSet={HERO.video.posterDesktop} />
          <img
            src={HERO.video.posterMobile}
            alt=""
            className="absolute inset-0 size-full object-contain"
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
            className="absolute inset-0 size-full object-contain"
          />
        ) : null}

        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.6)_26%,rgba(255,255,255,0)_40%)] md:bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.6)_42%,rgba(255,255,255,0)_60%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.6)_40%,rgba(255,255,255,0)_56%)]"
        />

        <div className={cn("absolute inset-x-0 top-16 md:top-10 lg:top-[104px]", GUTTER)}>
          <div className={cn(CONTAINER, "flex flex-col items-start gap-4 lg:gap-6")}>
            <h1 className="text-primary text-[26px] leading-[34px] font-semibold tracking-[-0.02em] md:text-[32px] md:leading-[40px] lg:text-[40px] lg:leading-[50px]">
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
