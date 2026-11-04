import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

const ICONS = "/assets/21x/icons";

type Tone = "white" | "gray" | "brand";

const TONE_CLASS: Record<Tone, string> = {
  white: "bg-primary",
  gray: "bg-secondary",
  brand: "bg-brand-soft",
};

/** Page gutter and content width shared by every 21X section (32 / 56 / centered 1168px). */
export const CONTAINER = "mx-auto w-full max-w-content";
export const GUTTER = "px-8 md:px-14 lg:px-10";

/** Section titles: 24px on mobile, 30px on tablet, 36px on desktop. */
export const TITLE_SECTION = "text-[24px]/[32px] font-semibold tracking-[-0.02em] md:text-h4 lg:text-h3";

/** Display titles (Meet 21X, Two ways to build, closing CTA): 30px on mobile, 48px from tablet up. */
export const TITLE_DISPLAY = "text-[30px]/[38px] font-semibold tracking-[-0.02em] md:text-h2";

/** Hover for cards: the card grows a little and lifts onto a deeper shadow. */
export const CARD_HOVER =
  "transition-[transform,translate,scale,rotate,box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-[0_28px_56px_-20px_rgba(29,36,56,0.32)] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100";

/** Standard section spacing: 96 / 128 / 160px top and bottom. */
export function Section({
  id,
  tone = "white",
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(TONE_CLASS[tone], GUTTER, "py-24 md:py-32 lg:py-40", className)}
    >
      <div className={cn(CONTAINER, innerClassName)}>{children}</div>
    </section>
  );
}

/** The green, bold "21X" used inside headings and copy. */
export function Mark21X({ className }: { className?: string }) {
  return <span className={cn("text-brand font-bold", className)}>21X</span>;
}

export function SectionHeader({
  title,
  subtitle,
  size = "h3",
  className,
  subtitleClassName,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  /** h3: section titles (TITLE_SECTION); h2: display titles (TITLE_DISPLAY). */
  size?: "h2" | "h3";
  className?: string;
  subtitleClassName?: string;
}) {
  return (
    <Reveal className={cn("flex flex-col items-center gap-4 text-center", className)}>
      <h2
        className={cn(
          "rv rv-up text-primary text-balance",
          size === "h2" ? TITLE_DISPLAY : TITLE_SECTION,
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn("rv rv-up text-body-md md:text-body-lg lg:text-body-xl text-secondary text-balance", subtitleClassName)}
          style={{ ["--rv-delay" as string]: "0.2s" }}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}

type ButtonVariant = "primary" | "secondary" | "glass" | "tertiary";
type ButtonSize = "md" | "lg";

/** Buttons grow slightly and lift onto a deeper shadow on hover, and press in on click. */
export const BUTTON_HOVER =
  "hover:-translate-y-0.5 hover:scale-[1.05] active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100";

const BUTTON_VARIANT: Record<ButtonVariant, string> = {
  primary: cn(
    "bg-brand-solid text-white hover:bg-brand-solid-hover hover:shadow-[0_14px_28px_-10px_rgba(0,155,73,0.6)]",
    BUTTON_HOVER,
  ),
  secondary: cn(
    "bg-primary text-primary border border-primary hover:bg-secondary hover:shadow-[0_14px_28px_-12px_rgba(29,36,56,0.35)]",
    BUTTON_HOVER,
  ),
  glass: cn(
    "text-primary border border-white/80 bg-white/60 backdrop-blur-[6px] hover:bg-white/80 hover:shadow-[0_14px_28px_-12px_rgba(29,36,56,0.35)]",
    BUTTON_HOVER,
  ),
  /** Text link: on hover the text grows and turns 21X green, and the arrow follows. */
  tertiary: "text-primary px-0! origin-left hover:text-brand hover:scale-[1.12] motion-reduce:hover:scale-100",
};

const BUTTON_SIZE: Record<ButtonSize, string> = {
  md: "px-4 py-2 text-body-sm",
  lg: "px-5 py-3 text-body-md",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = variant === "primary" || variant === "tertiary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
}) {
  const external = /^(https?:|mailto:)/.test(href);
  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-1"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      ) : null}
    </>
  );
  const classes = cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[color,background-color,box-shadow,transform,translate,scale,rotate,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
    BUTTON_VARIANT[variant],
    BUTTON_SIZE[size],
    className,
  );
  return external ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function CheckIcon({ size = 18, className }: { size?: 16 | 18; className?: string }) {
  return (
    <Image
      src={`${ICONS}/${size === 16 ? "check-sm" : "check"}.svg`}
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    />
  );
}
