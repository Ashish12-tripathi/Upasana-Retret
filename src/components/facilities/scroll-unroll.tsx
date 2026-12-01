"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

/*
 * Unrolls a hanging scroll once when it comes into view: the paper is revealed from the
 * top down (clip-path) while the bottom roller travels down with the opening edge.
 *
 * Mark the children: `data-unroll-paper` on the paper, `data-unroll-roller` on the
 * bottom roller. The paper's height is measured into `--unroll-h` so the roller starts
 * exactly at the top. Layout never changes (no height animation), so nothing below moves.
 *
 * The closed start state applies only when JavaScript runs AND motion is allowed, so the
 * scroll is always fully visible without JavaScript and for reduced-motion visitors.
 * Only clip-path and translate animate.
 */

// useLayoutEffect warns during server rendering; it only matters in the browser.
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ScrollUnroll({ children, delay = 0.35 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [unrolled, setUnrolled] = useState(false);

  // Keep --unroll-h equal to the paper's height (before paint, and on resize).
  useIsomorphicLayoutEffect(() => {
    const wrapper = ref.current;
    const paper = wrapper?.querySelector<HTMLElement>("[data-unroll-paper]");
    if (!wrapper || !paper) return;
    const update = () => wrapper.style.setProperty("--unroll-h", `${paper.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(paper);
    return () => observer.disconnect();
  }, []);

  // Unroll once, when the scroll is well into view.
  useEffect(() => {
    const wrapper = ref.current;
    if (!wrapper) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        // Wait two frames so the closed position (which needs --unroll-h) is painted
        // before the opening starts, even when the scroll is in view on page load.
        requestAnimationFrame(() => requestAnimationFrame(() => setUnrolled(true)));
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-unrolled={unrolled ? "" : undefined}
      style={{ "--unroll-delay": `${delay}s` } as CSSProperties}
      className={cn(
        "relative transform-3d",
        // Transitions switch on only when unrolling starts, so setting the closed
        // position (after measuring) is instant and never animates the wrong way.
        // Paper: closed to a line at the top, then opens downward.
        "data-unrolled:**:data-unroll-paper:motion-safe:transition-[clip-path] data-unrolled:**:data-unroll-paper:motion-safe:duration-1800 data-unrolled:**:data-unroll-paper:motion-safe:ease-[cubic-bezier(0.65,0,0.25,1)] data-unrolled:**:data-unroll-paper:motion-safe:delay-(--unroll-delay)",
        // Side/bottom insets are negative so the paper's drop shadow is never clipped.
        "**:data-unroll-paper:motion-safe:[@media(scripting:enabled)]:[clip-path:inset(0_-60px_100%_-60px)]",
        "data-unrolled:**:data-unroll-paper:[clip-path:inset(0_-60px_-80px_-60px)]!",
        // Bottom roller: starts at the top roller, travels down with the opening edge.
        "data-unrolled:**:data-unroll-roller:motion-safe:transition-[translate] data-unrolled:**:data-unroll-roller:motion-safe:duration-1800 data-unrolled:**:data-unroll-roller:motion-safe:ease-[cubic-bezier(0.65,0,0.25,1)] data-unrolled:**:data-unroll-roller:motion-safe:delay-(--unroll-delay)",
        "**:data-unroll-roller:motion-safe:[@media(scripting:enabled)]:-translate-y-(--unroll-h,0px)",
        "data-unrolled:**:data-unroll-roller:translate-y-0!",
      )}
    >
      {children}
    </div>
  );
}
