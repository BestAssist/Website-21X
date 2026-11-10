import React from "react";
import type { RichHeadingPart } from "@/sanity/home-types";

/**
 * Renders a heading composed of `RichHeadingPart` runs. Each `highlight: true`
 * part is wrapped in `<span className="text-[#006FFF]">` (brand blue). When a
 * part has `lineBreakAfter: true`, a `<br />` is inserted after that run.
 *
 * Whitespace is preserved exactly — Sanity values like `"Convert leads into "`
 * include their trailing space intentionally so consecutive runs read naturally.
 */
/**
 * Wraps each "21X" in `<span className="rk-21x">`, so the 21X styles can show the name in green
 * (see components/21x/reskin.css); elsewhere the span has no style.
 */
export function Text21X({ text }: { text: string | null | undefined }) {
  // Sanity can leave a run empty (null); render nothing for it rather than failing the page.
  if (typeof text !== "string" || text.length === 0) return null;
  const pieces = text.split(/(21X)/);
  if (pieces.length === 1) return <>{text}</>;
  return (
    <>
      {pieces.map((piece, index) =>
        piece === "21X" ? (
          <span key={index} className="rk-21x">
            21X
          </span>
        ) : (
          piece
        ),
      )}
    </>
  );
}

export function RichHeading({
  parts,
}: {
  parts?: RichHeadingPart[] | null;
}) {
  const runs = parts ?? [];
  return (
    <>
      {runs.map((part, index) => {
        const inner = part.highlight ? (
          <span className="text-[#009a44]">
            <Text21X text={part.text} />
          </span>
        ) : (
          <Text21X text={part.text} />
        );
        return (
          <React.Fragment key={`${index}-${part.text}`}>
            {inner}
            {part.lineBreakAfter ? <br /> : null}
          </React.Fragment>
        );
      })}
    </>
  );
}
