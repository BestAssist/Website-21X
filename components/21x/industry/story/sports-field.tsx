"use client";

import { Fragment, useEffect, useRef, useState } from "react";

/**
 * An American football field (Khalid, 11/12: not a soccer pitch): 120 × 53⅓ yards, the 100-yard field between two
 * 10-yard end zones. The drawing stretches it to the section so the whole field always shows.
 */
const LENGTH = 120;
const WIDTH = 160 / 3;
const END_ZONE = 10;
/** Inbound hash marks, 70 ft 9 in from each sideline (NFL). */
const HASH = 23.583;

/** One pass takes this long; the ball goes from the 10-yard line → stub 1 → 2 → 3 → 4 → into the far end zone, then rests. */
const LEG_MS = 2300;
const LEGS = 5;
const REST_MS = 1400;
const CYCLE_MS = LEGS * LEG_MS + REST_MS;
/** How wide the lift is around the moment a stub receives the ball. */
const SWELL_MS = 650;
const BALL = 7;

type Size = { width: number; height: number };
type Point = [number, number];

/** Field geometry for a given size: margins, orientation (upright on phones) and a yard → pixel mapping. */
function geometry({ width: W, height: H }: Size) {
  const vertical = H > W * 1.2;
  const m = W < 500 ? 16 : W < 900 ? 32 : 56;
  const px = m;
  const py = vertical ? m + 40 : m;
  const pw = W - 2 * px;
  const ph = H - 2 * py;
  const sx = (vertical ? ph : pw) / LENGTH;
  const sy = (vertical ? pw : ph) / WIDTH;
  const P = (u: number, v: number): Point => (vertical ? [px + v * sy, py + u * sx] : [px + u * sx, py + v * sy]);
  return { vertical, P, sx, sy, small: W < 500, stroke: W < 500 ? 1.5 : 2 };
}

function Lines({ size }: { size: Size }) {
  const { P, sx, sy, vertical, small, stroke } = geometry(size);
  const line = { stroke: "#ffffff", strokeOpacity: 0.13, strokeWidth: stroke, fill: "none" } as const;
  const fine = { stroke: "#ffffff", strokeOpacity: small ? 0.07 : 0.1, strokeWidth: stroke * 0.75 } as const;
  const seg = (u0: number, v0: number, u1: number, v1: number, key: string, style: object = line) => {
    const [a, b] = P(u0, v0);
    const [c, d] = P(u1, v1);
    return <line key={key} x1={a} y1={b} x2={c} y2={d} {...style} />;
  };
  const box = (u0: number, v0: number, u1: number, v1: number) => {
    const [a, b] = P(u0, v0);
    const [c, d] = P(u1, v1);
    return { x: Math.min(a, c), y: Math.min(b, d), width: Math.abs(c - a), height: Math.abs(d - b) };
  };

  // yard lines every 5 yards between the goal lines (the goal lines themselves are the end-zone edges)
  const yardLines = Array.from({ length: 19 }, (_, i) => END_ZONE + 5 * (i + 1)).map((u) => seg(u, 0, u, WIDTH, `y${u}`));
  // one-yard ticks along both sidelines and at the inbound hash marks
  const tick = 2 / 3;
  const ticks = Array.from({ length: 99 }, (_, i) => END_ZONE + i + 1)
    .filter((u) => u % 5 !== 0)
    .map((u) => (
      <Fragment key={`t${u}`}>
        {seg(u, 0.4, u, 0.4 + tick, "a", fine)}
        {seg(u, HASH, u, HASH + tick, "b", fine)}
        {seg(u, WIDTH - HASH - tick, u, WIDTH - HASH, "c", fine)}
        {seg(u, WIDTH - 0.4 - tick, u, WIDTH - 0.4, "d", fine)}
      </Fragment>
    ));
  // yard numbers every 10 yards (10 … 50 … 10), 12 yards in from each sideline, facing their sideline
  const fontSize = Math.max(10, Math.min(2 * (vertical ? sx : sy), 2 * (vertical ? sy : sx)) * 1.15);
  const numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90].flatMap((yard) => {
    const label = String(yard <= 50 ? yard : 100 - yard);
    return [12, WIDTH - 12].map((v, side) => {
      const [x, y] = P(END_ZONE + yard, v);
      const turn = vertical ? (side ? 90 : -90) : side ? 0 : 180;
      return (
        <text
          key={`n${yard}${side}`}
          x={x}
          y={y}
          transform={`rotate(${turn} ${x} ${y})`}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          fillOpacity={0.12}
          fontSize={fontSize}
          fontWeight={700}
          letterSpacing={fontSize * 0.25}
        >
          {label}
        </text>
      );
    });
  });
  // goal posts seen from above: the 18 ft 6 in crossbar on each end line, with its post
  const posts = [0, LENGTH].map((u) => {
    const half = 3.08;
    const out = u === 0 ? -1.2 : 1.2;
    const [cx, cy] = P(u + out, WIDTH / 2);
    return (
      <g key={`g${u}`}>
        {seg(u + out, WIDTH / 2 - half, u + out, WIDTH / 2 + half, "bar", { ...line, strokeOpacity: 0.3, strokeWidth: stroke * 1.4 })}
        {seg(u, WIDTH / 2, u + out, WIDTH / 2, "post", { ...line, strokeOpacity: 0.3 })}
        <circle cx={cx} cy={cy} r={stroke * 1.6} fill="#ffffff" fillOpacity={0.3} />
      </g>
    );
  });

  return (
    <g>
      {/* the two end zones, a shade lighter */}
      <rect {...box(0, 0, END_ZONE, WIDTH)} fill="#ffffff" fillOpacity={0.035} />
      <rect {...box(LENGTH - END_ZONE, 0, LENGTH, WIDTH)} fill="#ffffff" fillOpacity={0.035} />
      <rect {...box(0, 0, LENGTH, WIDTH)} {...line} />
      {seg(END_ZONE, 0, END_ZONE, WIDTH, "goal0", { ...line, strokeOpacity: 0.2 })}
      {seg(LENGTH - END_ZONE, 0, LENGTH - END_ZONE, WIDTH, "goal1", { ...line, strokeOpacity: 0.2 })}
      {yardLines}
      {ticks}
      {numbers}
      {posts}
    </g>
  );
}

