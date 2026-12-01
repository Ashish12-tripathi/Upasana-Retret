"use client";

import {
  motion,
  MotionConfig,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";

import { ImageNumber, type ImageNo } from "@/components/common/image-number";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

/*
 * Framed photo card: a bright white "light strip" border with a soft glow, the photo
 * shown in full at the top (rounded, inset inside the frame), and the title,
 * description and "Explore →" below it — nothing covers the photo.
 *
 * Effects:
 * - 3D tilt toward the mouse (spring smoothed), back to flat on leave; the text floats
 *   slightly forward (translateZ) for depth. A soft glare follows the cursor on the photo.
 * - Hover / keyboard focus: the card lifts, the white glow brightens, the photo slowly
 *   zooms, the gold underline grows and the arrow slides right.
 * - Entrance: rises in once with a slight backward tilt, staggered by `index`.
 *
 * Tilt and glare run for mouse pointers only (touch gets the lift); reduced motion gets
 * a plain fade. Only transform and opacity animate (the glow brightens via an overlay's
 * opacity). The lift uses the CSS `translate` property, which composes with motion's
 * `transform` (rotate) instead of fighting it.
 */

const MotionLink = motion.create(Link);

/** Maximum tilt in degrees. */
const TILT = 8;
const SPRING = { stiffness: 150, damping: 18, mass: 0.6 };

export type TiltCardProps = {
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
  /** Omit to show the brand gradient instead of a photo. */
  image?: { src: string; alt: string; /** CSS object-position for the crop. */ position?: string };
  /** next/image `sizes` for the photo's width in the layout. */
  sizes: string;
  /** Position in its row, used to stagger the entrance. */
  index?: number;
  /** Temporary review badge for the photo (see ImageNumber). */
  imageNo?: ImageNo;
  className?: string;
};

export function TiltCard({ href, title, description, ctaLabel, image, sizes, index = 0, imageNo, className }: TiltCardProps) {
  // Hydration-safe: tilt and glare are added right after the first render.
  const reduceMotion = usePrefersReducedMotion();

  // Pointer position over the card, 0…1 on each axis (0.5 = centre).
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING);
  const sy = useSpring(py, SPRING);
  const rotateY = useTransform(sx, [0, 1], [-TILT, TILT]);
  const rotateX = useTransform(sy, [0, 1], [TILT, -TILT]);

  // Glare follows the cursor; fades in on enter.
  const glareX = useTransform(sx, (v) => `${v * 100}%`);
  const glareY = useTransform(sy, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.5), transparent 55%)`;
  const glareOpacity = useSpring(0, { stiffness: 120, damping: 20 });

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    glareOpacity.set(1);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    // Entrance: rises in with a slight backward 3D tilt, once, staggered by index.
    // reducedMotion="user": reduced-motion visitors get the fade without the movement.
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 48, rotateX: 15 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, delay: 0.15 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={cn("h-full transform-3d", className)}
      >
        <MotionLink
          href={href}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          style={reduceMotion ? undefined : { rotateX, rotateY }}
          className={cn(
            "group/card relative flex h-full flex-col rounded-[1.75rem] p-2.5 transform-3d md:p-3",
            // White light-strip frame on a faintly brighter card surface.
            "border-[3px] border-white bg-snow/45",
            // Phones: no drop shadow (in the swipe row it reads as a darker band under the cards).
            "shadow-[0_0_0_1px_rgb(255_255_255/0.9),0_0_16px_rgb(255_255_255/0.85),inset_0_0_10px_rgb(255_255_255/0.6)]",
            "md:shadow-[0_0_0_1px_rgb(255_255_255/0.9),0_0_16px_rgb(255_255_255/0.85),inset_0_0_10px_rgb(255_255_255/0.6),0_18px_32px_-24px_oklch(0.3_0.05_60/0.3)]",
            // Lift (CSS translate composes with the motion rotate). Hover, keyboard focus and tap.
            "transition-[translate] duration-700 ease-out-expo hover:-translate-y-2 focus-visible:-translate-y-2 active:-translate-y-1.5",
            "hover:will-change-transform",
            "focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-gold",
          )}
        >
          {/* Brighter glow on hover/focus: an overlay whose opacity rises (no animated box-shadow). */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-0.75 rounded-[1.75rem] opacity-0 shadow-[0_0_0_2px_rgb(255_255_255),0_0_28px_6px_rgb(255_255_255/0.95)] transition-opacity duration-700 group-hover/card:opacity-100 group-focus-visible/card:opacity-100"
          />

          {/* Photo, shown in full (3:2, the shape of the photos) and inset in the frame */}
          <span className="relative block aspect-3/2 overflow-hidden rounded-[1.25rem] bg-forest-deep">
            {image && (
              <span className="absolute inset-0 transition-[scale] duration-1200 ease-out-expo group-hover/card:scale-105 group-focus-visible/card:scale-105">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  quality={90}
                  className="object-cover"
                  style={image.position ? { objectPosition: image.position } : undefined}
                />
              </span>
            )}
            {/* Cursor glare */}
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                style={{ backgroundImage: glare, opacity: glareOpacity }}
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
              />
            )}
            {image && imageNo && <ImageNumber {...imageNo} />}

          </span>

          {/* Text below the photo, floating slightly forward while the card tilts */}
          <span className="flex flex-1 flex-col px-2.5 pb-3 pt-5 transform-[translateZ(30px)] md:px-3 md:pt-6">
            <span className="font-display text-display-sm leading-tight text-forest">{title}</span>
            {/* Two-line minimum so the Explore links line up across a row. */}
            <span className="mt-2 min-h-[2lh] text-sm leading-relaxed text-muted-foreground">{description}</span>
            <CardCta label={ctaLabel} />
          </span>
        </MotionLink>
      </motion.div>
    </MotionConfig>
  );
}

/** "Explore →": arrow slides right, gold underline grows on hover/focus. */
function CardCta({ label }: { label: string }) {
  return (
    <span className="eyebrow mt-4 inline-flex items-center gap-2 self-start text-2xs text-forest">
      <span className="relative pb-1">
        {label}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-[scale] duration-700 ease-out-expo group-hover/card:scale-x-100 group-focus-visible/card:scale-x-100"
        />
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="size-3.5 -translate-y-px text-gold transition-[translate] duration-700 ease-out-expo group-hover/card:translate-x-1.5 group-focus-visible/card:translate-x-1.5"
      >
        <path d="M5 12h14m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
