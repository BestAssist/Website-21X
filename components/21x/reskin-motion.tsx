"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * What rises into place: badges, titles, text and lists, cards and panels. When both a card and the
 * text inside it match, only the card moves, so each block enters as one piece.
 */
const TARGETS = [
  "[data-badge]",
  ".rounded-t-xl",
  "h1",
  "h2",
  "h3",
  "p",
  "ul",
  ".rk-grid > *",
  ".icon-steps-row > *",
  ".rk-card",
  ".rk-panel",
  ".rk-split-form",
  "[data-button]",
].join(",");

/**
 * Card rows enter in one of these patterns, changing from section to section: mostly from the
 * sides, zooming or flipping in; only one pattern rises from below.
 */
const CARD_PATTERNS = [
  "sides",
  "zoom",
  "flip",
  "down",
  "sides",
  "unfold",
  "flip-right",
] as const;
/** Section titles and panels change their entrance from section to section too. */
const TITLE_ENTRANCES = [
  "left",
  "zoom",
  "right",
  "fade",
  "up",
  "zoom-soft",
] as const;
const PANEL_ENTRANCES = ["zoom", "right", "left", "unfold"] as const;
/**
 * Text fades, slides a little from either side or settles from slightly larger; a rise comes up
 * only now and then, and text never blurs in.
 */
const TEXT_ENTRANCES = [
  "fade",
  "slide",
  "slide-right",
  "zoom-soft",
  "fade",
  "slide",
  "rise",
  "slide-right",
  "fade",
] as const;

/** Picks the entrance for one block: by what it is, which section it is in, and its place in a row. */
function entranceFor(el: HTMLElement, section: number, index: number): string {
  if (el.matches("[data-badge], .rounded-t-xl, [data-button]")) return "pop";
  if (el.matches(".rk-split-form")) return "right";
  if (el.matches("h1, h2"))
    return TITLE_ENTRANCES[section % TITLE_ENTRANCES.length];
  if (el.matches("p, ul, h3"))
    return TEXT_ENTRANCES[(section + index) % TEXT_ENTRANCES.length];
  if (el.matches(".rk-panel, .rk-card:not(.rk-row .rk-card)"))
    return PANEL_ENTRANCES[section % PANEL_ENTRANCES.length];
  const pattern = CARD_PATTERNS[section % CARD_PATTERNS.length];
  if (pattern === "sides") return index % 2 === 0 ? "left" : "right";
  return pattern;
}

/**
 * Scroll entrances for the reskinned pages, in the homepage's style: each block fades in and rises
 * into place as it comes on screen, blocks in the same row one after another, and plays again each
 * time the visitor scrolls back to it. Nothing moves with reduced motion turned on.
 */
export default function ReskinMotion() {
  // The older titles carry the site's word reveal (data-reveal), which hides them until it runs and
  // plays only once. On these pages the entrance below takes over, so the attribute is removed before
  // the word reveal looks for it (a child's layout effect runs before its parent's).
  useLayoutEffect(() => {
    document
      .querySelectorAll(".reskin-21x [data-reveal]")
      .forEach((el) => el.removeAttribute("data-reveal"));
  }, []);

  useEffect(() => {
    const root = document.querySelector(".reskin-21x");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const candidates = [...root.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (el) =>
        !el.closest(".rk-live, .hs-form-wrapper, .rv, [data-in]") &&
        el.offsetParent !== null,
    );
    const set = new Set(candidates);
    // Keep the outermost match only: a card moves with everything inside it.
    const elements = candidates.filter((el) => {
      for (
        let parent = el.parentElement;
        parent && parent !== root;
        parent = parent.parentElement
      ) {
        if (set.has(parent)) return false;
      }
      return true;
    });

    // Enters a little after its top comes on screen; resets only once it has fully left the screen,
    // so it plays again on the next visit and never flickers at the edge.
    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            (entry.target as HTMLElement).dataset.rk = "in";
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const leave = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (!entry.isIntersecting)
          (entry.target as HTMLElement).dataset.rk = "out";
    });

    const seed =
      [...window.location.pathname].reduce(
        (sum, ch) => sum + ch.charCodeAt(0),
        0,
      ) % 7;
    for (const el of elements) {
      // Siblings enter one after another: 120 ms apart, up to six.
      const siblings = el.parentElement
        ? [...el.parentElement.children].filter((child) =>
            set.has(child as HTMLElement),
          )
        : [];
      const index = Math.max(0, siblings.indexOf(el));
      el.style.setProperty("--rk-delay", `${Math.min(index, 6) * 120}ms`);
      // Which top-level section of the page it is in; the page's path shifts the mix, so pages differ.
      let top: Element = el;
      while (top.parentElement && top.parentElement !== root)
        top = top.parentElement;
      const section = [...root.children].indexOf(top) + seed;
      el.dataset.rkV = entranceFor(el, section, index);
      el.dataset.rk = "out";
    }
    // Start watching two frames later, so the hidden state is painted first and blocks already on
    // screen when the page opens play their entrance too.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() =>
        elements.forEach((el) => {
          enter.observe(el);
          leave.observe(el);
        }),
      );
    });
    return () => {
      cancelAnimationFrame(frame);
      enter.disconnect();
      leave.disconnect();
    };
  }, []);

  return null;
}
