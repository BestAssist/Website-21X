"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PRODUCT_DEMO, PRODUCT_SECTION, type DemoActivity, type DemoScenario } from "@/data/home-21x";
import { useInView } from "../reveal";

/** The stage is drawn at the design size and scaled to fit, like the Figma frame on every screen size. */
const STAGE_W = 1168;
const STAGE_H = 497;

/** Pacing of the example conversations (slow enough to read every message). */
const FIRST_MESSAGE_MS = 1000;
const READ_MS = 2600;
const TYPING_MS = 1800;
const OUTCOME_MS = 1400;
const NEXT_SCENARIO_MS = 4200;
const LIVE_TICK_MS = 2600;
const TAB_MS = 12000;

const SCENARIOS: readonly DemoScenario[] = PRODUCT_DEMO.scenarios;
const BAR_COUNT = 22;
const LINE_POINTS = 25;

type Stats = { enrolled: number; answered: number; calls: number; transfers: number; appointments: number; qualified: number };
type Activity = DemoActivity & { id: number };

/** Calm starting values; live changes are added on the client only. */
const START_BARS = Array.from({ length: BAR_COUNT }, (_, i) => Math.round(28 + Math.abs(Math.sin(i * 1.7)) * 52 + (i % 5 === 2 ? 18 : 0)));
const START_LINE = Array.from({ length: LINE_POINTS }, (_, i) => Math.round(52 + Math.sin(i / 2.4) * 14 + Math.sin(i / 1.1) * 6 + i * 0.6));

function useStageScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / STAGE_W));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, scale] as const;
}

/** Plays each conversation on the lead card, then adds its outcome to the dashboard and the pipeline. */
function useDemo(active: boolean) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [stats, setStats] = useState<Stats>({ ...PRODUCT_DEMO.stats });
  const [changed, setChanged] = useState<keyof Stats | null>(null);
  const [activity, setActivity] = useState<Activity[]>(() => PRODUCT_DEMO.activity.map((item, id) => ({ ...item, id })));
  const [pipeline, setPipeline] = useState<number[]>(() => PRODUCT_DEMO.pipeline.map((stage) => stage.height));
  const [lifted, setLifted] = useState<number | null>(null);
  const [bars, setBars] = useState(START_BARS);
  const [line, setLine] = useState({ tick: 0, values: START_LINE });
  const [tokens, setTokens] = useState(416);

  const scenario = SCENARIOS[scenarioIndex];

  useEffect(() => {
    if (!active) return;
    let timer: number;
    if (done) {
      timer = window.setTimeout(() => {
        setScenarioIndex((index) => (index + 1) % SCENARIOS.length);
        setStep(0);
        setDone(false);
        setChanged(null);
        setLifted(null);
      }, NEXT_SCENARIO_MS);
    } else if (step < scenario.messages.length) {
      const next = scenario.messages[step];
      const wait = step === 0 ? FIRST_MESSAGE_MS : READ_MS;
      if (next.from === "ai" && !typing) timer = window.setTimeout(() => setTyping(true), wait);
      else if (next.from === "ai") {
        timer = window.setTimeout(() => {
          setTyping(false);
          setStep((value) => value + 1);
        }, TYPING_MS);
      } else timer = window.setTimeout(() => setStep((value) => value + 1), wait);
    } else {
      timer = window.setTimeout(() => {
        const { kind, title, detail } = scenario.outcome;
        const key: keyof Stats = kind === "appointment" ? "appointments" : kind === "transfer" ? "transfers" : "qualified";
        const tone: DemoActivity["tone"] = kind === "appointment" ? "amber" : kind === "transfer" ? "blue" : "green";
        setStats((prev) => ({ ...prev, [key]: prev[key] + 1 }));
        setChanged(key);
        setActivity((prev) =>
          [
            { id: Date.now(), name: scenario.lead.name, status: title, tone, text: detail, ago: "Just now" },
            ...prev.map((item) => (item.ago === "Just now" ? { ...item, ago: "2m ago" } : item)),
          ].slice(0, 6),
        );
        const stage = kind === "appointment" ? 3 : kind === "transfer" ? 4 : 2;
        setPipeline((prev) => prev.map((height, index) => (index === stage ? Math.min(132, height + 14) : height)));
        setLifted(stage);
        setDone(true);
      }, OUTCOME_MS);
    }
    return () => window.clearTimeout(timer);
  }, [active, done, step, typing, scenario]);

  // Live numbers between conversations: new leads and calls, moving bars, the chart flowing on.
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      const roll = Math.random();
      setStats((prev) => ({
        ...prev,
        enrolled: prev.enrolled + (roll < 0.35 ? 1 : 0),
        calls: prev.calls + (roll > 0.5 ? 1 : 0),
        answered: prev.answered + (roll > 0.7 ? 1 : 0),
      }));
      setTokens((value) => value + 6 + Math.floor(Math.random() * 18));
      setBars((prev) => [...prev.slice(1), Math.round(24 + Math.random() * 70)]);
      setLine((prev) => {
        const last = prev.values[prev.values.length - 1];
        const next = Math.max(30, Math.min(92, last + Math.round((Math.random() - 0.45) * 16)));
        return { tick: prev.tick + 1, values: [...prev.values.slice(1), next] };
      });
      setPipeline((prev) =>
        prev.map((height, index) => {
          const base = PRODUCT_DEMO.pipeline[index].height;
          return Math.max(base - 14, Math.min(base + 18, height + Math.round((Math.random() - 0.5) * 10)));
        }),
      );
    }, LIVE_TICK_MS);
    return () => window.clearInterval(timer);
  }, [active]);

  return { scenario, step, typing, done, stats, changed, activity, pipeline, lifted, bars, line, tokens };
}

