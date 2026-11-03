"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * True while the element is on screen. It turns on once `threshold` of the element is visible
 * and off only after the element has fully left, so entrances replay each time a visitor
 * scrolls back to the section, without flickering at the edge.
 */
export function useInView<T extends Element>({ threshold = 0.2, once = false } = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // A fast scroll can deliver several updates at once; only the newest one tells where the element is now.
        const entry = entries[entries.length - 1];
        if (entry.intersectionRatio >= threshold) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!entry.isIntersecting) {
          setInView(false);
        }
      },
      { threshold: [0, threshold] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref, inView] as const;
}

/**
 * Wraps content whose `.rv` children (or itself) animate in when scrolled into view.
 * Entrances are set with classes in globals.css: rv-up, rv-down, rv-left, rv-right, rv-unfold, rv-pop.
 */
export function Reveal({
  className,
  style,
  threshold,
  once,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  threshold?: number;
  once?: boolean;
  children: ReactNode;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold, once });
  return (
    <div ref={ref} data-in={inView} className={className} style={style}>
      {children}
    </div>
  );
}
