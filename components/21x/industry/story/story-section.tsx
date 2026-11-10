import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CONTAINER, GUTTER, SectionHeader } from "../../ui";
import { STORY_BACKGROUNDS } from "./backgrounds";

/**
 * The frame every industry story shares: a dark drawn background (desktop, tablet and phone versions, each drawn at
 * its own size), a light header, and the industry's own cards inside.
 */
export function StorySection({
  slug,
  title,
  subtitle,
  subtitleClassName,
  className,
  backdrop,
  children,
}: {
  slug: string;
  title: string;
  subtitle: string;
  subtitleClassName?: string;
  className?: string;
  /** Live layer drawn over the background, under the content (Mortgage's twinkling stars). */
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  const background = STORY_BACKGROUNDS[slug];
  return (
    <section id="story" className={cn("relative isolate overflow-hidden py-24 md:py-32 lg:py-36", background?.color, GUTTER, className)}>
      {background?.desktop ? (
        <picture className="absolute inset-0 -z-10">
          <source media="(min-width: 1024px)" srcSet={background.desktop} />
          <source media="(min-width: 768px)" srcSet={background.tablet} />
          {/* Drawn SVG backgrounds with their own motion (stars, doodles), so a plain img keeps them running. */}
          <img src={background.mobile} alt="" className="size-full object-cover object-top" decoding="async" />
        </picture>
      ) : null}
      {backdrop ? <div className="pointer-events-none absolute inset-0 -z-10">{backdrop}</div> : null}
      <div className={cn(CONTAINER, "flex flex-col gap-12 md:gap-14 lg:gap-16")}>
        <SectionHeader
          title={title}
          subtitle={subtitle}
          className="[&_h2]:text-white"
          subtitleClassName={cn("max-w-[760px] text-white/75", subtitleClassName)}
        />
        {children}
      </div>
    </section>
  );
}