type Demo = ReturnType<typeof useDemo>;

/* ---------- Icons (stroke icons in the style of the design) ---------- */

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={d} />
    </svg>
  );
}

const ICON = {
  sidebar: "M4 5h16v14H4zM9 5v14",
  home: "M4 11 12 4l8 7v8h-5v-5H9v5H4z",
  users: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8a6 6 0 0 1 12 0m1-8a3 3 0 1 0 0-6m2 14a6 6 0 0 0-3-5",
  megaphone: "M4 10v4h3l6 4V6L7 10H4Zm13-1a4 4 0 0 1 0 6",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7-3 2-1-2-4-2 1-2-2V4H9v2L7 7 5 6l-2 4 2 1v2l-2 1 2 4 2-1 2 2v2h6v-2l2-2 2 1 2-4-2-1z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4",
  plus: "M12 8v8m-4-4h8M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  spark: "M12 3v18M3 12h18M6 6l12 12M18 6 6 18",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z",
  transfer: "M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
  calendar: "M5 6h14v13H5zM5 10h14M9 4v4m6-4v4",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-4-9 3 3 5-5",
  chat: "M5 5h14v10H9l-4 4V5Z",
  mail: "M3 6h18v12H3zM3 6l9 7 9-7",
  chevron: "m6 9 6 6 6-6",
};

const TONE_TEXT: Record<DemoActivity["tone"], string> = {
  blue: "text-[#2f6bed]",
  green: "text-[#16a34a]",
  red: "text-[#e5484d]",
  amber: "text-[#e2a23b]",
};

const TONE_ICON: Record<DemoActivity["tone"], string> = {
  blue: ICON.phone,
  green: ICON.check,
  red: ICON.phone,
  amber: ICON.calendar,
};

const TAG_TONE = {
  purple: "bg-[#dcccfb] text-[#3d1f7a]",
  blue: "bg-[#d6e4fd] text-[#1d3f8a]",
  green: "bg-[#d3f0de] text-[#0b5a2e]",
};

/* ---------- Dashboard (center) ---------- */

const PANEL_TITLES = ["Token usage", "Conversations and outcomes", "CRM sync", "Conversation tracking"];

function Kpi({ icon, label, value, sub, fresh }: { icon: string; label: string; value: number; sub: string; fresh: boolean }) {
  return (
    <div
      className={cn(
        "flex h-[66px] flex-col rounded-[9px] border border-[#e6e8ee] bg-white px-[9px] py-[8px] transition-colors duration-1000",
        fresh && "border-[#9fd8b5] bg-[#f2fbf6]",
      )}
    >
      <p className="flex items-center gap-[4px] text-[7.5px] font-semibold text-[#1d2438]">
        <Icon d={icon} className="size-[9px] text-[#2f6bed]" />
        {label}
      </p>
      <p key={value} className="demo-pop mt-[5px] text-[13px] leading-none font-semibold text-[#1d2438]">
        {value}
      </p>
      <p className="mt-auto text-[6.5px] text-[#667085]">{sub}</p>
    </div>
  );
}

