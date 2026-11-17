import Link from "next/link";
import type { CSSProperties } from "react";
import Button from "@/components/_ui/button";
import Badge from "@/components/_ui/badge";
import { DEFAULT_HERO_BUTTONS_CONTENT } from "@/components/how-it-works/hero-buttons";
import type { HeroButtonsContent } from "@/sanity/how-it-works-types";
import { PRODUCT_CRMS, PRODUCT_HERO } from "@/data/product-21x";
import { LIVE_CALL_FIELD } from "@/data/home-21x";
import { LiveCallField } from "../live-call-field";
import ReskinHero from "../reskin-hero";
import { HiwIcon, OUTCOME_ICONS, SOURCE_ICONS, iconFor } from "./icons";
import "./hiw.css";

/** Row centers in the diagram's 1000 x 360 drawing: five sources on the left, four outcomes on the right. */
const SOURCE_Y = [40, 110, 180, 250, 320];
const OUTCOME_Y = [54, 138, 222, 306];
const CORE = { x: 500, y: 180 };

const isExternal = (href: string) => /^https?:/.test(href);

/**
 * The Product page opening (V12): the badge, headline, platform line, buttons and two numbers, then
 * the flow: every lead source runs into the 21X AI agent and out to the outcomes, with light
 * travelling along each line, and the CRMs 21X works with under it.
 */
export default function HiwHero({
  buttons,
}: {
  buttons?: HeroButtonsContent | null;
}) {
  const { sources, outcomes } = PRODUCT_HERO;
  const primary = buttons?.primaryCta?.label
    ? buttons.primaryCta
    : DEFAULT_HERO_BUTTONS_CONTENT.primaryCta;
  const secondary = buttons?.secondaryCta?.label
    ? buttons.secondaryCta
    : DEFAULT_HERO_BUTTONS_CONTENT.secondaryCta;

  const sourcePaths = SOURCE_Y.slice(0, sources.length).map(
    (y) => `M300 ${y} C 400 ${y}, 400 ${CORE.y}, ${CORE.x - 56} ${CORE.y}`,
  );
  const outcomePaths = OUTCOME_Y.slice(0, outcomes.length).map(
    (y) => `M${CORE.x + 56} ${CORE.y} C 600 ${CORE.y}, 600 ${y}, 700 ${y}`,
  );

  return (
    <ReskinHero className="hiw-hero">
      <div className="px-global">
        <div className="max-w-global mx-auto flex flex-col items-center">
          <div className="flex flex-col items-center gap-4 text-center">
            <Badge text={PRODUCT_HERO.eyebrow} />
            <h1 className="hiw-hero-title">
              {PRODUCT_HERO.title.start}
              <span className="rk-21x">{PRODUCT_HERO.title.mark}</span>
            </h1>
            <p className="hiw-hero-line">{PRODUCT_HERO.subtitle}</p>
            {/* The live call pill in place of the two buttons (Khalid, 11/17 1:13 pm); show: false brings them back. */}
            {LIVE_CALL_FIELD.show ? (
              <div className="design-21x mt-3 flex w-full justify-center bg-transparent">
                <LiveCallField />
              </div>
            ) : (
              <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row">
                {primary ? (
                  <Link
                    href={primary.href || "/try"}
                    target={
                      isExternal(primary.href || "") ? "_blank" : undefined
                    }
                  >
                    <Button variant="primary">{primary.label}</Button>
                  </Link>
                ) : null}
                {secondary ? (
                  <Link
                    href={secondary.href || "/contact"}
                    target={
                      isExternal(secondary.href || "") ? "_blank" : undefined
                    }
                  >
                    <Button variant="secondary">{secondary.label}</Button>
                  </Link>
                ) : null}
              </div>
            )}
            <dl className="hiw-stats">
              {PRODUCT_HERO.stats.map((stat) => (
                <div key={stat.value}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hiw-flowmap rk-card">
            <p className="hiw-flow-label hiw-flow-label-in">
              {PRODUCT_HERO.sourcesLabel}
            </p>
            <p className="hiw-flow-label hiw-flow-label-out">
              {PRODUCT_HERO.outcomesLabel}
            </p>
            <svg
              className="hiw-flowmap-lines"
              viewBox="0 0 1000 360"
              preserveAspectRatio="none"
              aria-hidden
            >
              {[...sourcePaths, ...outcomePaths].map((d, index) => (
                <path
                  key={`line-${index}`}
                  d={d}
                  className="hiw-line"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {[...sourcePaths, ...outcomePaths].map((d, index) => {
                const outgoing = index >= sourcePaths.length;
                const order = outgoing ? index - sourcePaths.length : index;
                return (
                  <circle
                    key={`pulse-${index}`}
                    r="4"
                    className={
                      outgoing ? "hiw-pulse hiw-pulse-out" : "hiw-pulse"
                    }
                    style={
                      {
                        offsetPath: `path("${d}")`,
                        animationDelay: `-${((outgoing ? 1.3 : 0) + order * 0.45).toFixed(2)}s`,
                      } as CSSProperties
                    }
                  />
                );
              })}
            </svg>

            <ul className="hiw-flow-col hiw-flow-sources">
              {sources.map((source) => (
                <li key={source} className="hiw-node">
                  <span className="hiw-node-icon">
                    <HiwIcon
                      name={iconFor(source, [
                        [/database|existing/i, "database"],
                        ...SOURCE_ICONS,
                      ])}
                    />
                  </span>
                  {source}
                </li>
              ))}
            </ul>

            <div className="hiw-core">
              <span className="hiw-core-ring" aria-hidden />
              <span className="hiw-core-ring hiw-core-ring-2" aria-hidden />
              <span className="hiw-core-mark">{PRODUCT_HERO.core.mark}</span>
              <span className="hiw-core-sub">{PRODUCT_HERO.core.label}</span>
            </div>

            <ul className="hiw-flow-col hiw-flow-outcomes">
              {outcomes.map((outcome) => (
                <li key={outcome} className="hiw-node hiw-node-out">
                  <span className="hiw-node-icon">
                    <HiwIcon
                      name={iconFor(
                        outcome,
                        [[/task|complete/i, "check"], ...OUTCOME_ICONS],
                        "check",
                      )}
                    />
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          <div className="hiw-crms">
            <p className="hiw-crms-title">{PRODUCT_CRMS.title}</p>
            <ul>
              {PRODUCT_CRMS.logos.map((logo) => (
                <li key={logo.name} title={logo.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small brand marks at fixed sizes */}
                  <img
                    src={logo.src}
                    alt={logo.name}
                    width={Math.round(
                      (logo.width / logo.height) * logo.display,
                    )}
                    height={logo.display}
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
            <p className="hiw-crms-more">{PRODUCT_CRMS.more}</p>
          </div>
        </div>
      </div>
    </ReskinHero>
  );
}
