import { CUSTOMER_LOGOS, type CustomerLogo } from "@/data/home-21x";
import { cn } from "@/lib/utils";
import { Mark21X, Section } from "../ui";

/** Three rows that flow in turns (left, right, left), each at its own pace. */
const ROWS = [
  { logos: CUSTOMER_LOGOS.slice(0, 7), reverse: false, duration: "64s" },
  { logos: CUSTOMER_LOGOS.slice(7, 13), reverse: true, duration: "56s" },
  { logos: CUSTOMER_LOGOS.slice(13), reverse: false, duration: "72s" },
];

/** Each row repeats its logos so the loop never shows a gap, even on wide screens. */
const COPIES = [0, 1, 2, 3];

function LogoSet({ logos, copy }: { logos: readonly CustomerLogo[]; copy: number }) {
  return logos.map((logo) => (
    <li
      key={`${logo.name}-${copy}`}
      aria-hidden={copy > 0 || undefined}
      className={cn(
        "flex h-[72px] w-[150px] shrink-0 items-center justify-center md:h-24 md:w-[192px] lg:h-28 lg:w-[180px]",
        copy > 0 && "motion-reduce:hidden",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG brand files at fixed design sizes */}
      <img
        src={logo.src}
        alt={copy > 0 ? "" : logo.name}
        decoding="async"
        className="object-contain"
        style={{
          width: `calc(${logo.width}px * var(--logo-scale))`,
          height: `calc(${logo.height}px * var(--logo-scale))`,
        }}
      />
    </li>
  ));
}

export default function CustomersSection() {
  return (
    <Section id="customers" innerClassName="flex flex-col items-center gap-10 md:gap-12 lg:gap-14">
      <h2 className="text-h3 text-primary text-center">
        Leading brands grow with <Mark21X className="text-[1.11em] tracking-[-0.02em]" />
      </h2>

      {/* Full-width rows with soft edges, like a film strip; a row pauses while the pointer is on it. */}
      <div className="relative left-1/2 flex w-screen -translate-x-1/2 flex-col gap-2 [--logo-scale:0.66] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] md:gap-0 md:[--logo-scale:0.8] lg:[--logo-scale:0.92] motion-reduce:[mask-image:none]">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="overflow-hidden">
            <ul
              className={cn(
                "flex w-max hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center",
                row.reverse ? "logo-marquee-reverse" : "logo-marquee",
              )}
              style={{ animationDuration: row.duration }}
            >
              {COPIES.map((copy) => (
                <LogoSet key={copy} logos={row.logos} copy={copy} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
