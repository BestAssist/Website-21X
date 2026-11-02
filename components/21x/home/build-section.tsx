import { cn } from "@/lib/utils";
import { BUILD_SECTION, OFFERINGS } from "@/data/home-21x";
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

      <ul className="grid gap-6 md:grid-cols-2">
        {OFFERINGS.map((offering) => (
          <li key={offering.name} className="bg-secondary flex flex-col items-start gap-5 rounded-3xl p-8 lg:p-10">
            <span className={cn("text-body-xs rounded-full px-2.5 py-1 font-semibold", TAG_TONE[offering.tagTone])}>
              {offering.tag}
            </span>
            <h3 className="text-h5 text-primary tracking-[-0.01em]">
              <Mark21X className="font-semibold" /> {offering.name}
            </h3>
            <p className="text-body-lg text-primary font-semibold">{offering.tagline}</p>
            <p className="text-body-md text-secondary">{offering.description}</p>
            <ul className="flex flex-1 flex-col gap-3">
              {offering.points.map((point) => (
                <li key={point} className="text-body-md text-primary flex items-center gap-3 font-medium">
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
    </Section>
  );
}
