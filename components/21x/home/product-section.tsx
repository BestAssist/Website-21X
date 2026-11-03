import { cn } from "@/lib/utils";
import { PRODUCT_SECTION } from "@/data/home-21x";
import { Reveal } from "../reveal";
import { Mark21X, Section, SectionHeader } from "../ui";
import ProductDemo from "./product-demo";

/** The three captions arrive from the left, from below and from the right each time the section is scrolled into. */
const CAPTION_ENTRANCE = ["rv-left", "rv-up", "rv-right"];

export default function ProductSection() {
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

      <ProductDemo />

      <Reveal className="grid w-full gap-6 md:grid-cols-3 md:gap-8">
        {PRODUCT_SECTION.captions.map((caption, index) => (
          <div
            key={caption.title}
            className={cn("rv flex flex-col gap-1", CAPTION_ENTRANCE[index])}
            style={{ ["--rv-delay" as string]: `${index * 0.15}s` }}
          >
            <p className="text-body-md text-primary font-semibold">{caption.title}</p>
            <p className="text-body-sm text-secondary">{caption.text}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
