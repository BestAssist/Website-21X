"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { StoryCard } from "@/data/home-21x";
import { useInView } from "../reveal";

/**
 * A customer story card drawn live (real text and icons) at its design size of 420 × 480,
 * scaled to fit. Each card plays a 7 s loop while on screen; the loop ends where it began,
 * so the content fades over into the next round without a cut. Reduced motion shows one still moment.
 */
const W = 420;
const H = 480;
const LOOP_S = 7;
const STILL_S = 5.3;

const C = {
  navy: "#1C2541",
  muted: "#69758A",
  line: "#E5E9F0",
  green: "#019B49",
  pale: "#E9F5ED",
  white: "#FFFFFF",
  soft: "#EEF1F5",
  avatar: "#DCE3EC",
  link: "#C3CBD8",
};

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (p: number) => {
  const x = clamp(p);
  return x * x * (3 - 2 * x);
};
const ramp = (t: number, start: number, length = 0.45) => smooth((t - start) / length);
const blend = (a: string, b: string, p: number) =>
  "#" +
  [1, 3, 5]
    .map((i) => {
      const from = parseInt(a.slice(i, i + 2), 16);
      const to = parseInt(b.slice(i, i + 2), 16);
      return Math.round(from + (to - from) * p)
        .toString(16)
        .padStart(2, "0");
    })
    .join("");

/* ---------- drawing helpers (design px) ---------- */

function Box({ x, y, w, h, r, fill, style }: { x: number; y: number; w: number; h: number; r: number; fill: string; style?: CSSProperties }) {
  return <span className="absolute" style={{ left: x, top: y, width: w, height: h, borderRadius: r, background: fill, ...style }} />;
}

function Text({
  x,
  y,
  size,
  weight = 400,
  color = C.navy,
  center = false,
  children,
}: {
  x: number;
  y: number;
  size: number;
  weight?: number;
  color?: string;
  center?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className="absolute whitespace-nowrap"
      style={{
        left: x,
        top: y,
        fontSize: size,
        lineHeight: 1.15,
        fontWeight: weight,
        color,
        letterSpacing: "-0.01em",
        transform: center ? "translateX(-50%)" : undefined,
      }}
    >
      {children}
    </span>
  );
}

function Rule({ x, y, w, h = 1, color = C.line }: { x: number; y: number; w: number; h?: number; color?: string }) {
  return <span className="absolute rounded-full" style={{ left: x, top: y, width: w, height: h, background: color }} />;
}

type IconKind = "voice" | "text" | "email" | "calendar";

const ICON_PATHS: Record<IconKind, ReactNode> = {
  voice: <path d="M6 3l4 5-3 3c2 4 3 5 7 6l3-3 5 4-2 4C9 23 0 12 2 5z" />,
  text: (
    <>
      <path d="M7 18l-4 3V6q0-3 3-3h13q2 0 2 3v9q0 3-3 3z" />
      <path d="M7 8h10M7 12h7" />
    </>
  ),
  email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="M3 6l9 7 9-7" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M3 10h18M8 1v6M16 1v6" />
      <rect x="7" y="14" width="4" height="4" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
};

function Icon({ kind, x, y, size, color = C.navy }: { kind: IconKind; x: number; y: number; size: number; color?: string }) {
  return (
    <svg
      className="absolute overflow-visible"
      style={{ left: x, top: y, width: size, height: size, color }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICON_PATHS[kind]}
    </svg>
  );
}

/** A check mark that draws itself as `progress` goes from 0 to 1. */
function Check({ x, y, size, color, progress }: { x: number; y: number; size: number; color: string; progress: number }) {
  return (
    <svg className="absolute overflow-visible" style={{ left: x, top: y, width: size, height: size }} viewBox="0 0 1 1" fill="none" aria-hidden>
      <path
        d="M.14 .5L.4 .76L.86 .22"
        pathLength={1}
        stroke={color}
        strokeWidth={0.105}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1 1"
        strokeDashoffset={1 - progress}
      />
    </svg>
  );
}

