import type { ReactNode } from "react";
import { CTA_SECTION, HERO, LIVE_CALL_FIELD } from "@/data/home-21x";
import { cn } from "@/lib/utils";
import { LiveCallField } from "../live-call-field";
import { ButtonLink, Mark21X, Section, TITLE_DISPLAY } from "../ui";

/**
 * The closing call to action; industry pages pass their own title and line. liveCall (homepage) puts the live call pill
 * next to "Talk to our team"; Product and the industry pages keep just "Talk to our team" (Khalid, 11/17 1:13 pm).
 */
export default function ClosingCtaSection({
  title,
  subtitle,
  liveCall = false,
}: {
  title?: ReactNode;
  subtitle?: ReactNode;
  liveCall?: boolean;
}) {
  const showLiveCall = liveCall && LIVE_CALL_FIELD.show;
  return (
    <Section id="get-started" tone="brand" innerClassName="flex flex-col items-center gap-6 text-center">
      <h2 className={cn(TITLE_DISPLAY, "text-primary text-balance")}>
        {title ?? (
          <>
            Discover what <Mark21X className="text-[1.1em] tracking-[-0.02em]" /> can do for you
          </>
        )}
      </h2>
      <p className="text-body-xl text-secondary max-w-[620px]">
        {subtitle ?? (
          <>
            {CTA_SECTION.subtitleStart}
            <Mark21X className="text-[1.1em]" />
            {CTA_SECTION.subtitleEnd}
          </>
        )}
      </p>
      {/* The live call pill is wide, so tablets stack it under the button and laptops put them side by side. */}
      <div className={cn("flex flex-col items-center gap-6", showLiveCall ? "lg:flex-row" : "md:flex-row")}>
        <ButtonLink href={HERO.primaryCta.href} size="lg">
          {HERO.primaryCta.label}
        </ButtonLink>
        {showLiveCall ? <LiveCallField /> : null}
        {liveCall && !LIVE_CALL_FIELD.show ? (
          <ButtonLink href={HERO.secondaryCta.href} size="lg" variant="secondary">
            {HERO.secondaryCta.label}
          </ButtonLink>
        ) : null}
      </div>
      <p className="text-body-sm text-secondary">{CTA_SECTION.footnote}</p>
    </Section>
  );
}
