import { CTA_SECTION, HERO } from "@/data/home-21x";
import { cn } from "@/lib/utils";
import { ButtonLink, Mark21X, Section, TITLE_DISPLAY } from "../ui";

export default function ClosingCtaSection() {
  return (
    <Section id="get-started" tone="brand" innerClassName="flex flex-col items-center gap-6 text-center">
      <h2 className={cn(TITLE_DISPLAY, "text-primary text-balance")}>
        Discover what <Mark21X className="text-[1.1em] tracking-[-0.02em]" /> can do for you
      </h2>
      <p className="text-body-xl text-secondary max-w-[620px]">
        {CTA_SECTION.subtitleStart}
        <Mark21X className="text-[1.1em]" />
        {CTA_SECTION.subtitleEnd}
      </p>
      <div className="flex flex-col items-center gap-6 md:flex-row">
        <ButtonLink href={HERO.primaryCta.href} size="lg">
          {HERO.primaryCta.label}
        </ButtonLink>
        <ButtonLink href={HERO.secondaryCta.href} size="lg" variant="secondary">
          {HERO.secondaryCta.label}
        </ButtonLink>
      </div>
      <p className="text-body-sm text-secondary">{CTA_SECTION.footnote}</p>
    </Section>
  );
}
