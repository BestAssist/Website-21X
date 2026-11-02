import Button from "@/components/_ui/button";
import Link from "next/link";
import type { HeroButtonsContent } from "@/sanity/how-it-works-types";

export const DEFAULT_HERO_BUTTONS_CONTENT: HeroButtonsContent = {
  primaryCta: { label: "Try the AI", href: "/try", variant: "primary" },
  secondaryCta: {
    label: "Schedule a Guided Demo",
    href: "https://calendly.com/structurely-sales/schedule-demo",
    variant: "secondary",
  },
};

function isExternal(href: string) {
  return /^https?:\/\//i.test(href);
}

export default function HeroButtons({
  content,
}: {
  content?: HeroButtonsContent | null;
}) {
  const c = content ?? DEFAULT_HERO_BUTTONS_CONTENT;
  const primary = c.primaryCta?.label
    ? c.primaryCta
    : DEFAULT_HERO_BUTTONS_CONTENT.primaryCta;
  const secondary = c.secondaryCta?.label
    ? c.secondaryCta
    : DEFAULT_HERO_BUTTONS_CONTENT.secondaryCta;

  return (
    <div className="px-global">
      <div className="max-w-global mx-auto border-x border-[#E5E7EB] md:border-b">
        <div className="flex flex-col items-center justify-center gap-4 px-[12px] pt-6 md:flex-row md:py-[24px]">
          {primary ? (
            <Link
              href={primary.href || "/try"}
              target={isExternal(primary.href || "") ? "_blank" : undefined}
              className="w-full md:w-auto"
            >
              <Button
                variant="primary"
                size="md"
                className="w-full justify-center px-[12px] md:w-auto md:px-5 [&>span]:justify-center md:[&>span]:justify-between"
              >
                <span className="block text-center md:w-[164px] md:text-left">
                  {primary.label}
                </span>
              </Button>
            </Link>
          ) : null}
          {secondary ? (
            <Link
              href={secondary.href || "/"}
              target={isExternal(secondary.href || "") ? "_blank" : undefined}
            >
              <Button
                variant="secondary"
                size="md"
                className="text-foreground w-full md:w-auto"
              >
                <span className="block w-full text-center md:text-left">
                  {secondary.label}
                </span>
              </Button>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
