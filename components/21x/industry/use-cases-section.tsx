"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { IndustryPage } from "@/data/industries-21x";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { CARD_HOVER, Section, SectionHeader } from "../ui";
import { PhotoChatCard } from "./chat";

/** One line icon per use case: an instant answer, a booked next step, a follow-up. */
const USE_CASE_ICONS = [
  "M4 5.5h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-3.5 2.5V14.5H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z",
  "M4 6h12v10H4zM4 9h12M7.5 3.5v3M12.5 3.5v3M7.5 12.5l1.75 1.75L12.5 11",
  "M15.5 8.5A6 6 0 0 0 5 6.5L3.5 8M4.5 11.5A6 6 0 0 0 15 13.5L16.5 12M3.5 4.5V8h3.5M16.5 15.5V12H13",
];

/**
 * Segment tabs with three use cases each, beside a live conversation over two photos.
 * Photo 1 is in front on the first two tabs; photo 2 crossfades to the front on the others.
 * On phones the tabs use short labels in smaller pills so they fit on one line (they scroll sideways if not).
 */
export default function UseCasesSection({ industry }: { industry: IndustryPage }) {
  const { useCases } = industry;
  const [active, setActive] = useState(0);
  const tab = useCases.tabs[active];
  const front = active < 2 ? 0 : 1;
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = tabsRef.current;
    const button = list?.querySelectorAll("button")[active];
    if (!list || !button) return;
    list.scrollTo({ left: button.offsetLeft - (list.clientWidth - button.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <Section id="use-cases" tone="gray" innerClassName="flex flex-col gap-10 md:gap-12">
      <SectionHeader title={useCases.title} subtitle={useCases.subtitle} subtitleClassName="max-w-[720px]" />

      <div
        ref={tabsRef}
        role="tablist"
        aria-label={`${industry.name} segments`}
        className="flex justify-center-safe gap-1.5 overflow-x-auto max-[379px]:gap-1 [scrollbar-width:none] md:gap-2 [&::-webkit-scrollbar]:hidden"
      >
        {useCases.tabs.map((item, index) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
            className={cn(
              "shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold max-[379px]:px-2.5 max-[379px]:text-[11px] whitespace-nowrap md:px-4 md:py-2 md:text-body-sm transition-colors duration-300",
              index === active ? "bg-navy text-white" : "bg-primary text-secondary border-primary hover:text-primary border",
            )}
          >
            <span className="md:hidden">{item.short ?? item.label}</span>
            <span className="hidden md:inline">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          {tab.items.map((item, index) => (
            <article
              key={`${active}-${item.title}`}
              className={cn("rv rv-up uc-in bg-primary border-primary flex gap-4 rounded-2xl border p-5", CARD_HOVER)}
              style={{ ["--rv-delay" as string]: `${index * 0.12}s`, animationDelay: `${index * 0.08}s` }}
            >
              <span className="bg-brand-soft text-brand flex size-10 shrink-0 items-center justify-center rounded-xl">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-5">
                  <path d={USE_CASE_ICONS[index % USE_CASE_ICONS.length]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-body-lg text-primary font-semibold">{item.title}</h3>
                <p className="text-body-md text-secondary">{item.text}</p>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal className="rv rv-up relative h-[400px] md:h-[420px] lg:h-[458px]">
          {/* Back slot: the other photo, larger and softer, on the right. */}
          <div className="absolute top-0 right-0 h-full w-[72%] overflow-hidden rounded-[20px] opacity-50 md:w-[60%] lg:w-[66%]">
            {useCases.photos.map((photo, index) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 380px, 60vw"
                className={cn("object-cover transition-opacity duration-700", index === front ? "opacity-0" : "opacity-100")}
                style={{ objectPosition: photo.position }}
              />
            ))}
          </div>
          {/* Front slot: a little smaller, lifted on a close shadow. */}
          <div className="absolute top-[10%] left-0 h-[72%] w-[76%] overflow-hidden rounded-[20px] shadow-[0_2px_4px_rgba(20,24,36,0.3),6px_10px_16px_rgba(20,24,36,0.45)] md:w-[62%] lg:w-[66%]">
            {useCases.photos.map((photo, index) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={index === front ? photo.alt : ""}
                fill
                sizes="(min-width: 1024px) 380px, 76vw"
                className={cn("object-cover transition-opacity duration-700", index === front ? "opacity-100" : "opacity-0")}
              />
            ))}
          </div>
          <div className="absolute right-0 bottom-3 left-0 flex justify-center md:justify-start md:pl-[24%] lg:pl-[26%]">
            <PhotoChatCard key={active} industry={industry.name} exchange={tab.card} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
