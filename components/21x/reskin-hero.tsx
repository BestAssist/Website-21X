"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ReskinScene = { industry: string; channel: string; ask: string; answer: string };

type Stage = "ask" | "typing" | "answer" | "leave";

/** One conversation every 10 s: the question, the agent typing, the answer held long enough to read, then it fades out. */
const STAGES: readonly [Stage, number][] = [
  ["ask", 1800],
  ["typing", 1600],
  ["answer", 5600],
  ["leave", 700],
];

function useScene(count: number, offset: number) {
  const [state, setState] = useState({ scene: 0, stage: 0 });
  const [reduced, setReduced] = useState(false);
  const [started, setStarted] = useState(offset === 0);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // The second card starts later, so the two cards never change at the same time.
  useEffect(() => {
    if (started) return;
    const timer = window.setTimeout(() => setStarted(true), offset);
    return () => window.clearTimeout(timer);
  }, [started, offset]);

  // One timer per stage, set again each time the stage changes.
  useEffect(() => {
    if (reduced || !started) return;
    const timer = window.setTimeout(() => {
      setState((current) => {
        const stage = (current.stage + 1) % STAGES.length;
        return { scene: stage === 0 ? (current.scene + 1) % count : current.scene, stage };
      });
    }, STAGES[state.stage][1]);
    return () => window.clearTimeout(timer);
  }, [state, reduced, started, count]);

  if (reduced) return { scene: 0, stage: "answer" as Stage, visible: true };
  return { scene: state.scene, stage: STAGES[state.stage][0], visible: started };
}

/** A live conversation card, in the same glass style as the homepage hero cards. */
function LiveCard({ scenes, offset, className }: { scenes: readonly ReskinScene[]; offset: number; className?: string }) {
  const { scene, stage, visible } = useScene(scenes.length, offset);
  const { industry, channel, ask, answer } = scenes[scene];
  if (!visible) return null;

  return (
    <div className={cn("design-21x rk-live pointer-events-none absolute hidden w-[272px] bg-transparent xl:block", className)} aria-hidden>
      <div
        key={scene}
        className={cn(
          "rounded-[17px] bg-[#e4f8ff]/50 p-[5px] shadow-[0_18px_40px_-18px_rgba(29,36,56,0.28)] ring-1 ring-white/70 backdrop-blur-xl backdrop-saturate-150",
          stage === "leave" ? "hero-chat-leave" : "hero-chat",
        )}
      >
        <div className="rounded-xl bg-[#f4fcff]/70 p-[11px]">
          <p className="text-tertiary flex items-center justify-between text-body-xs">
            <span className="flex items-center gap-1.5">
              <span className="bg-brand-solid size-1.5 rounded-full" />
              {industry}
            </span>
            <span className="text-secondary rounded-full bg-[#f8fdff]/90 px-2 py-px text-[11px] leading-4 font-medium">{channel}</span>
          </p>
          <p className="text-primary mt-2.5 w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-white/90 px-3 py-2 text-body-sm">{ask}</p>
          <div className="mt-2 flex min-h-[58px] flex-col items-end justify-end gap-1">
            {stage === "typing" ? (
              <span className="hero-chat-step flex gap-1 rounded-2xl rounded-br-md bg-[#ecf9f2]/90 px-3 py-3">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="demo-typing bg-brand-solid/60 size-1.5 rounded-full" style={{ animationDelay: `${dot * 0.18}s` }} />
                ))}
              </span>
            ) : stage === "ask" ? null : (
              <>
                <span className="hero-chat-step text-brand text-[11px] leading-4 font-semibold">21X AI agent</span>
                <p className="hero-chat-step text-primary flex w-fit max-w-[92%] items-center gap-1.5 rounded-2xl rounded-br-md border border-[#c6efd8] bg-[#ecf9f2]/90 px-3 py-2 text-body-sm font-semibold">
                  <Image src="/assets/21x/icons/check-sm.svg" alt="" width={14} height={14} className="shrink-0" />
                  {answer}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * The opening of an older page in the 21X look: a soft green and sky glow over a dot grid that
 * fades out, the page's own hero content in the middle, and on wide screens two live
 * conversation cards on either side, like the homepage hero (or one beside the form on Contact Sales
 * and Try the AI).
 */
export default function ReskinHero({
  children,
  left,
  right,
  split,
  dark,
  className,
}: {
  children: ReactNode;
  left?: readonly ReskinScene[];
  right?: readonly ReskinScene[];
  /** Contact Sales and Try the AI: one card in the left column under the headline (from `top`), from tablet landscape up. */
  split?: { top: string };
  /** A dark opening, like the story sections on the industry pages: "navy" (Contact Sales) or "indigo" (Try the AI). */
  dark?: "navy" | "indigo";
  className?: string;
}) {
  return (
    <div
      className={cn("rk-hero", split && "rk-hero-split", dark && `rk-hero-dark rk-hero-${dark}`, className)}
      style={split ? ({ ["--rk-live-top" as string]: split.top }) : undefined}
    >
      <div className="rk-hero-glow" aria-hidden />
      {left?.length ? <LiveCard scenes={left} offset={0} className={cn("rk-live-left", split && "lg:block")} /> : null}
      {right?.length ? <LiveCard scenes={right} offset={4800} className="rk-live-right" /> : null}
      <div className="relative">{children}</div>
    </div>
  );
}
