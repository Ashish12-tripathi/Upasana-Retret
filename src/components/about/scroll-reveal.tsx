"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type ScrollRevealProps = {
  children: ReactNode;
  /** Seconds before the reveal starts (for staggering siblings). */
  delay?: number;
  className?: string;
};

/**
 * Fades and lifts its children in, once, when they scroll into view
 * (IntersectionObserver, no animation library).
 *
 * The hidden start state is applied only when JavaScript runs AND motion is allowed
 * (`[@media(scripting:enabled)]` + `motion-safe:`), so text is always visible without
 * JavaScript and for reduced-motion visitors. Children are server-rendered.
 */
export function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? "" : undefined}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={cn(
        "motion-safe:transition-[opacity,translate] motion-safe:duration-1000 motion-safe:ease-out-expo",
        "motion-safe:[@media(scripting:enabled)]:translate-y-7 motion-safe:[@media(scripting:enabled)]:opacity-0",
        "data-revealed:translate-y-0! data-revealed:opacity-100!",
        className,
      )}
    >
      {children}
    </div>
  );
}
