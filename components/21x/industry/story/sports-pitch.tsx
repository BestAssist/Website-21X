"use client";

import { useEffect, useRef, useState } from "react";

/** A football pitch is 105 × 68 m; the drawing stretches it to the section so the whole field always shows. */
const LENGTH = 105;
const WIDTH = 68;

/** One pass takes this long; the ball goes penalty spot → stub 1 → 2 → 3 → 4 → into the far goal, then rests. */
const LEG_MS = 2300;
const LEGS = 5;
const REST_MS = 1400;
const CYCLE_MS = LEGS * LEG_MS + REST_MS;
/** How wide the lift is around the moment a stub receives the ball. */
const SWELL_MS = 650;
const BALL = 7;

type Size = { width: number; height: number };
type Point = [number, number];

/** Pitch geometry for a given size: margins, orientation (upright on phones) and a metre → pixel mapping. */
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
  return { vertical, P, sx, sy, px, py, r: 9.15 * Math.min(sx, sy) * 1.15, stroke: W < 500 ? 1.5 : 2 };
}

function Lines({ size }: { size: Size }) {
  const { P, sx, r, vertical, stroke } = geometry(size);
  const line = { stroke: "#ffffff", strokeOpacity: 0.13, strokeWidth: stroke, fill: "none" } as const;
  const rect = (u0: number, v0: number, u1: number, v1: number, key: string) => {
    const [a, b] = P(u0, v0);
    const [c, d] = P(u1, v1);
    return <rect key={key} x={Math.min(a, c)} y={Math.min(b, d)} width={Math.abs(c - a)} height={Math.abs(d - b)} {...line} />;
  };
  const dot = (u: number, v: number, key: string) => {
    const [a, b] = P(u, v);
    return <circle key={key} cx={a} cy={b} r={stroke * 1.8} fill="#ffffff" fillOpacity={0.18} />;
  };
  const [cx, cy] = P(52.5, 34);
  const [h0x, h0y] = P(52.5, 0);
  const [h1x, h1y] = P(52.5, WIDTH);
  const ends = [0, 1].map((end) => {
    const g = (u: number) => (end ? LENGTH - u : u);
    const [spotX, spotY] = P(g(11), 34);
    const edge = (16.5 - 11) * sx;
    let arc = null;
    if (edge < r) {
      const h = Math.sqrt(r * r - edge * edge);
      const dir = end ? -1 : 1;
      const [a, b, c, d] = vertical
        ? [spotX - h, spotY + dir * edge, spotX + h, spotY + dir * edge]
        : [spotX + dir * edge, spotY - h, spotX + dir * edge, spotY + h];
      const sweep = vertical ? (end ? 1 : 0) : end ? 0 : 1;
      arc = <path d={`M ${a} ${b} A ${r} ${r} 0 0 ${sweep} ${c} ${d}`} {...line} />;
    }
    return (
      <g key={end}>
        {rect(g(0), 34 - 20.16, g(16.5), 34 + 20.16, "box")}
        {rect(g(0), 34 - 9.16, g(5.5), 34 + 9.16, "six")}
        {dot(g(11), 34, "spot")}
        {arc}
      </g>
    );
  });
  return (
    <g>
      {rect(0, 0, LENGTH, WIDTH, "pitch")}
      <line x1={h0x} y1={h0y} x2={h1x} y2={h1y} {...line} />
      <circle cx={cx} cy={cy} r={r} {...line} />
      {dot(52.5, 34, "centre")}
      {ends}
    </g>
  );
}

/** Mowing stripes across the pitch's length, like the drawn backgrounds of the other industries. */
function Stripes({ size }: { size: Size }) {
  const { vertical } = geometry(size);
  const n = 14;
  return (
    <g>
      {Array.from({ length: n / 2 }, (_, i) =>
        vertical ? (
          <rect key={i} x={0} y={(2 * i * size.height) / n} width={size.width} height={size.height / n} fill="#fff" fillOpacity={0.028} />
        ) : (
          <rect key={i} x={(2 * i * size.width) / n} y={0} width={size.width / n} height={size.height} fill="#fff" fillOpacity={0.028} />
        ),
      )}
    </g>
  );
}

const easeOut = (u: number) => 1 - (1 - u) ** 2.2;

/**
 * Sports: the pitch drawn live at the section's size, with breathing floodlights and a slow light sweep. On desktop a
 * ball is passed from stub to stub (lofted under the row) and finishes in the far goal; each stub lifts as it receives
 * the ball. On tablet and phone the stubs lift in the same rhythm without the ball.
 */
export function SportsPitch() {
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
    /** The route in this layer's pixels: penalty spot, just under each stub, then the far goal. */
    const route = (): Point[] => {
      const players = stubs().map((stub): Point => {
        const [x, y] = within(stub);
        return [x + stub.offsetWidth / 2, y + stub.offsetHeight + 34];
      });
      return [P(11, 34), ...players, P(LENGTH + 1, 34)];
    };
    let points = route();

    let frame = 0;
    let spin = 0;
    let last: Point | null = null;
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
        // a lofted pass: the ball arcs a little below the straight line between the two players
        const c: Point = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 24];
        const x = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0];
        const y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1];
        if (last) spin += (Math.hypot(x - last[0], y - last[1]) / BALL) * (180 / Math.PI) * Math.sign(x - last[0] || 1);
        last = resting ? null : [x, y];
        const fadeIn = Math.min(1, ms / 300);
        const fadeOut = index === LEGS - 1 ? Math.max(0, 1 - Math.max(0, u - 0.75) / 0.25) : 1;
        const opacity = desktop.matches && !resting ? fadeIn * fadeOut : 0;
        ball.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        ball.style.opacity = String(opacity);
        spinRef.current?.setAttribute("transform", `rotate(${spin.toFixed(1)})`);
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
          <ellipse ref={shadowRef} rx={BALL * 0.9} ry={BALL * 0.3} fill="#000" style={{ opacity: 0 }} />
          <g ref={ballRef} style={{ opacity: 0 }}>
            <g ref={spinRef}>
              <circle r={BALL} fill="#ffffff" stroke="#0c3d2b" strokeOpacity="0.35" strokeWidth="1" />
              <path d="M 0 -2.6 L 2.5 -0.8 L 1.5 2.1 L -1.5 2.1 L -2.5 -0.8 Z" fill="#0c3d2b" />
              <path d="M 0 -2.6 V -7 M 2.5 -0.8 L 6.6 -2.2 M 1.5 2.1 L 4 5.7 M -1.5 2.1 L -4 5.7 M -2.5 -0.8 L -6.6 -2.2" stroke="#0c3d2b" strokeWidth="1" />
            </g>
          </g>
        </svg>
      ) : null}
    </div>
  );
}
