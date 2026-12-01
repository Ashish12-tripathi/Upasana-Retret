"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

/*
 * Horizontal sibling of ScrollUnroll: unrolls a scroll once, left to right, when it comes
 * into view. The paper is revealed from the left edge (clip-path) while the right roller
 * travels across with the opening edge.
 *
 * Mark the children: `data-unroll-paper` on the paper, `data-unroll-roller` on the
 * right roller. The paper's width is measured into `--unroll-w` so the roller starts
 * right beside the left one. Layout never changes, so nothing around it moves.
 *
 * The closed start state applies only when JavaScript runs AND motion is allowed, so the
 * scroll is always open without JavaScript and for reduced-motion visitors.
 * Only clip-path and translate animate; transitions switch on only when unrolling
 * starts, so placing the roller at its start (after measuring) is instant.
 */

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ScrollUnrollX({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [unrolled, setUnrolled] = useState(false);

  // Keep --unroll-w equal to the paper's width (before paint, and on resize).
  useIsomorphicLayoutEffect(() => {
    const wrapper = ref.current;
    const paper = wrapper?.querySelector<HTMLElement>("[data-unroll-paper]");
    if (!wrapper || !paper) return;
    const update = () => wrapper.style.setProperty("--unroll-w", `${paper.offsetWidth}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(paper);
    return () => observer.disconnect();
  }, []);

  // Unroll once, when the scroll is well into view (two frames after, so the closed
  // position is painted first even if it is already in view on load).
  useEffect(() => {
    const wrapper = ref.current;
    if (!wrapper) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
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
      className={cn(
        "relative flex items-stretch",
        // Paper: closed to a line at the left, then opens to the right. Negative insets
        // keep its drop shadow unclipped once open.
        "**:data-unroll-paper:motion-safe:[@media(scripting:enabled)]:[clip-path:inset(-24px_100%_-48px_0)]",
        "data-unrolled:**:data-unroll-paper:[clip-path:inset(-24px_-48px_-48px_0)]!",
        "data-unrolled:**:data-unroll-paper:motion-safe:transition-[clip-path] data-unrolled:**:data-unroll-paper:motion-safe:duration-1600 data-unrolled:**:data-unroll-paper:motion-safe:ease-[cubic-bezier(0.65,0,0.25,1)] data-unrolled:**:data-unroll-paper:motion-safe:delay-300",
        // Right roller: starts beside the left roller, travels right with the opening edge.
        "**:data-unroll-roller:motion-safe:[@media(scripting:enabled)]:-translate-x-(--unroll-w,0px)",
        "data-unrolled:**:data-unroll-roller:translate-x-0!",
        "data-unrolled:**:data-unroll-roller:motion-safe:transition-[translate] data-unrolled:**:data-unroll-roller:motion-safe:duration-1600 data-unrolled:**:data-unroll-roller:motion-safe:ease-[cubic-bezier(0.65,0,0.25,1)] data-unrolled:**:data-unroll-roller:motion-safe:delay-300",
        className,
      )}
    >
      {children}
    </div>
  );
}
