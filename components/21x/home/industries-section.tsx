import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { FEATURED_INDUSTRIES, MORE_INDUSTRIES, getIndustryHref } from "@/data/industries";
import { INDUSTRIES_SECTION, INDUSTRY_ICONS, SITE_LINKS } from "@/data/home-21x";
import { ButtonLink, Section, SectionHeader } from "../ui";

export default function IndustriesSection() {
  return (
    <Section id="industries" tone="gray" innerClassName="flex flex-col gap-10 md:gap-12 lg:gap-16">
      <SectionHeader title={INDUSTRIES_SECTION.title} subtitle={INDUSTRIES_SECTION.subtitle} />

      <div className="flex flex-col gap-6">
        <ul className="grid gap-6 lg:grid-cols-3">
          {FEATURED_INDUSTRIES.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={getIndustryHref(industry.slug)}
                className="bg-primary border-primary hover:border-brand-200 flex h-full flex-col items-start gap-2.5 rounded-3xl border px-4 pt-5 pb-[18px] transition-[border-color,box-shadow] duration-200 hover:shadow-md lg:h-[228px]"
              >
                <span className="flex size-10 items-center justify-center rounded-[10px] bg-[#e9f5ed]">
                  <Image src={INDUSTRY_ICONS[industry.slug]} alt="" width={20} height={20} />
                </span>
                <h3 className="text-h5 text-primary tracking-[-0.01em]">{industry.name}</h3>
                <p className="text-body-md text-secondary">{industry.summary}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="border-brand-500 bg-primary flex flex-col items-start gap-4 rounded-2xl border-[1.5px] px-6 py-5 md:flex-row md:items-center md:justify-between">
          <p className="text-body-md text-primary font-medium">
            <span className="font-semibold">Built for More.</span>{" "}
            {MORE_INDUSTRIES.map((industry) => (
              <Fragment key={industry.slug}>
                <Link href={getIndustryHref(industry.slug)} className="hover:text-brand underline-offset-4 transition-colors hover:underline">
                  {industry.name}
                </Link>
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
