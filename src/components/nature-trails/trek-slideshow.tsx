"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { ImageNumber, type ImageNo } from "@/components/common/image-number";
import type { TrekSlide } from "@/lib/nature-trails";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

type TrekSlideshowProps = {
  slides: readonly TrekSlide[];
  /** Seconds per photo. */
  interval: number;
  /** Temporary review badge of the first slide; each next slide counts up (see ImageNumber). */
  imageNo?: ImageNo;
  className?: string;
};

/*
 * Photo slideshow: the photos are stacked and cross-fade every few seconds, each settling
 * with a slow, slight zoom. It pauses while hovered or focused, and does not auto-advance
 * for reduced-motion visitors (the dots still switch photos). Every photo is in the HTML.
 */
export function TrekSlideshow({ slides, interval, imageNo, className }: TrekSlideshowProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion || slides.length < 2) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), interval * 1000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, slides.length, interval]);

  return (
    <div
      className={cn("relative overflow-hidden bg-forest-deep", className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, index) => {
        const isActive = index === active;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-opacity duration-1200 ease-in-out motion-reduce:duration-300",
              isActive ? "z-10 opacity-100" : "z-0 opacity-0",
            )}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={90}
              loading={index === 0 ? "eager" : "lazy"}
              className={cn(
                "object-cover transition-[scale] duration-6000 ease-out motion-reduce:scale-100!",
                isActive ? "scale-100" : "scale-[1.06]",
              )}
              style={slide.position ? { objectPosition: slide.position } : undefined}
            />
            {imageNo && <ImageNumber page={imageNo.page} n={imageNo.n + index} className="left-3 top-3" />}
          </div>

        );
      })}

      {/* Soft base shade so the dots read on any photo */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-24 bg-linear-to-t from-ink/45 to-transparent" />

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-4 z-30 flex justify-center gap-2.5">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show photo ${index + 1} of ${slides.length}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
            className="group/dot flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-gold"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-[width,background-color] duration-500 ease-out-expo",
                index === active ? "w-6 bg-gold" : "w-1.5 bg-snow/70 group-hover/dot:bg-snow",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