/** Fades in while rising 10 px into place. */
function Pop({ amount, x, y, children }: { amount: number; x: number; y: number; children: ReactNode }) {
  if (amount < 0.001) return null;
  return (
    <span className="absolute" style={{ left: x, top: y + (1 - amount) * 10, opacity: amount }}>
      {children}
    </span>
  );
}

function Fade({ amount, children }: { amount: number; children: ReactNode }) {
  if (amount < 0.001) return null;
  return (
    <span className="absolute inset-0" style={{ opacity: amount }}>
      {children}
    </span>
  );
}

function Avatar({ letter, x, y, size }: { letter: string; x: number; y: number; size: number }) {
  return (
    <>
      <Box x={x} y={y} w={size} h={size} r={10} fill={C.avatar} />
      <Text x={x + size / 2} y={y + size * 0.23} size={size * 0.43} weight={600} center>
        {letter}
      </Text>
    </>
  );
}

function Typing({ x, y, now }: { x: number; y: number; now: number }) {
  return (
    <>
      {Array.from({ length: 25 }, (_, k) => {
        const height = 6 + 24 * (0.25 + 0.75 * Math.sin((Math.PI * (k + 1)) / 26)) * (0.25 + 0.75 * ((Math.sin(now * 5 + k * 0.9) + 1) / 2));
        return <Box key={k} x={x + (k * 288) / 25} y={y - height / 2} w={4} h={height} r={2} fill={C.green} />;
      })}
    </>
  );
}

/* ---------- the four stories ---------- */

function InstantResponse({ now }: { now: number }) {
  const seconds = String(Math.min(59, Math.max(0, 4 + Math.floor(now * 3)))).padStart(2, "0");
  return (
    <>
      <Box x={42} y={143} w={34} h={34} r={10} fill={C.pale} />
      <Icon kind="voice" x={50} y={151} size={18} color={C.green} />
      <Text x={88} y={140} size={20} weight={600}>
        James
      </Text>
      <Text x={88} y={164} size={14} color={C.muted}>
        Voice call · 0:{seconds}
      </Text>
      <Box x={320} y={148} w={58} h={26} r={13} fill={C.pale} />
      <Text x={349} y={153} size={14} weight={600} color={C.green} center>
        Live
      </Text>
      <Rule x={42} y={192} w={336} />
      <Typing x={62} y={226} now={now} />
      <Pop amount={ramp(now, 0.35, 0.45)} x={42} y={258}>
        <Text x={0} y={0} size={12} weight={600} color={C.muted}>
          JAMES
        </Text>
        <Text x={0} y={18} size={19}>
          “Can we talk this morning?”
        </Text>
      </Pop>
      <Pop amount={ramp(now, 1.5, 0.5)} x={42} y={312}>
        <Box x={0} y={0} w={336} h={60} r={14} fill={C.pale} />
        <Text x={16} y={10} size={12} weight={700} color={C.green}>
          21X
        </Text>
        <Text x={16} y={28} size={19} weight={500}>
          “Hi James. Happy to help.”
        </Text>
        <Check x={296} y={18} size={24} color={C.green} progress={ramp(now, 1.9, 0.4)} />
      </Pop>
    </>
  );
}

const CHANNELS: { label: string; icon: IconKind }[] = [
  { label: "Voice", icon: "voice" },
  { label: "Text", icon: "text" },
  { label: "Email", icon: "email" },
];

