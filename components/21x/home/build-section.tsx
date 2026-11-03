import { cn } from "@/lib/utils";
import { BUILD_SECTION, OFFERINGS } from "@/data/home-21x";
import { Reveal } from "../reveal";
import { ButtonLink, CheckIcon, Mark21X, Section, SectionHeader } from "../ui";

const TAG_TONE = {
  green: "bg-[#e9f5ed] text-[#00733a]",
  blue: "bg-[#eaf1fe] text-[#1d3f8a]",
} as const;

export default function BuildSection() {
  return (
    <Section
      id="build"
      className="pb-16 md:pb-20 lg:pb-24"
      innerClassName="flex flex-col gap-10 md:gap-12 lg:gap-16"
    >
      <SectionHeader
        size="h2"
        title={
          <>
            Two ways to build with <span className="text-brand">21X</span>
          </>
        }
        subtitle={BUILD_SECTION.subtitle}
        subtitleClassName="max-w-[680px]"
      />

      {/*
        Own entrance for this section: the two cards unfold up one after the other, then each card's
        tag pops in and its points slide in one by one. Replays each time the section is scrolled into.
      */}
      <Reveal threshold={0.15}>
      <ul className="grid gap-6 md:grid-cols-2">
        {OFFERINGS.map((offering, cardIndex) => (
          <li
            key={offering.name}
            className="rv rv-unfold bg-secondary flex flex-col items-start gap-5 rounded-3xl p-8 lg:p-10"
            style={{ ["--rv-delay" as string]: `${cardIndex * 0.3}s` }}
          >
            <span
              className={cn("rv rv-pop text-body-xs rounded-full px-2.5 py-1 font-semibold", TAG_TONE[offering.tagTone])}
              style={{ ["--rv-delay" as string]: `${0.6 + cardIndex * 0.3}s` }}
            >
              {offering.tag}
            </span>
            <h3 className="text-h5 text-primary tracking-[-0.01em]">
              <Mark21X className="font-semibold" /> {offering.name}
            </h3>
            <p className="text-body-lg text-primary font-semibold">{offering.tagline}</p>
            <p className="text-body-md text-secondary">{offering.description}</p>
            <ul className="flex flex-1 flex-col gap-3">
              {offering.points.map((point, pointIndex) => (
                <li
                  key={point}
                  className="rv rv-slide text-body-md text-primary flex items-center gap-3 font-medium"
                  style={{ ["--rv-delay" as string]: `${0.9 + cardIndex * 0.3 + pointIndex * 0.2}s` }}
                >
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
            <ButtonLink href={offering.link.href} variant="tertiary">
              {offering.link.label}
            </ButtonLink>
          </li>
        ))}
      </ul>
      </Reveal>
    </Section>
  );
}
