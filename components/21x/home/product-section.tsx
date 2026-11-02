"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PRODUCT_SECTION } from "@/data/home-21x";
import { Mark21X, Section, SectionHeader } from "../ui";

export default function ProductSection() {
  const [active, setActive] = useState(0);

  return (
    <Section id="product" tone="gray" innerClassName="flex flex-col items-center gap-10 md:gap-12 lg:gap-16">
      <SectionHeader
        size="h2"
        title={
          <>
            Meet <Mark21X className="text-[1.1em] tracking-[-0.02em]" />
          </>
        }
        subtitle={PRODUCT_SECTION.subtitle}
      />

      <div className="-mx-8 w-[calc(100%+4rem)] overflow-x-auto px-8 md:mx-0 md:w-auto md:px-0 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        <div role="tablist" aria-label="Product views" className="bg-primary border-primary mx-auto flex w-max gap-2 rounded-full border p-1.5">
          {PRODUCT_SECTION.tabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active === index}
              onClick={() => setActive(index)}
              className={cn(
                "text-body-sm cursor-pointer rounded-full px-[18px] py-2.5 font-semibold whitespace-nowrap transition-colors",
                active === index ? "bg-navy text-white" : "text-secondary hover:text-primary",
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" aria-label={PRODUCT_SECTION.tabs[active]} className="relative aspect-[1168/497] w-full overflow-hidden">
        {PRODUCT_SECTION.layers.map((layer, index) => (
          // eslint-disable-next-line @next/next/no-img-element -- layered transparent screens, positioned by the design
          <img
            key={layer}
            src={layer}
            alt={index === 0 ? "21X dashboard with leads, calls, live transfers and recent activity" : ""}
            loading="lazy"
            className={cn("absolute inset-0 size-full object-cover", index > 0 && "product-float")}
            style={index > 0 ? { animationDelay: `${index * 1.5}s` } : undefined}
          />
        ))}
      </div>

      <ul className="grid w-full gap-4 md:grid-cols-3 md:gap-8">
        {PRODUCT_SECTION.captions.map((caption) => (
          <li key={caption.title} className="flex flex-col gap-1">
            <p className="text-body-md text-primary font-semibold">{caption.title}</p>
            <p className="text-body-sm text-secondary">{caption.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
