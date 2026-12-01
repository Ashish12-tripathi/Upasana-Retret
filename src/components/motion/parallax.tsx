"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef, type RefObject } from "react";

import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

/**
 * Scroll-linked vertical drift for layered parallax: the element moves from
 * +distance to -distance px while it crosses the viewport.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  distance = 80,
): [RefObject<T | null>, MotionValue<number>] {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return [ref, y];
}

type ParallaxImageProps = {
  /** Omit to show a brand-coloured placeholder until a photo is supplied. */
  src?: string;
  alt: string;
  /** Size the frame with aspect-ratio/width classes. */
  className?: string;
  /** Parallax travel in px. */
  distance?: number;
  /** `sizes` hint for responsive image loading. */
  sizes: string;
  /** Placeholder background (Tailwind classes) when `src` is missing. */
  placeholderClassName?: string;
  /** CSS object-position for the crop, e.g. "50% 40%". */
  position?: string;
  /** Slowly zoom the photo while the pointer is over it. */
  hoverZoom?: boolean;
};

/** Photo that drifts inside its frame as the page scrolls. */
export function ParallaxImage({
  src,
  alt,
  className,
  distance = 60,
  sizes,
  placeholderClassName = "bg-forest-deep",
  position,
  hoverZoom = false,
}: ParallaxImageProps) {
  const [ref, y] = useParallax(distance);
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div ref={ref} className={cn("group/photo relative overflow-hidden", className)}>
      {/* Taller than the frame (124%) so the drift never shows an edge. */}
      <motion.div style={reduceMotion ? undefined : { y }} className="absolute inset-x-0 top-[-12%] h-[124%]">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            style={position ? { objectPosition: position } : undefined}
            className={cn(
              "object-cover",
              hoverZoom && "transition-transform duration-[1.4s] ease-out-expo group-hover/photo:scale-[1.06]",
            )}
          />
        ) : (
          <div role="img" aria-label={alt} className={cn("absolute inset-0", placeholderClassName)} />
        )}
      </motion.div>
    </div>
  );
}
