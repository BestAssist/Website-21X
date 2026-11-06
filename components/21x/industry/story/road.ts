/** The Mortgage & Home road on desktop: a gentle dotted wave across the section, with the four milestones on it. */
export const ROAD = { width: 1168, height: 560, mid: 280, amp: 22, wave: 620 };
export const STOPS = [0.1, 0.35, 0.6, 0.82];
export const roadY = (x: number) => ROAD.mid + ROAD.amp * Math.sin((2 * Math.PI * x) / ROAD.wave);
export const ROAD_PATH = Array.from({ length: 118 }, (_, i) => {
  const x = (i / 117) * ROAD.width;
  return `${i ? "L" : "M"} ${x.toFixed(1)} ${roadY(x).toFixed(1)}`;
}).join(" ");
