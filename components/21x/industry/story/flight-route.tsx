"use client";

import { useEffect, useRef } from "react";

const PLANE = "M14.8 16 13.3 9.2l2.9-2.9c1.3-1.3 1.7-2.9 1.3-3.8-.8-.4-2.5 0-3.8 1.3l-2.9 2.9L4 5.2c-.4-.1-.8.1-.9.4l-.3.4c-.2.4-.1.8.3 1.1L7.5 10l-1.7 2.5H3.3l-.8.8L5 15l1.7 2.5.8-.8v-2.5l2.5-1.7 2.9 4.4c.3.3.7.4 1.1.3l.4-.2c.3-.2.5-.6.4-1Z";
const STOPS = [0.02, 0.35, 0.65, 0.98];
/** One flight along the whole line (easing in and out at the ends), then a short pause hidden before it starts again. */
const FLIGHT_MS = 14000;
const GAP_MS = 900;
const CYCLE_MS = FLIGHT_MS + GAP_MS;
const FADE_MS = 500;
/** How wide the swell is around the moment the plane passes a waypoint. */
const SWELL_MS = 900;

const ease = (u: number) => 0.5 - Math.cos(Math.PI * u) / 2;
/** When, in the cycle, the plane passes each waypoint. */
const PASS_MS = STOPS.map((stop) => (Math.acos(1 - 2 * stop) / Math.PI) * FLIGHT_MS);

/** Where the plane is at a moment of the cycle, and how close it is to each waypoint (0 far, 1 passing it). */
function timeline(ms: number) {
  const u = Math.min(ms / FLIGHT_MS, 1);
  const near = PASS_MS.map((pass) => {
    const away = Math.min(Math.abs(ms - pass), CYCLE_MS - Math.abs(ms - pass));
    return Math.exp(-((away / SWELL_MS) ** 2));
  });
  const opacity = ms > FLIGHT_MS ? 0 : Math.min(1, ms / FADE_MS, (FLIGHT_MS - ms) / FADE_MS);
  return { t: ease(u), near, opacity };
}

/** The arc for one screen size: a quadratic curve across the width with the four waypoints along it. */
function geometry(W: number, H: number) {
  const P0 = [6, H * 0.6], C = [W / 2, -H * 0.12], P2 = [W - 6, H * 0.6];
  const at = (t: number) => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P2[1]];
  /** Direction of travel in degrees, so the plane's nose follows the line. */
  const heading = (t: number) => {
    const dx = 2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P2[0] - C[0]);
    const dy = 2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P2[1] - C[1]);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };
  return { path: `M ${P0[0]} ${P0[1]} Q ${C[0]} ${C[1]} ${P2[0]} ${P2[1]}`, at, heading };
}

/** The plane icon points up-right (45°); this turns it to point along +x before the heading is applied. */
const NOSE = 45;

function Route({ W, H, times, labels, className }: { W: number; H: number; times: readonly string[]; labels: readonly string[]; className: string }) {
  const { path, at, heading } = geometry(W, H);
  const boxRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const haloRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const box = boxRef.current;
    const plane = planeRef.current;
    if (!box || !plane) return;
    /** The boarding passes that belong to the waypoints, in the same order. */
    const passes = () => [...(box.closest("[data-flight]")?.querySelectorAll<HTMLElement>("[data-pass]") ?? [])];
    const draw = (t: number, near: number[], opacity: number, moveCards: boolean) => {
      const [x, y] = at(t);
      plane.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(heading(t) + NOSE).toFixed(1)})`);
      plane.style.opacity = String(opacity);
      near.forEach((value, index) => {
        dotRefs.current[index]?.setAttribute("r", (6 + 4 * value).toFixed(2));
        haloRefs.current[index]?.setAttribute("r", (6 + 12 * value).toFixed(2));
        haloRefs.current[index]?.setAttribute("fill-opacity", (0.3 * value).toFixed(3));
      });
      if (moveCards) passes().forEach((pass, index) => pass.style.setProperty("--near", (near[index] ?? 0).toFixed(3)));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(0.5, STOPS.map(() => 0), 1, false);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      // Three routes are drawn (desktop, tablet, phone); only the one on screen moves the passes.
      if (box.offsetWidth > 0) {
        const { t, near, opacity } = timeline((now - start) % CYCLE_MS);
        draw(t, near, opacity, true);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [at, heading]);

  return (
    <div ref={boxRef} className={className} style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <path d={path} fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="3" strokeDasharray="0.1 9" strokeLinecap="round" />
        {STOPS.map((t, index) => {
          const [x, y] = at(t);
          return (
            <g key={t}>
              <circle ref={(node) => void (haloRefs.current[index] = node)} cx={x} cy={y} r="6" fill="#4ade80" fillOpacity="0" />
              <circle ref={(node) => void (dotRefs.current[index] = node)} cx={x} cy={y} r="6" fill="#4ade80" />
            </g>
          );
        })}
        <g ref={planeRef} style={{ opacity: 0 }}>
          <g transform="scale(1.6) translate(-10 -10)">
            <path d={PLANE} fill="#0e172d" stroke="#ffffff" strokeWidth="1.3" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
      {STOPS.map((t, index) => {
        const [x, y] = at(t);
        return (
          <p
            key={t}
            className="absolute flex -translate-x-1/2 flex-col items-center text-center whitespace-nowrap"
            style={{ left: `${Math.min(Math.max((x / W) * 100, 6), 94)}%`, top: `${((y + 12) / H) * 100}%` }}
          >
            <span className="text-body-xs font-semibold text-white">{times[index]}</span>
            <span className="text-[10px] leading-4 font-medium tracking-[0.06em] text-white/60 uppercase md:text-[11px]">{labels[index]}</span>
          </p>
        );
      })}
    </div>
  );
}

/** Aviation's flight route above the boarding passes, drawn for each screen size so the plane keeps its shape. */
export function FlightRoute({ times, labels }: { times: readonly string[]; labels: readonly string[] }) {
  return (
    <>
      <Route W={1168} H={120} times={times} labels={labels} className="relative hidden w-full lg:block" />
      <Route W={656} H={130} times={times} labels={labels} className="relative hidden w-full md:block lg:hidden" />
      <Route W={326} H={150} times={times} labels={labels} className="relative w-full md:hidden" />
    </>
  );
}
