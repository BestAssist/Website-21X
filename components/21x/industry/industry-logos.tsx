import { CUSTOMER_LOGOS, type CustomerLogo } from "@/data/home-21x";
import type { IndustryPage } from "@/data/industries-21x";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { Mark21X, Section, TITLE_SECTION } from "../ui";
import CustomersSection from "../home/customers-section";

/** Six or more logos flow like the homepage row; fewer sit still and centered. */
const FLOW_FROM = 6;
const COPIES = [0, 1, 2, 3];

function Logo({ logo, repeat = false }: { logo: CustomerLogo; repeat?: boolean }) {
  return (
    <li aria-hidden={repeat || undefined} className={cn("flex h-[72px] w-[150px] shrink-0 items-center justify-center md:h-24 md:w-[164px] lg:h-28 lg:w-[180px]", repeat && "motion-reduce:hidden")}>
      {/* Plain logos, not links, so visitors stay on the site. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG brand files at fixed design sizes */}
      <img
        src={logo.src}
        alt={repeat ? "" : logo.name}
        decoding="async"
        className="object-contain"
        style={{ width: `calc(${logo.width}px * var(--logo-scale))`, height: `calc(${logo.height}px * var(--logo-scale))` }}
      />
    </li>
  );
}

/** The industry's own customers; industries without their own logos yet show the homepage rows. */
export default function IndustryLogos({ industry }: { industry: IndustryPage }) {
  const names = industry.customers.logos;
  if (!names) return <CustomersSection title={industry.customers.title} />;
  const logos = names.map((name) => CUSTOMER_LOGOS.find((logo) => logo.name === name)).filter((logo): logo is CustomerLogo => Boolean(logo));
  const flow = logos.length >= FLOW_FROM;

  return (
    <Section id="customers" innerClassName="flex flex-col items-center gap-10 md:gap-12">
      <Reveal className="flex w-full flex-col items-center gap-10 md:gap-12">
        <h2 className={cn(TITLE_SECTION, "rv rv-up md:text-h3 text-primary text-center text-balance")}>
          {industry.customers.title}
          {industry.customers.mark === false ? null : (
            <>
              {" "}
              <Mark21X className="text-[1.11em] tracking-[-0.02em]" />
            </>
          )}
        </h2>
        {flow ? (
          <div className="rv rv-up w-full overflow-hidden [--logo-scale:0.66] [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)] md:[--logo-scale:0.8] lg:[--logo-scale:0.92] motion-reduce:[mask-image:none]">
            <ul className="logo-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center" style={{ animationDuration: "60s" }}>
              {COPIES.map((copy) => logos.map((logo) => <Logo key={`${logo.name}-${copy}`} logo={logo} repeat={copy > 0} />))}
            </ul>
          </div>
        ) : (
          <ul className="rv rv-up flex flex-wrap justify-center gap-x-4 [--logo-scale:0.8] md:gap-x-10 md:[--logo-scale:0.92] lg:[--logo-scale:1]" style={{ ["--rv-delay" as string]: "0.2s" }}>
            {logos.map((logo) => (
              <Logo key={logo.name} logo={logo} />
            ))}
          </ul>
        )}
      </Reveal>
    </Section>
  );
}