function ConnectedChannels({ now }: { now: number }) {
  const voice = ramp(now, 0.8, 0.45);
  const email = ramp(now, 2.6, 0.45);
  const active = [voice * (1 - email), 1 - voice, email];
  return (
    <>
      {CHANNELS.map((channel, n) => {
        const x = 42 + n * 113;
        const ink = blend(C.muted, C.white, active[n]);
        return (
          <span key={channel.label}>
            <Box x={x} y={146} w={106} h={39} r={10} fill={blend("#F2F4F8", C.navy, active[n])} />
            <Icon kind={channel.icon} x={x + 10} y={157} size={18} color={ink} />
            <Text x={x + 36} y={157} size={17} weight={500} color={ink}>
              {channel.label}
            </Text>
          </span>
        );
      })}
      <Box x={42} y={207} w={336} h={63} r={13} fill={C.soft} />
      <Avatar letter="J" x={54} y={220} size={34} />
      <Text x={101} y={215} size={20} weight={600}>
        James
      </Text>
      <Text x={101} y={241} size={16} color={C.muted}>
        Prefers mornings
      </Text>
      <Box x={42} y={290} w={336} h={76} r={13} fill="#F7F9FC" />
      <Fade amount={active[1]}>
        <Icon kind="text" x={57} y={314} size={22} />
        <Text x={93} y={315} size={20}>
          Morning works best.
        </Text>
      </Fade>
      <Fade amount={active[0]}>
        <Typing x={62} y={314} now={now} />
        <Text x={210} y={341} size={16} weight={500} color={C.muted} center>
          Picking up the conversation
        </Text>
      </Fade>
      <Fade amount={active[2]}>
        <Icon kind="email" x={58} y={306} size={20} />
        <Text x={90} y={307} size={16} weight={500} color={C.muted}>
          To James
        </Text>
        <Text x={59} y={337} size={21} weight={500}>
          Let’s find a time.
        </Text>
      </Fade>
    </>
  );
}

function WarmHandoff({ now }: { now: number }) {
  return (
    <>
      <Box x={42} y={146} w={336} h={73} r={13} fill={C.soft} />
      <Avatar letter="J" x={54} y={162} size={36} />
      <Text x={103} y={158} size={21} weight={600}>
        James
      </Text>
      <Text x={103} y={187} size={16} color={C.muted}>
        Home loan · This month
      </Text>
      <Pop amount={ramp(now, 0.45, 0.4)} x={42} y={235}>
        <Box x={0} y={0} w={336} h={40} r={11} fill="#F3F6FB" />
        <Icon kind="voice" x={13} y={11} size={17} color={C.muted} />
        <Text x={40} y={12} size={17} color={C.muted}>
          Live call transfer · Mornings
        </Text>
      </Pop>
      <Fade amount={ramp(now, 0.85, 0.7)}>
        <Rule x={209} y={277} w={2} h={17} color={C.link} />
      </Fade>
      <Pop amount={ramp(now, 1.35, 0.55)} x={42} y={292}>
        <Box x={0} y={0} w={336} h={76} r={13} fill={C.soft} />
        <Avatar letter="A" x={12} y={17} size={37} />
        <Text x={62} y={14} size={20} weight={600}>
          Alex · Loan officer
        </Text>
        <Text x={62} y={43} size={17} color={C.muted}>
          Joins with full context.
        </Text>
        <Check x={296} y={28} size={22} color={C.green} progress={ramp(now, 1.8, 0.4)} />
      </Pop>
    </>
  );
}

