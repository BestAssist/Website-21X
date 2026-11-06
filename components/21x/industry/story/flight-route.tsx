"use client";

import { useEffect, useRef } from "react";

const PLANE = "M14.8 16 13.3 9.2l2.9-2.9c1.3-1.3 1.7-2.9 1.3-3.8-.8-.4-2.5 0-3.8 1.3l-2.9 2.9L4 5.2c-.4-.1-.8.1-.9.4l-.3.4c-.2.4-.1.8.3 1.1L7.5 10l-1.7 2.5H3.3l-.8.8L5 15l1.7 2.5.8-.8v-2.5l2.5-1.7 2.9 4.4c.3.3.7.4 1.1.3l.4-.2c.3-.2.5-.6.4-1Z";
const STOPS = [0.02, 0.35, 0.65, 0.98];
/** One flight from the first waypoint to the last, then the plane fades and starts again. */
const FLIGHT_MS = 14000;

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
  const planeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const plane = planeRef.current;
    if (!plane) return;
    const place = (t: number, opacity: number) => {
      const [x, y] = at(t);
      plane.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(heading(t) + NOSE).toFixed(1)})`);
      plane.style.opacity = String(opacity);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(0.5, 1);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = ((now - start) % FLIGHT_MS) / FLIGHT_MS;
      const t = STOPS[0] + (STOPS[3] - STOPS[0]) * (0.5 - Math.cos(Math.PI * p) / 2);
      place(t, Math.min(1, p * 12, (1 - p) * 12));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [at, heading]);

  return (
    <div className={className} style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <path d={path} fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="3" strokeDasharray="0.1 9" strokeLinecap="round" />
        {STOPS.map((t) => {
          const [x, y] = at(t);
          return <circle key={t} cx={x} cy={y} r="6" fill="#4ade80" />;
        })}
        <g ref={planeRef} style={{ opacity: 0 }}>
          <g transform="translate(-10 -10)">
            <path d={PLANE} fill="#0e172d" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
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
