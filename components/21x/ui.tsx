import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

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
  /** h3: 30 → 36px section titles; h2: 48px display titles. */
  size?: "h2" | "h3";
  className?: string;
  subtitleClassName?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-4 text-center", className)}>
      <h2
        className={cn(
          "text-primary text-balance",
          size === "h2" ? "text-h2" : "text-h4 lg:text-h3",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={cn("text-body-md md:text-body-lg lg:text-body-xl text-secondary text-balance", subtitleClassName)}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "glass" | "tertiary";
type ButtonSize = "md" | "lg";

const BUTTON_VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-brand-solid text-white hover:bg-brand-solid-hover",
  secondary: "bg-primary text-primary border border-primary hover:bg-secondary",
  glass:
    "text-primary border border-white/80 bg-white/60 backdrop-blur-[6px] hover:bg-white/80",
  tertiary: "text-primary px-0! hover:opacity-80",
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
        <Image
          src={`${ICONS}/${variant === "primary" ? "arrow-white" : "arrow-dark"}.svg`}
          alt=""
          width={16}
          height={16}
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );
  const classes = cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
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
