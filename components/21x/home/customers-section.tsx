import { CUSTOMER_LOGOS } from "@/data/home-21x";
import { Mark21X, Section } from "../ui";

export default function CustomersSection() {
  return (
    <Section id="customers" innerClassName="flex flex-col items-center gap-10 md:gap-12 lg:gap-14">
      <h2 className="text-h3 text-primary text-center">
        Leading brands grow with <Mark21X className="text-[1.11em] tracking-[-0.02em]" />
      </h2>
      <ul className="flex w-full flex-wrap justify-center [--logo-scale:0.72] md:[--logo-scale:1]">
        {CUSTOMER_LOGOS.map((logo) => (
          <li
            key={logo.name}
            className="flex h-[72px] w-[114px] items-center justify-center md:h-24 md:w-[172px] lg:h-28 lg:w-[166px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG brand files at fixed design sizes */}
            <img
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              className="object-contain"
              style={{
                width: `calc(${logo.width}px * var(--logo-scale))`,
                height: `calc(${logo.height}px * var(--logo-scale))`,
              }}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
