import type { ReactNode } from "react";
import type { RichHeadingPart } from "@/sanity/home-types";
import { RichHeading } from "@/components/_ui/rich-heading";
import { cn } from "@/lib/utils";

/** The step label above a section title, as in the V12 design: "02 · Converse". */
export function StepLabel({
  step,
  label,
  className,
}: {
  step: string;
  label: string;
  className?: string;
}) {
  return (
    <p className={cn("hiw-step", className)}>
      <span className="hiw-step-num">{step}</span>
      {label}
    </p>
  );
}

/** A section title and line, centered, with a step label or a plain label above. */
export function HiwHeader({
  step,
  eyebrow,
  title,
  subtitle,
  className,
}: {
  step?: { step: string; label: string };
  eyebrow?: string;
  title: RichHeadingPart[] | string;
  subtitle?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("hiw-header", className)}>
      {step ? <StepLabel step={step.step} label={step.label} /> : null}
      {!step && eyebrow ? (
        <p className="hiw-step hiw-step-plain">{eyebrow}</p>
      ) : null}
      <h2 className="hiw-title">
        {typeof title === "string" ? title : <RichHeading parts={title} />}
      </h2>
      {subtitle ? <p className="hiw-subtitle">{subtitle}</p> : null}
    </div>
  );
}