function TokenBars({ demo }: { demo: Demo }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-end gap-[8px] text-[6.5px] text-[#667085]">
        {["Total", "SMS", "Email", "Call"].map((label, index) => (
          <span key={label} className="flex items-center gap-[3px]">
            <span className="size-[4px] rounded-full" style={{ backgroundColor: ["#bcd3f8", "#8db4f2", "#5e93ea", "#2f6bed"][index] }} />
            {label}
          </span>
        ))}
      </div>
      <div className="mt-[6px] flex flex-1 items-end gap-[5px] border-b border-[#eef0f4] bg-[repeating-linear-gradient(180deg,transparent_0,transparent_17px,#f1f2f5_17px,#f1f2f5_18px)] pl-[2px]">
        {demo.bars.map((height, index) => (
          <span
            key={index}
            className="bar-flow flex-1 rounded-t-[3px] bg-gradient-to-t from-[#cfe0fb] to-[#9ec0f5] transition-[height] duration-[1600ms] ease-out"
            style={{ height: `${height}%`, animationDuration: `${3 + ((index * 0.7) % 2.4)}s`, animationDelay: `${-index * 0.45}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function FlowingLine({ demo }: { demo: Demo }) {
  // The dashboard can appear twice on a page (desktop stage and phone window), so the gradient id is unique per copy.
  const gradientId = `demo-line-area-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const width = 300;
  const height = 110;
  const stepX = width / (LINE_POINTS - 2);
  const points = demo.line.values.map((value, i) => [i * stepX, height - (value / 100) * height] as const);
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const p3 = points[i + 2] ?? points[i + 1];
    d += ` C${(x1 + (x2 - p0[0]) / 6).toFixed(1)},${(y1 + (y2 - p0[1]) / 6).toFixed(1)} ${(x2 - (p3[0] - x1) / 6).toFixed(1)},${(y2 - (p3[1] - y1) / 6).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
  }
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="size-full overflow-hidden" aria-hidden>
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2f6bed" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2f6bed" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((y) => (
        <line key={y} x1="0" x2={width} y1={height * y} y2={height * y} stroke="#eef0f4" strokeDasharray="3 4" />
      ))}
      <g
        key={demo.line.tick}
        className="demo-chart-shift"
        style={{ ["--shift" as string]: `${-stepX}px`, animationDuration: `${LIVE_TICK_MS}ms` }}
      >
        <path d={`${d} L${width + stepX},${height} L0,${height} Z`} fill={`url(#${gradientId})`} />
        <path d={d} fill="none" stroke="#2f6bed" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

function SyncLog({ demo }: { demo: Demo }) {
  const { scenario, step, done } = demo;
  const lines = [
    `Contact ${scenario.lead.name} created from ${scenario.lead.source}`,
    step >= 1 ? `${scenario.channel} conversation logged` : null,
    step >= 3 ? "Notes and next step written to the CRM" : null,
    done ? `${scenario.outcome.title} ${scenario.outcome.detail}` : null,
  ].filter(Boolean) as string[];
  return (
    <ul className="flex flex-col gap-[7px]">
      {lines.map((text) => (
        <li key={text} className="demo-row flex items-center gap-[6px] text-[7.5px] text-[#475467]">
          <Icon d={ICON.check} className="size-[10px] shrink-0 text-[#16a34a]" />
          {text}
        </li>
      ))}
    </ul>
  );
}

function Timeline({ demo }: { demo: Demo }) {
  const { scenario, step } = demo;
  const first = scenario.lead.name.split(" ")[0];
  return (
    <ol className="flex flex-col gap-[7px]">
      {scenario.messages
        .slice(0, step)
        .slice(-4)
        .map((message) => (
          <li key={`${scenario.lead.name}-${message.text}`} className="demo-row flex gap-[6px]">
            <span className={cn("mt-[2px] size-[6px] shrink-0 rounded-full", message.from === "ai" ? "bg-[#009b49]" : "bg-[#2f6bed]")} />
            <p className="line-clamp-1 text-[7.5px] text-[#475467]">
              <span className="font-semibold text-[#1d2438]">{message.from === "ai" ? "21X AI" : first}:</span> {message.text}
            </p>
          </li>
        ))}
    </ol>
  );
}

const PANELS = [TokenBars, FlowingLine, SyncLog, Timeline];

function Dashboard({ demo, tab }: { demo: Demo; tab: number }) {
  const { stats, changed, activity, tokens } = demo;
  const Panel = PANELS[tab];
  return (
    <div className="absolute top-[41px] left-[186px] h-[470px] w-[797px] rounded-[30px] border border-[#e6e8ee] bg-white/55 p-[9px]">
      <div className="flex h-full overflow-hidden rounded-[22px] border border-[#e6e8ee] bg-white">
        <div className="flex w-[38px] shrink-0 flex-col items-center gap-[13px] border-r border-[#eef0f4] pt-[12px] text-[#475467]">
          <Icon d={ICON.sidebar} className="size-[11px]" />
          <span className="h-px w-full bg-[#eef0f4]" />
          {[ICON.home, ICON.users, ICON.megaphone, ICON.settings].map((d, index) => (
            <span
              key={d}
              className={cn(
                "flex size-[20px] items-center justify-center rounded-[6px] transition-[background-color,box-shadow] duration-700",
                index === tab && "bg-white shadow-[0_1px_4px_rgba(29,36,56,0.15)]",
              )}
            >
              <Icon d={d} className="size-[10px]" />
            </span>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col px-[14px] pt-[10px]">
          <div className="flex items-center justify-between">
            <span className="flex h-[20px] w-[130px] items-center gap-[5px] rounded-[7px] bg-[#f4f5f7] px-[7px] text-[8px] text-[#475467]">
              <Icon d={ICON.search} className="size-[9px]" />
              Search
              <span className="ml-auto rounded-[3px] bg-white px-[3px] text-[6px]">⌘K</span>
            </span>
            <span className="flex items-center gap-[4px] rounded-[7px] bg-[#2f6bed] px-[8px] py-[5px] text-[8px] font-medium text-white">
              <Icon d={ICON.plus} className="size-[9px]" />
              Create new lead
            </span>
          </div>
          <p key={tab} className="demo-fade-in mt-[10px] text-[14px] font-semibold text-[#101828]">
            {tab === 0 ? "Dashboard" : PRODUCT_SECTION.tabs[tab]}
          </p>
          <div className="mt-[8px] border-b border-[#eef0f4]">
            <span className="inline-block border-b-2 border-[#2f6bed] px-[4px] pb-[5px] text-[7.5px] font-medium text-[#1d2438]">
              This Billing Cycle
            </span>
          </div>

          <div className="mt-[11px] grid grid-cols-6 gap-[6px]">
            <Kpi icon={ICON.spark} label="Leads enrolled" value={stats.enrolled} sub="+25% vs yesterday" fresh={false} />
            <Kpi icon={ICON.phone} label="Answered" value={stats.answered} sub="Yes 28  ·  No 6" fresh={false} />
            <Kpi icon={ICON.phone} label="AI calls made" value={stats.calls} sub="+25% vs yesterday" fresh={false} />
            <Kpi icon={ICON.transfer} label="Live transfers" value={stats.transfers} sub="4 answered  ·  2 missed" fresh={changed === "transfers"} />
            <Kpi icon={ICON.calendar} label="Appointments set" value={stats.appointments} sub="+25% vs yesterday" fresh={changed === "appointments"} />
            <Kpi icon={ICON.check} label="Leads qualified" value={stats.qualified} sub="+25% vs yesterday" fresh={changed === "qualified"} />
          </div>

          <div className="mt-[8px] grid flex-1 grid-cols-2 gap-[6px]">
            <div className="flex flex-col gap-[6px]">
              <div className="rounded-[9px] border border-[#e6e8ee] px-[10px] py-[8px]">
                <p className="flex justify-between text-[8px] font-semibold text-[#1d2438]">
                  Growth <span className="font-medium underline">Manage plan</span>
                </p>
                <p className="mt-[7px] flex justify-between text-[7px] text-[#475467]">
                  <span>Billing interval: monthly · 22,500 tokens /month</span>
                  <span>
                    <span className="font-semibold text-[#1d2438]">{tokens.toLocaleString("en-US")}</span> /22,500 tokens
                  </span>
                </p>
                <span className="mt-[7px] block h-[6px] overflow-hidden rounded-full bg-[#eef0f4]">
                  <span
                    className="block h-full rounded-full bg-[#2f6bed] transition-[width] duration-[1600ms] ease-out"
                    style={{ width: `${Math.min(100, 22 + (tokens - 416) / 40)}%` }}
                  />
                </span>
              </div>
              <div className="flex h-[176px] flex-col rounded-[9px] border border-[#e6e8ee] px-[10px] py-[8px]">
                <p key={tab} className="demo-fade-in text-[8px] font-semibold text-[#1d2438]">
                  {PANEL_TITLES[tab]}
                </p>
                <div key={`panel-${tab}`} className="demo-view mt-[6px] min-h-0 flex-1">
                  <Panel demo={demo} />
                </div>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-[9px] border border-[#e6e8ee] px-[10px] py-[8px]">
              <p className="flex items-center justify-between text-[8px] font-semibold text-[#1d2438]">
                Recent activity
                <span className="flex items-center gap-[3px] rounded-[6px] border border-[#e6e8ee] px-[6px] py-[3px] text-[7px] font-medium">
                  Last 24h <Icon d={ICON.chevron} className="size-[7px]" />
                </span>
              </p>
              <ul className="mt-[4px] flex flex-col">
                {activity.map((item) => (
                  <li key={item.id} className="demo-row flex gap-[6px] border-b border-[#f1f2f5] py-[7px] last:border-0">
                    <Icon d={TONE_ICON[item.tone]} className={cn("mt-[1px] size-[9px] shrink-0", TONE_TEXT[item.tone])} />
                    <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                      <p className="flex justify-between text-[7.5px] font-semibold text-[#1d2438]">
                        {item.name}
                        <span className="font-normal text-[#667085]">{item.ago}</span>
                      </p>
                      <p className="truncate text-[7px] text-[#475467]">
                        <span className={TONE_TEXT[item.tone]}>{item.status}</span> {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Floating cards ---------- */

function FloatingCard({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={cn(
        "absolute rounded-[22px] border border-[#e6e8ee] bg-white/60 p-[7px] shadow-[0_30px_60px_-30px_rgba(29,36,56,0.35)]",
        className,
      )}
      style={style}
    >
      <div className="rounded-[15px] border border-[#e6e8ee] bg-white shadow-[0_8px_24px_-12px_rgba(29,36,56,0.25)]">{children}</div>
    </div>
  );
}

function LeadCard({ demo }: { demo: Demo }) {
  const { scenario, step, typing, done } = demo;
  const message = step > 0 ? scenario.messages[step - 1] : null;
  const first = scenario.lead.name.split(" ")[0];
  return (
    <FloatingCard className="demo-float top-[215px] left-[83px] w-[259px]">
      <div key={scenario.lead.name} className="demo-fade-in px-[12px] pt-[11px] pb-[12px]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10.5px] text-[#101828]">
              {scenario.lead.name} <span className="text-[#667085]">{step === 0 ? "Just now" : `${step}m ago`}</span>
            </p>
            <p className="mt-[3px] text-[10px] text-[#475467]">{scenario.lead.phone}</p>
          </div>
          <span className="flex size-[27px] items-center justify-center rounded-full bg-[#ececee] text-[9px] text-[#1d2438]">
            {scenario.lead.initials}
          </span>
        </div>
        <span className="my-[9px] block h-px bg-[#e6e8ee]" />
        <p className="flex items-center gap-[5px] text-[10px] text-[#475467]">
          <Icon d={ICON.calendar} className="size-[10px]" />
          Today · {scenario.channel === "Voice" ? "Live call" : scenario.channel}
        </p>
        <div className="mt-[6px] flex items-center justify-between text-[10px]">
          <p className="text-[#475467]">
            Enrolled via · <span className="text-[#101828]">{scenario.lead.source}</span>
          </p>
          <span className="flex gap-[7px] text-[#1d2438]">
            <Icon d={ICON.chat} className="size-[10px]" />
            <Icon d={ICON.mail} className="size-[10px]" />
          </span>
        </div>
        <span className={cn("mt-[7px] inline-block rounded-full px-[6px] py-[2px] text-[7px]", TAG_TONE[scenario.lead.tone])}>
          {scenario.lead.assistant}
        </span>
        <span className="my-[9px] block h-px bg-[#e6e8ee]" />

        <div className="flex h-[64px] flex-col">
          {done ? (
            <>
              <p className="demo-fade-in flex items-center gap-[5px] text-[9.5px] font-semibold text-[#00733a]">
                <Icon d={ICON.check} className="size-[11px]" />
                {scenario.outcome.title}
              </p>
              <p className="demo-fade-in mt-[3px] text-[9.5px] leading-[13px] text-[#475467]">{scenario.outcome.detail}</p>
            </>
          ) : typing ? (
            <>
              <p className="demo-fade-in text-[7px] font-semibold text-[#009b49]">21X AI agent is typing</p>
              <span className="mt-[6px] flex gap-[3px]" aria-hidden>
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="demo-typing size-[4px] rounded-full bg-[#98a2b3]" style={{ animationDelay: `${dot * 0.18}s` }} />
                ))}
              </span>
            </>
          ) : message ? (
            <div key={step} className="demo-fade-in">
              <p className="text-[7px] font-semibold" style={{ color: message.from === "ai" ? "#009b49" : "#667085" }}>
                {message.from === "ai" ? "21X AI agent" : first}
              </p>
              <p className="mt-[3px] line-clamp-3 text-[10px] leading-[13px] text-[#475467]">{message.text}</p>
            </div>
          ) : null}
        </div>
      </div>
    </FloatingCard>
  );
}

function PipelineCard({ demo }: { demo: Demo }) {
  return (
    <FloatingCard className="demo-float top-[130px] left-[788px] w-[303px]" style={{ animationDelay: "-3s", animationDuration: "9s" }}>
      <div className="px-[12px] pt-[11px] pb-[10px]">
        <p className="flex justify-between text-[7.5px] font-semibold text-[#101828]">
          Pipeline overview <span className="font-medium underline">View all in contacts</span>
        </p>
        <div className="mt-[10px] flex h-[150px] items-end justify-between bg-[repeating-linear-gradient(180deg,transparent_0,transparent_11px,#f1f2f5_11px,#f1f2f5_12px)] px-[8px]">
          {PRODUCT_DEMO.pipeline.map((stage, index) => (
            <span
              key={stage.name}
              className={cn(
                "bar-flow w-[21px] rounded-[5px] transition-[height,box-shadow] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                demo.lifted === index && "shadow-[0_0_0_3px_rgba(124,58,237,0.22)]",
              )}
              style={{
                height: demo.pipeline[index],
                backgroundColor: stage.color,
                animationDuration: `${3.4 + ((index * 0.9) % 2.8)}s`,
                animationDelay: `${-index * 0.7}s`,
              }}
            />
          ))}
        </div>
        <div className="mt-[7px] flex justify-between">
          {PRODUCT_DEMO.pipeline.map((stage) => (
            <span key={stage.name} className="w-[37px] text-center text-[6px] leading-[8px] text-[#1d2438]">
              {stage.name}
            </span>
          ))}
        </div>
      </div>
    </FloatingCard>
  );
}

/* ---------- Phones: the desktop demo, simplified and set at a readable size ---------- */

/** Size of the desktop dashboard on phones, and the window it pans through. */
const PHONE_DASH_SCALE = 1.1;
const PHONE_DASH_W = 797;
const PHONE_DASH_H = 470;
const PHONE_WINDOW_H = 360;

/**
 * Phones: the real desktop dashboard, a little larger than on desktop, in a window that pans slowly
 * across it, left to right and top to bottom, so the whole dashboard is shown in turn.
 */
function PhoneDashboard({ demo, tab, running }: { demo: Demo; tab: number; running: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) =>
      setPan({
        x: Math.min(0, entry.contentRect.width - PHONE_DASH_W * PHONE_DASH_SCALE),
        y: Math.min(0, PHONE_WINDOW_H - PHONE_DASH_H * PHONE_DASH_SCALE),
      }),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[26px] bg-white/55 shadow-[0_30px_60px_-30px_rgba(29,36,56,0.35)] ring-1 ring-[#e6e8ee]"
      style={{ height: PHONE_WINDOW_H }}
    >
      <div
        className="dash-pan absolute top-0 left-0"
        style={{ ["--pan-x" as string]: `${pan.x}px`, ["--pan-y" as string]: `${pan.y}px`, animationPlayState: running ? "running" : "paused" }}
      >
        <div className="origin-top-left" style={{ width: PHONE_DASH_W, height: PHONE_DASH_H, transform: `scale(${PHONE_DASH_SCALE})` }}>
          {/* The dashboard keeps its desktop position inside the stage; shift it back to the corner. */}
          <div className="relative" style={{ left: -186, top: -41, width: 186 + PHONE_DASH_W, height: 41 + PHONE_DASH_H }}>
            <Dashboard demo={demo} tab={tab} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** The lead card as on desktop: lead details, then the latest message, the typing dots or the outcome. */
function PhoneLeadCard({ demo }: { demo: Demo }) {
  const { scenario, step, typing, done } = demo;
  const message = step > 0 ? scenario.messages[step - 1] : null;
  const first = scenario.lead.name.split(" ")[0];
  return (
    <FloatingCard className="relative">
      <div key={scenario.lead.name} className="demo-fade-in px-3 pt-3 pb-10">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[14px] leading-5 text-[#101828]">
              <span className="font-semibold">{scenario.lead.name}</span>{" "}
              <span className="text-[12px] text-[#667085]">{step === 0 ? "Just now" : `${step}m ago`}</span>
            </p>
            <p className="mt-0.5 text-[12px] text-[#475467]">{scenario.lead.phone}</p>
          </div>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#ececee] text-[11px] text-[#1d2438]">
            {scenario.lead.initials}
          </span>
        </div>
        <span className="my-2.5 block h-px bg-[#e6e8ee]" />
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#475467]">
          <p className="flex items-center gap-1.5">
            <Icon d={ICON.calendar} className="size-3" />
            Today · {scenario.channel === "Voice" ? "Live call" : scenario.channel}
          </p>
          <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10.5px] max-[359px]:hidden", TAG_TONE[scenario.lead.tone])}>
            {scenario.lead.assistant}
          </span>
        </div>
        <p className="mt-1.5 text-[12px] text-[#475467]">
          Enrolled via · <span className="text-[#101828]">{scenario.lead.source}</span>
        </p>
        <span className="my-2.5 block h-px bg-[#e6e8ee]" />

        <div className="flex h-[78px] flex-col">
          {done ? (
            <>
              <p className="demo-fade-in flex items-center gap-1.5 text-[13px] font-semibold text-[#00733a]">
                <Icon d={ICON.check} className="size-4" />
                {scenario.outcome.title}
              </p>
              <p className="demo-fade-in mt-1 text-[13px] leading-[18px] text-[#475467]">{scenario.outcome.detail}</p>
            </>
          ) : typing ? (
            <>
              <p className="demo-fade-in text-[11px] font-semibold text-[#009b49]">21X AI agent is typing</p>
              <span className="mt-2 flex gap-1" aria-hidden>
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="demo-typing size-1.5 rounded-full bg-[#98a2b3]" style={{ animationDelay: `${dot * 0.18}s` }} />
                ))}
              </span>
            </>
          ) : message ? (
            <div key={step} className="demo-fade-in">
              <p className="text-[11px] font-semibold" style={{ color: message.from === "ai" ? "#009b49" : "#667085" }}>
                {message.from === "ai" ? "21X AI agent" : first}
              </p>
              <p className="mt-0.5 line-clamp-3 text-[13px] leading-[18px] text-[#475467]">{message.text}</p>
            </div>
          ) : null}
        </div>
      </div>
    </FloatingCard>
  );
}

/** Stage names with soft hyphens, so long words break cleanly under the narrow phone bars. */
const PHONE_STAGE_LABELS: Record<string, string> = {
  Contacted: "Con­tacted",
  Application: "Appli­cation",
  Searching: "Search­ing",
  Underwriting: "Under­writing",
};

/** The pipeline card as on desktop: purple bars that keep rising and settling, stage names below. */
function PhonePipelineCard({ demo }: { demo: Demo }) {
  return (
    <FloatingCard className="relative">
      <div className="px-3 pt-2.5 pb-2.5">
        <p className="flex justify-between text-[11px] font-semibold text-[#101828]">
          Pipeline overview <span className="font-medium underline">View all</span>
        </p>
        <div className="mt-2.5 grid h-[112px] grid-cols-7 items-end bg-[repeating-linear-gradient(180deg,transparent_0,transparent_15px,#f1f2f5_15px,#f1f2f5_16px)]">
          {PRODUCT_DEMO.pipeline.map((stage, index) => (
            <span
              key={stage.name}
              className={cn(
                "bar-flow mx-auto w-[20px] rounded-[5px] transition-[height,box-shadow] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                demo.lifted === index && "shadow-[0_0_0_3px_rgba(124,58,237,0.22)]",
              )}
              style={{
                height: demo.pipeline[index] * 0.8,
                backgroundColor: stage.color,
                animationDuration: `${3.4 + ((index * 0.9) % 2.8)}s`,
                animationDelay: `${-index * 0.7}s`,
              }}
            />
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-7">
          {PRODUCT_DEMO.pipeline.map((stage) => (
            <span key={stage.name} className="px-px text-center text-[7px] leading-[9px] hyphens-manual text-[#1d2438] min-[360px]:text-[8px] min-[360px]:leading-[10px]">
              {PHONE_STAGE_LABELS[stage.name] ?? stage.name}
            </span>
          ))}
        </div>
      </div>
    </FloatingCard>
  );
}

/**
 * Phones: the panning dashboard, the lead card over its lower part and the pipeline card over the lead card,
 * a little to the right. Each block breathes slowly like the story cards, each at its own time.
 */
function PhoneDemo({ demo, tab, running }: { demo: Demo; tab: number; running: boolean }) {
  return (
    <div className="relative md:hidden">
      <div className="card-wave" style={{ animationDelay: "0s", animationDuration: "9s" }}>
        <PhoneDashboard demo={demo} tab={tab} running={running} />
      </div>
      <div className="relative z-10 -mt-[150px] mr-9 -ml-1">
        <div className="card-wave" style={{ animationDelay: "-3s", animationDuration: "9s" }}>
          <PhoneLeadCard demo={demo} />
        </div>
      </div>
      <div className="relative z-20 -mt-[72px] -mr-1 ml-5 min-[360px]:ml-11">
        <div className="card-wave" style={{ animationDelay: "-6s", animationDuration: "9s" }}>
          <PhonePipelineCard demo={demo} />
        </div>
      </div>
    </div>
  );
}

/**
 * "Meet 21X" live demo in the layout of the design: the dashboard in the middle, the lead card with an
 * example conversation floating on the left and the pipeline chart on the right. Each conversation's
 * outcome lands on the dashboard and the pipeline. Tabs switch the dashboard view and move on by
 * themselves until one is chosen. It runs only while on screen; with reduced motion it stays still.
 */
export default function ProductDemo() {
  const [viewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.25 });
  const [stageRef, scale] = useStageScale();
  const [reduced, setReduced] = useState(false);
  const [tab, setTab] = useState(0);
  const [autoTabs, setAutoTabs] = useState(true);

  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const running = inView && !reduced;
  const demo = useDemo(running);

  useEffect(() => {
    if (!running || !autoTabs) return;
    const timer = window.setTimeout(() => setTab((index) => (index + 1) % PRODUCT_SECTION.tabs.length), TAB_MS);
    return () => window.clearTimeout(timer);
  }, [running, autoTabs, tab]);

  // On small screens the tab row scrolls sideways; the active tab slides to the middle so it stays in view.
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabsRef.current;
    const active = row?.querySelector<HTMLElement>(`#demo-tab-${tab}`);
    if (!row || !active || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: active.offsetLeft + active.offsetWidth / 2 - row.clientWidth / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [tab, reduced]);

  return (
    <div ref={viewRef} className="flex w-full flex-col items-center gap-10 md:gap-12 lg:gap-16">
      {/* Mobile and tablet: one swipeable row across the screen, starting at the page margin, with soft fades at the edges. */}
      <div
        ref={tabsRef}
        className="relative -mx-8 flex self-stretch overflow-x-auto px-8 [mask-image:linear-gradient(90deg,transparent,#000_28px,#000_calc(100%-28px),transparent)] [scrollbar-width:none] md:-mx-14 md:px-14 lg:mx-0 lg:self-center lg:overflow-visible lg:px-0 lg:[mask-image:none] [&::-webkit-scrollbar]:hidden"
      >
        <div role="tablist" aria-label="Product views" className="bg-primary border-primary mx-auto flex w-max shrink-0 gap-2 rounded-full border p-1.5">
          {PRODUCT_SECTION.tabs.map((label, index) => (
            <button
              key={label}
              type="button"
              role="tab"
              id={`demo-tab-${index}`}
              aria-selected={tab === index}
              aria-controls="demo-stage"
              onClick={() => {
                setTab(index);
                setAutoTabs(false);
              }}
              className={cn(
                "text-body-sm relative cursor-pointer overflow-hidden rounded-full px-[18px] py-2.5 font-semibold whitespace-nowrap transition-colors duration-500",
                tab === index ? "bg-navy text-white" : "text-secondary hover:text-primary",
              )}
            >
              {label}
              {tab === index && autoTabs && running ? (
                <span
                  key={`progress-${tab}`}
                  aria-hidden
                  className="demo-tab-progress bg-brand-400 absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full"
                  style={{ animationDuration: `${TAB_MS}ms` }}
                />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div id="demo-stage" role="tabpanel" aria-labelledby={`demo-tab-${tab}`} className="w-full">
        {/* Tablet and desktop: the full dashboard at its design size, scaled to fit. */}
        <div ref={stageRef} className="relative hidden aspect-[1168/497] w-full md:block">
          <div className="absolute top-0 left-0 origin-top-left" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
            <div className="absolute inset-0 overflow-hidden">
              <Dashboard demo={demo} tab={tab} />
              <div className="absolute inset-x-0 bottom-0 h-[150px] bg-gradient-to-b from-transparent to-[var(--background-color-secondary)]" aria-hidden />
            </div>
            <LeadCard demo={demo} />
            <PipelineCard demo={demo} />
          </div>
        </div>
        {/* Phones: the dashboard would be too small to read, so the same demo shows as two readable cards. */}
        <PhoneDemo demo={demo} tab={tab} running={running} />
      </div>
    </div>
  );
}