/** Mowing stripes, one per 5 yards between the goal lines, like the drawn backgrounds of the other industries. */
function Stripes({ size }: { size: Size }) {
  const { P } = geometry(size);
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => {
        const u0 = END_ZONE + 10 * i;
        const [a, b] = P(u0, 0);
        const [c, d] = P(u0 + 5, WIDTH);
        return <rect key={i} x={Math.min(a, c)} y={Math.min(b, d)} width={Math.abs(c - a)} height={Math.abs(d - b)} fill="#fff" fillOpacity={0.028} />;
      })}
    </g>
  );
}

const easeOut = (u: number) => 1 - (1 - u) ** 2.2;

/**
 * Sports: the football field drawn live at the section's size, with breathing floodlights and a slow light sweep. On
 * desktop a football is thrown from stub to stub (a spiral, lofted under the row) and ends in the far end zone; each
 * stub lifts as it receives the ball. On tablet and phone the stubs lift in the same rhythm without the ball.
 */
export function SportsField() {
  const boxRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<SVGGElement>(null);
  const spinRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const [size, setSize] = useState<Size | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize((current) => (current && Math.abs(current.width - width) < 1 && Math.abs(current.height - height) < 1 ? current : { width, height }));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const ball = ballRef.current;
    if (!box || !ball || !size) return;
    const section = box.closest("section");
    const stubs = () => [...(section?.querySelectorAll<HTMLElement>("[data-stub]") ?? [])];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const { P } = geometry(size);

    /** Layout position of an element inside the section, ignoring transforms (the tear-in and the lift). */
    const within = (el: HTMLElement) => {
      let x = 0;
      let y = 0;
      for (let node: HTMLElement | null = el; node && node !== section; node = node.offsetParent as HTMLElement | null) {
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      return [x, y] as Point;
    };
    /** The route in this layer's pixels: the 10-yard line, just under each stub, then the far end zone. */
    const route = (): Point[] => {
      const players = stubs().map((stub): Point => {
        const [x, y] = within(stub);
        return [x + stub.offsetWidth / 2, y + stub.offsetHeight + 34];
      });
      return [P(END_ZONE + 10, WIDTH / 2), ...players, P(LENGTH - END_ZONE / 2, WIDTH / 2)];
    };
    let points = route();

    let frame = 0;
    let leg = -1;
    const start = performance.now();
    const tick = (now: number) => {
      const ms = (now - start) % CYCLE_MS;
      const index = Math.min(Math.floor(ms / LEG_MS), LEGS - 1);
      const resting = ms >= LEGS * LEG_MS;
      const u = resting ? 1 : easeOut((ms - index * LEG_MS) / LEG_MS);
      if (index !== leg) points = route();
      const a = points[index];
      const b = points[index + 1];
      if (a && b) {
        // a lofted throw: the ball arcs a little below the straight line between the two players
        const c: Point = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 24];
        const x = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0];
        const y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1];
        // the nose points along the flight; a slight wobble reads as the spiral
        const dx = 2 * (1 - u) * (c[0] - a[0]) + 2 * u * (b[0] - c[0]);
        const dy = 2 * (1 - u) * (c[1] - a[1]) + 2 * u * (b[1] - c[1]);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI + Math.sin(now / 90) * 4;
        const fadeIn = Math.min(1, ms / 300);
        const fadeOut = index === LEGS - 1 ? Math.max(0, 1 - Math.max(0, u - 0.75) / 0.25) : 1;
        const opacity = desktop.matches && !resting ? fadeIn * fadeOut : 0;
        ball.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        ball.style.opacity = String(opacity);
        spinRef.current?.setAttribute("transform", `rotate(${angle.toFixed(1)})`);
        shadowRef.current?.setAttribute("cx", x.toFixed(1));
        shadowRef.current?.setAttribute("cy", (y + BALL + 3).toFixed(1));
        shadowRef.current?.style.setProperty("opacity", String(opacity * 0.5));
        if (index !== leg && trailRef.current) {
          leg = index;
          trailRef.current.setAttribute("d", `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`);
        }
        trailRef.current?.style.setProperty("opacity", String(opacity * 0.45));
      }
      // each stub lifts as the ball reaches it (the end of legs 1–4), and settles back smoothly
      stubs().forEach((stub, i) => {
        const at = (i + 1) * LEG_MS;
        const away = Math.min(Math.abs(ms - at), CYCLE_MS - Math.abs(ms - at));
        stub.style.setProperty("--near", Math.exp(-((away / SWELL_MS) ** 2)).toFixed(3));
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [size]);

  const glow = size ? Math.max(size.width, 600) * 0.45 : 0;
  return (
    <div ref={boxRef} className="absolute inset-0">
      {size ? (
        <svg aria-hidden width={size.width} height={size.height} viewBox={`0 0 ${size.width} ${size.height}`} className="absolute inset-0">
          <defs>
            <linearGradient id="pitch-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d4430" />
              <stop offset="1" stopColor="#0a3626" />
            </linearGradient>
            <radialGradient id="pitch-flood" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pitch-sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.05" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="pitch-vignette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <rect width={size.width} height={size.height} fill="url(#pitch-bg)" />
          <Stripes size={size} />
          <Lines size={size} />
          {/* a soft band of light drifting slowly across the field */}
          <rect className="pitch-sweep" x={-size.width * 0.35} y={0} width={size.width * 0.35} height={size.height} fill="url(#pitch-sweep)" />
          <ellipse className="flood" cx={size.width * 0.12} cy={-glow * 0.15} rx={glow} ry={glow * 0.75} fill="url(#pitch-flood)" />
          <ellipse className="flood" style={{ animationDelay: "-3s" }} cx={size.width * 0.88} cy={-glow * 0.15} rx={glow} ry={glow * 0.75} fill="url(#pitch-flood)" />
          <rect y={size.height * 0.55} width={size.width} height={size.height * 0.45} fill="url(#pitch-vignette)" />
          <path ref={trailRef} fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="0.1 8" strokeLinecap="round" style={{ opacity: 0 }} />
          <ellipse ref={shadowRef} rx={BALL * 1.2} ry={BALL * 0.35} fill="#000" style={{ opacity: 0 }} />
          <g ref={ballRef} style={{ opacity: 0 }}>
            {/* a football: brown leather, pointed ends, white stripes near the tips and white laces on top */}
            <g ref={spinRef}>
              <path d="M -11 0 Q -6 -7.2 0 -7.2 Q 6 -7.2 11 0 Q 6 7.2 0 7.2 Q -6 7.2 -11 0 Z" fill="#8a4a22" stroke="#5c2f14" strokeWidth="1" />
              <path d="M -7.2 -4.6 Q -6.4 0 -7.2 4.6 M 7.2 -4.6 Q 6.4 0 7.2 4.6" stroke="#ffffff" strokeWidth="1.3" fill="none" strokeLinecap="round" />
              <path d="M -3.6 0 H 3.6 M -2.4 -1.4 V 1.4 M -0.8 -1.4 V 1.4 M 0.8 -1.4 V 1.4 M 2.4 -1.4 V 1.4" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      ) : null}
    </div>
  );
}
