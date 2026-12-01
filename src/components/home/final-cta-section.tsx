"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";

import { ImageNumber } from "@/components/common/image-number";
import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { Reveal } from "@/components/motion/reveal";
import { useFinePointer } from "@/lib/hooks/use-fine-pointer";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { finalCtaContent, type FinalCtaContent } from "@/lib/home";

/*
 * Closing call to action over a full-bleed landscape.
 *
 * Motion (three layers of depth):
 *   1. scroll  — the photo drifts and breathes (zoom) as the section passes
 *   2. pointer — the photo shifts against the mouse, so it reads as far away
 *   3. tilt    — the content tilts toward the mouse in 3D; eyebrow, heading and
 *                buttons sit at different depths (z) so they separate
 * Touch devices and reduced motion keep everything still.
 */

/** Depth (px) of each content layer inside the tilting stage. */
const DEPTH = { eyebrow: 20, heading: 45, tagline: 55, actions: 70 } as const;
const MAX_TILT = 4;

type FinalCtaSectionProps = {
  content?: FinalCtaContent;
};

export function FinalCtaSection({ content = finalCtaContent }: FinalCtaSectionProps) {
  const { id, eyebrow, heading, tagline, primaryCta, secondaryCta, image } = content;

  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  // 1. Scroll parallax (matches the reference design).
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.25, 1.08, 1.15]);

  // 2 + 3. Pointer: background moves against the mouse, content tilts toward it.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 50, damping: 20 });
  const bgShiftX = useTransform(smoothX, (v) => v * -24);
  const bgShiftY = useTransform(smoothY, (v) => v * -16);
  const tiltY = useTransform(smoothX, (v) => v * MAX_TILT * 2);
  const tiltX = useTransform(smoothY, (v) => v * -MAX_TILT * 2);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const animate = !reduceMotion;
  // 3D depth only where the tilt can happen (mouse/trackpad). On touch screens a
  // static z would just enlarge the layers through the perspective.
  const finePointer = useFinePointer();
  const depth = (z: number) => (animate && finePointer ? { z } : undefined);

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      // One full screen tall (grows only if the content ever needs more).
      className="grain relative flex min-h-svh items-center overflow-hidden bg-ink text-ivory"
    >
      {/* Background photo: scroll drift/zoom -> pointer shift -> image */}
      <motion.div style={animate ? { y: bgY, scale: bgScale } : undefined} className="absolute inset-0">
        <motion.div style={animate ? { x: bgShiftX, y: bgShiftY } : undefined} className="absolute inset-[-4%]">
          <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <ImageNumber page="home" n={8} className="left-4 top-28" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />
      {/* Soft centre vignette: keeps the gold/ivory text legible on bright photos,
          while the edges of the landscape stay luminous. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,color-mix(in_oklab,var(--color-ink)_45%,transparent),transparent_75%)]"
      />

      {/* Content on a 3D stage */}
      {/* More top than bottom padding: the fixed header covers the top of the section. */}
      <div className="relative z-10 w-full">
        <ResponsivePageContainer>
          <div className="pb-16 pt-24 text-center perspective-distant md:pb-20 md:pt-28 phone-landscape:pb-12 phone-landscape:pt-20">
            <motion.div
              style={animate ? { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" } : undefined}
              className="will-change-transform"
            >
              <Reveal style={depth(DEPTH.eyebrow)}>
                <p className="eyebrow text-gold">{eyebrow}</p>
              </Reveal>

              <Reveal delay={0.1} style={depth(DEPTH.heading)}>
                <h2 id={`${id}-heading`} className="mx-auto mt-5 max-w-5xl text-display-xl md:mt-6">
                  {heading.before}
                  <em className="text-gold">{heading.emphasis}</em>
                </h2>
              </Reveal>

              {/* Tagline: gold hairline, italic lead, then the supporting sentence */}
              <Reveal delay={0.2} style={depth(DEPTH.tagline)}>
                <div className="mx-auto mt-6 max-w-2xl md:mt-8">
                  <span aria-hidden="true" className="hairline mx-auto block w-40 md:w-56" />
                  <p className="mt-4 font-display text-lg italic text-ivory sm:text-xl md:mt-5 md:text-2xl">{tagline.lead}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/80 text-balance sm:text-[0.95rem] md:text-lg">
                    {tagline.body}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.32} style={depth(DEPTH.actions)}>
                <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4 md:mt-9">
                  <Button href={primaryCta.href} variant="gold" size="lg">
                    {primaryCta.label}
                  </Button>
                  <Button href={secondaryCta.href} variant="outline-light" size="lg">
                    {secondaryCta.label}
                  </Button>
                </div>
              </Reveal>
            </motion.div>
          </div>
        </ResponsivePageContainer>
      </div>
    </section>
  );
}
