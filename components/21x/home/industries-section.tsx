import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import {
  FEATURED_INDUSTRIES,
  MORE_INDUSTRIES,
  getIndustryHref,
} from "@/data/industries";
import {
  INDUSTRIES_SECTION,
  INDUSTRY_ICONS,
  SITE_LINKS,
} from "@/data/home-21x";
import { getIndustryPage } from "@/data/industries-21x";
import { ButtonLink, CARD_HOVER, Section, SectionHeader } from "../ui";

export default function IndustriesSection() {
  return (
    <Section
      id="industries"
      tone="gray"
      innerClassName="flex flex-col gap-10 md:gap-12 lg:gap-16"
    >
      <SectionHeader
        title={INDUSTRIES_SECTION.title}
        subtitle={INDUSTRIES_SECTION.subtitle}
      />

      <div className="flex flex-col gap-6">
        <ul className="grid gap-6 lg:grid-cols-3">
          {FEATURED_INDUSTRIES.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={getIndustryHref(industry.slug)}
                className={cn(
                  "group bg-primary border-primary hover:border-brand-200 flex h-full flex-col gap-2.5 rounded-3xl border px-4 pt-5 pb-[18px]",
                  CARD_HOVER,
                )}
              >
                {/* Icon and name on one line, set a little further in from the card edge than the description. */}
                <div className="flex items-center gap-4 pt-1 pl-2">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#e9f5ed] transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-110 group-hover:-rotate-6">
                    <Image
                      src={INDUSTRY_ICONS[industry.slug]}
                      alt=""
                      width={20}
                      height={20}
                    />
                  </span>
                  <h3 className="text-h5 text-primary tracking-[-0.01em]">
                    {industry.name}
                  </h3>
                </div>
                <p className="text-body-md text-secondary">
                  {industry.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "border-brand-500 bg-primary flex flex-col items-start gap-4 rounded-2xl border-[1.5px] px-6 py-5 md:flex-row md:items-center md:justify-between",
            "transition-[transform,translate,scale,rotate,box-shadow] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(0,155,73,0.4)] motion-reduce:hover:translate-y-0",
          )}
        >
          <p className="text-body-md text-primary font-medium">
            <span className="font-semibold">Built for More.</span>{" "}
            {MORE_INDUSTRIES.map((industry) => (
              <Fragment key={industry.slug}>
                {/* Linked once the industry has its full page; until then just its name. */}
                {getIndustryPage(industry.slug) ? (
                  <Link
                    href={getIndustryHref(industry.slug)}
                    className="hover:text-brand underline-offset-4 transition-colors hover:underline"
                  >
                    {industry.name}
                  </Link>
                ) : (
                  industry.name
                )}
                {", "}
              </Fragment>
            ))}
            and beyond.
          </p>
          <ButtonLink href={SITE_LINKS.contact}>Talk to us</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