function EasyBooking({ now }: { now: number }) {
  const selected = ramp(now, 0.9, 0.4);
  const booked = ramp(now, 1.85, 0.55);
  return (
    <>
      <Fade amount={1 - booked}>
        <Text x={42} y={149} size={21} weight={600}>
          James + Alex
        </Text>
        <Icon kind="calendar" x={352} y={149} size={23} />
        <Rule x={42} y={186} w={336} />
        <Box x={42} y={207} w={159} h={51} r={12} fill={blend("#F3F5F9", C.green, selected)} />
        <Text x={121.5} y={223} size={21} weight={600} color={blend(C.navy, C.white, selected)} center>
          9:30 AM
        </Text>
        <Box x={219} y={207} w={159} h={51} r={12} fill="#F3F5F9" />
        <Text x={298.5} y={223} size={21} weight={500} color={C.muted} center>
          10:00 AM
        </Text>
        <Text x={42} y={282} size={18} color={C.muted}>
          A time that works for James.
        </Text>
        <Box x={42} y={324} w={336} h={44} r={12} fill={C.green} />
        <Text x={210} y={337} size={19} weight={600} color={C.white} center>
          Confirm appointment
        </Text>
      </Fade>
      <Pop amount={booked} x={42} y={146}>
        <Box x={0} y={0} w={336} h={222} r={16} fill={C.pale} />
        <Box x={18} y={18} w={43} h={43} r={12} fill={C.green} />
        <Check x={26} y={26} size={27} color={C.white} progress={ramp(now, 2.05, 0.35)} />
        <Text x={18} y={76} size={26} weight={600}>
          You’re booked, James.
        </Text>
        <Icon kind="email" x={19} y={120} size={17} color={C.muted} />
        <Text x={44} y={120} size={16} color={C.muted}>
          Calendar invite sent by email
        </Text>
        <Box x={18} y={165} w={300} h={39} r={10} fill={C.white} />
        <Icon kind="calendar" x={29} y={175} size={18} />
        <Text x={58} y={174} size={20} weight={500}>
          9:30 AM · With Alex
        </Text>
      </Pop>
    </>
  );
}

const STORIES = [InstantResponse, ConnectedChannels, WarmHandoff, EasyBooking];

/** Loop time in seconds, advancing only while `running`. */
function useLoopTime(running: boolean) {
  const [time, setTime] = useState(0);
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const step = Math.min(0.1, (now - last) / 1000);
      last = now;
      setTime((t) => (t + step) % LOOP_S);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  return time;
}

/** Scales the 420 × 480 card to the width it is given. */
function useCardScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(300 / W);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / W));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, scale] as const;
}

export default function StoryCardLive({ card, index }: { card: StoryCard; index: number }) {
  const [viewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.33 });
  const [sizeRef, scale] = useCardScale();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const time = useLoopTime(inView && !reduced);
  const Story = STORIES[index];
  // One element is both watched for visibility and measured for size; a stable ref keeps it attached once.
  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      viewRef.current = node;
      sizeRef.current = node;
    },
    [viewRef, sizeRef],
  );

  // The card stays still; only its content fades out with a slight lift while the opening content fades in.
  const t = reduced ? STILL_S : time;
  const out = t > 6 ? 1 - ramp(t, 6, 0.7) : 1;
  const next = t > 6.3 ? ramp(t, 6.3, 0.7) : 0;

  return (
    <div
      ref={setRefs}
      role="img"
      aria-label={card.description}
      className="card-wave relative aspect-[420/480] w-full overflow-hidden rounded-[17px]"
      style={{ animationDelay: `${index * 0.7}s` }}
    >
      <div aria-hidden className="absolute top-0 left-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
        <Box x={0} y={0} w={W} h={H} r={26} fill={card.color} />
        <span className="absolute" style={{ left: 27, top: 28, fontSize: 27, lineHeight: "33px", fontWeight: 600, color: C.white, letterSpacing: "-0.01em" }}>
          {card.title[0]}
          <br />
          {card.title[1]}
        </span>
        <Box x={22} y={126} w={376} h={263} r={20} fill={C.white} />
        <span className="absolute" style={{ left: 28, top: 417, fontSize: 19, lineHeight: "24px", color: "#E4E7EC" }}>
          {card.body[0]}
          <br />
          {card.body[1]}
        </span>

        <span className="absolute inset-0" style={{ opacity: out, transform: `translateY(${-(1 - out) * 10}px)` }}>
          <Story now={t} />
        </span>
        {next > 0.001 ? (
          <span className="absolute inset-0" style={{ opacity: next, transform: `translateY(${(1 - next) * 10}px)` }}>
            <Story now={t - LOOP_S} />
          </span>
        ) : null}
      </div>
    </div>
  );
}
