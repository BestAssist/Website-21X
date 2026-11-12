import { CUSTOMER_LOGOS, type CustomerLogo } from "@/data/home-21x";
import { cn } from "@/lib/utils";
import { Mark21X, Section, TITLE_SECTION } from "../ui";

/** Three rows that flow in turns (left, right, left), each at its own pace. */
const ROWS = [
  { logos: CUSTOMER_LOGOS.slice(0, 7), reverse: false, duration: "64s" },
  { logos: CUSTOMER_LOGOS.slice(7, 13), reverse: true, duration: "56s" },
  { logos: CUSTOMER_LOGOS.slice(13), reverse: false, duration: "72s" },
];

/** Each row repeats its logos so the loop never shows a gap. */
const COPIES = [0, 1, 2, 3];

function LogoSet({ logos, copy }: { logos: readonly CustomerLogo[]; copy: number }) {
  const repeat = copy > 0;
  return logos.map((logo) => (
    <li
      key={`${logo.name}-${copy}`}
      aria-hidden={repeat || undefined}
      className={cn(
        "flex h-[72px] w-[150px] shrink-0 items-center justify-center md:h-24 md:w-[164px] lg:h-28 lg:w-[180px]",
        repeat && "motion-reduce:hidden",
      )}
    >
      {/* Plain logos, not links, so visitors stay on the site. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG brand files at fixed design sizes */}
      <img
        src={logo.src}
        alt={repeat ? "" : logo.name}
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

/** The homepage logo rows; industry pages without their own logos pass their own title. */
export default function CustomersSection({ title = "Leading brands grow with" }: { title?: string }) {
  return (
    <Section id="customers" innerClassName="flex flex-col items-center gap-10 md:gap-12 lg:gap-14">
      <h2 className={cn(TITLE_SECTION, "md:text-h3 text-primary text-center")}>
        {title} <Mark21X className="text-[1.11em] tracking-[-0.02em]" />
      </h2>

      {/* The rows flow inside the content frame and fade in and out at its edges; a row pauses under the pointer. */}
      <div className="flex w-full flex-col gap-2 [--logo-scale:0.66] [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)] md:gap-0 md:[--logo-scale:0.8] lg:[--logo-scale:0.92] motion-reduce:[mask-image:none]">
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
