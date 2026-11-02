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
          <span className="text-[#009a44]">{part.text}</span>
        ) : (
          part.text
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
