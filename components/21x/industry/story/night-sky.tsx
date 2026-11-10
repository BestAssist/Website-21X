"use client";

import { useEffect, useState } from "react";

/**
 * The sky in each drawn Mortgage background (desktop, tablet and phone), in that drawing's own units, so the twinkles
 * land in the window's sky and never on the buildings. The layer uses the same crop as the background image.
 */
const SKIES = [
  { className: "hidden lg:block", width: 1440, height: 1000, x: [142, 1298], y: [60, 340], count: 14, size: 8 },
  { className: "hidden md:block lg:hidden", width: 768, height: 900, x: [82, 686], y: [60, 290], count: 9, size: 7 },
  { className: "md:hidden", width: 390, height: 1420, x: [50, 340], y: [40, 520], count: 8, size: 5 },
] as const;

type Sky = (typeof SKIES)[number];
type Star = { x: number; y: number; sparkle: boolean; duration: number; delay: number };

const between = ([low, high]: readonly [number, number]) => low + Math.random() * (high - low);
const newStar = (sky: Sky, delay = 0): Star => ({
  x: between(sky.x),
  y: between(sky.y),
  sparkle: Math.random() < 0.4,
  duration: 3 + Math.random() * 3,
  delay,
});

function SkyLayer({ sky }: { sky: Sky }) {
  // Positions are random, so they are only picked in the browser (the server renders an empty sky).
  const [stars, setStars] = useState<Star[]>([]);
  useEffect(() => {
    setStars(Array.from({ length: sky.count }, () => newStar(sky, -Math.random() * 6)));
  }, [sky]);

  /** After each twinkle the star moves somewhere else in the sky. */
  const move = (index: number) => setStars((current) => current.map((star, i) => (i === index ? { ...newStar(sky), duration: star.duration } : star)));

  const k = sky.size;
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${sky.width} ${sky.height}`}
      preserveAspectRatio="xMidYMin slice"
      className={`absolute inset-0 size-full ${sky.className}`}
    >
      {stars.map((star, index) => (
        <g key={index} transform={`translate(${star.x.toFixed(1)} ${star.y.toFixed(1)})`}>
          {star.sparkle ? (
            <path
              className="sky-twinkle"
              style={{ animationDuration: `${star.duration}s`, animationDelay: `${star.delay}s` }}
              onAnimationIteration={() => move(index)}
              d={`M 0 ${-k} Q 0 0 ${k} 0 Q 0 0 0 ${k} Q 0 0 ${-k} 0 Q 0 0 0 ${-k} Z`}
              fill="#fff"
              fillOpacity="0.75"
            />
          ) : (
            <circle
              className="sky-twinkle"
              style={{ animationDuration: `${star.duration}s`, animationDelay: `${star.delay}s` }}
              onAnimationIteration={() => move(index)}
              r={k / 4.5}
              fill="#fff"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Mortgage: stars that twinkle at random spots in the night sky, each moving somewhere new after it fades. */
export function NightSky() {
  return (
    <>
      {SKIES.map((sky) => (
        <SkyLayer key={sky.width} sky={sky} />
      ))}
    </>
  );
}
