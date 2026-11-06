"use client";

import { useEffect, useRef } from "react";
import { ROAD, STOPS, roadY } from "./road";

/** Time to run the whole width, how long the point stays at each milestone, and the hidden pause before the next run. */
const RUN_MS = 9000;
const STAY_MS = 1800;
const GAP_MS = 900;
const FADE_MS = 500;
const TAIL = [1, 2, 3, 4, 5, 6];
/** How far back in time each tail point is. */
const TAIL_STEP_MS = 80;
/** Wait for the road to draw and the cards to come in before the first run; a shorter wait when the section comes back. */
const FIRST_DELAY_MS = 2000;
const AGAIN_DELAY_MS = 500;

type Phase = { from: number; to: number; start: number; end: number; stop: number };

/** The run as phases: move to a milestone, stay there, and so on; after the last one it runs off the end of the road. */
const PHASES: Phase[] = (() => {
  const points = [0, ...STOPS, 1];
  const phases: Phase[] = [];
  let t = 0;
  for (let i = 1; i < points.length; i++) {
    const move = Math.abs(points[i] - points[i - 1]) * RUN_MS;
    phases.push({ from: points[i - 1], to: points[i], start: t, end: t + move, stop: -1 });
    t += move;
    if (i <= STOPS.length) {
      phases.push({ from: points[i], to: points[i], start: t, end: t + STAY_MS, stop: i - 1 });
      t += STAY_MS;
    }
  }
  return phases;
})();
const RUN_END = PHASES[PHASES.length - 1].end;
const CYCLE_MS = RUN_END + GAP_MS;

const ease = (u: number) => 0.5 - Math.cos(Math.PI * u) / 2;

/** Where the point is (0–1 across the road), which milestone it is at (-1 when moving) and how visible it is. */
function at(ms: number) {
  if (ms < 0 || ms > RUN_END) return { x: ms < 0 ? 0 : 1, stop: -1, opacity: 0 };
  const phase = PHASES.find((p) => ms <= p.end) ?? PHASES[PHASES.length - 1];
  const u = phase.end > phase.start ? (ms - phase.start) / (phase.end - phase.start) : 1;
  const x = phase.from + (phase.to - phase.from) * ease(u);
  return { x, stop: phase.stop, opacity: Math.min(1, ms / FADE_MS, (RUN_END - ms) / FADE_MS) };
}

const GREEN = [0, 155, 73];
const tint = (k: number) => {
  const t = k / (TAIL.length + 1);
  return `rgb(${GREEN.map((c) => Math.round(c + (255 - c) * t)).join(" ")})`;
};

/**
 * Mortgage & Home: a big green point runs along the road with a tail that gets smaller and whiter behind it. At each
 * milestone it stops for a moment; that milestone swaps its colors and its card grows, then the point moves on. The cards
 * on tablet and phone (no road there) grow in turn on the same timing. With reduced motion nothing runs.
 */
export function RoadRunner() {
  const svgRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const tailRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    const head = headRef.current;
    const section = svg?.closest<HTMLElement>("#story");
    if (!svg || !head || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = (index: number) => [...section.querySelectorAll<HTMLElement>(`[data-stop="${index}"], [data-moment="${index}"]`)];
    let current = -1;
    const setHit = (stop: number) => {
      if (stop === current) return;
      if (current >= 0) targets(current).forEach((el) => el.removeAttribute("data-hit"));
      if (stop >= 0) targets(stop).forEach((el) => el.setAttribute("data-hit", "true"));
      current = stop;
    };
    const place = (node: SVGGraphicsElement | null, x: number) => {
      const px = x * ROAD.width;
      node?.setAttribute("transform", `translate(${px.toFixed(1)} ${roadY(px).toFixed(1)})`);
    };

    let frame = 0;
    let start = 0;
    let visible = false;
    let seen = false;
    const tick = (now: number) => {
      const elapsed = now - start;
      const ms = elapsed < 0 ? -1 : elapsed % CYCLE_MS;
      const { x, stop, opacity } = at(ms);
      place(head, x);
      head.style.opacity = String(opacity);
      TAIL.forEach((k, index) => {
        const dot = tailRefs.current[index];
        const past = at(ms - k * TAIL_STEP_MS);
        place(dot, past.x);
        // Solid points (whiter further back), so overlapping points never show rings.
        if (dot) dot.style.opacity = String(past.opacity);
      });
      setHit(stop);
      frame = requestAnimationFrame(tick);
    };
    // Runs only while the story is on screen, and starts from the left each time the section comes back into view.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) {
        start = performance.now() + (seen ? AGAIN_DELAY_MS : FIRST_DELAY_MS);
        seen = true;
        frame = requestAnimationFrame(tick);
      } else setHit(-1);
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setHit(-1);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox={`0 0 ${ROAD.width} ${ROAD.height}`} className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
      {/* Drawn from the back of the tail forward, so each point sits over the smaller, whiter one behind it. */}
      {[...TAIL].reverse().map((k) => (
        <circle key={k} ref={(node) => void (tailRefs.current[k - 1] = node)} r={9 * (1 - k * 0.12)} fill={tint(k)} style={{ opacity: 0 }} />
      ))}
      <g ref={headRef} style={{ opacity: 0 }}>
        <circle r="17" fill="#4ade80" fillOpacity="0.25" />
        <circle r="9" fill="#009b49" />
      </g>
    </svg>
  );
}
