"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HERO } from "@/data/home-21x";
import { ButtonLink, CONTAINER, GUTTER, Mark21X } from "../ui";

const MOBILE_QUERY = "(max-width: 767px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Plays the muted hero loop (9:16 on mobile, 16:9 above) and pauses it when it leaves the screen.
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
        "group text-primary flex cursor-pointer items-center gap-2 rounded-full border border-white/70 bg-white/35 py-1 pr-3 pl-1 font-medium backdrop-blur-[8px] transition-colors hover:bg-white/55 lg:pr-3.5",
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
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="bg-primary">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#1d2438] md:aspect-video md:max-h-[810px] lg:aspect-auto lg:h-[min(56.25vw,810px)] lg:min-h-[600px]">
        <picture>
          <source media="(min-width: 768px)" srcSet={HERO.video.posterDesktop} />
          <img
            src={HERO.video.posterMobile}
            alt=""
            className="absolute inset-0 size-full object-cover"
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
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}

        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.6)_26%,rgba(255,255,255,0)_40%)] md:bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.6)_42%,rgba(255,255,255,0)_60%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.6)_40%,rgba(255,255,255,0)_56%)]"
        />

        <div className={cn("absolute inset-x-0 top-16 md:top-10 lg:top-[104px]", GUTTER)}>
          <div className={cn(CONTAINER, "flex flex-col items-start gap-4 lg:gap-6")}>
            <h1 className="text-primary text-[30px] leading-[38px] font-semibold tracking-[-0.02em] md:text-h3 md:leading-[44px] lg:text-h2 lg:leading-[60px]">
              {HERO.lines.map((line, index) => (
                <span key={line} className="hero-line block" style={{ animationDelay: `${index * 0.4}s` }}>
                  {line}
                </span>
              ))}
              <span className="hero-line block" style={{ animationDelay: "0.8s" }}>
                Powered by <Mark21X /> AI
              </span>
            </h1>

            <p className="hero-fade text-body-xl text-secondary hidden max-w-[560px] lg:block">{HERO.subtitle}</p>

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
        <p className="text-body-md md:text-body-lg text-secondary max-w-[560px] text-center">{HERO.subtitle}</p>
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
