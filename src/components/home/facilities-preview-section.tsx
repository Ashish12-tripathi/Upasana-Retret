"use client";

import Image from "next/image";
import Link from "next/link";

import { ImageNumber } from "@/components/common/image-number";
import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import Spacer from "@/components/layout/spacer";
import { Reveal } from "@/components/motion/reveal";
import { SectionLabel } from "@/components/motion/section-label";
import { TiltCard } from "@/components/motion/tilt-card";
import {
  facilitiesPreviewContent,
  type FacilitiesPreviewContent,
  type FacilityCard,
  type FacilityCardSize,
} from "@/lib/home";
import { cn } from "@/lib/utils/cn";

/*
 * Facilities teaser: a bento grid of cards, each linking to its section on the
 * Facilities page, plus a button to the whole page.
 *
 * Layout:
 *   header  — title left, description right in the same row (laptops); stacked below
 *   cards   — phones: a swipeable row of cards (scroll-snap)
 *   tablets and small laptops — two columns, large cards spanning both
 *   desktops (xl) — four columns: the feature card two rows tall, the rest around
 *             it, sized to the viewport height (at least 32rem so text always fits)
 *   button  — centred below the cards on every screen (full width on phones)
 *
 * Motion: header and cards reveal on scroll (staggered); each card tilts in 3D with
 * a light sheen under the mouse; on hover/focus the photo zooms and the arrow
 * turns toward its destination. Touch and reduced motion
 * keep the cards flat (handled by TiltCard and the global reduced-motion rule).
 */

/** Where each card sits in the grid (wrapper) and how tall it is (card). */
const LAYOUT: Record<FacilityCardSize, { cell: string; card: string }> = {
  // Phones in landscape: a 16:9 card would be taller than the screen; use the wide shape.
  feature: { cell: "md:col-span-2 xl:row-span-2", card: "md:aspect-16/9 max-xl:phone-landscape:aspect-21/9" },
  wide: { cell: "md:col-span-2", card: "md:aspect-21/9" },
  compact: { cell: "", card: "md:aspect-square" },
  panel: { cell: "", card: "md:aspect-square" },
};

type FacilitiesPreviewSectionProps = {
  content?: FacilitiesPreviewContent;
};

export function FacilitiesPreviewSection({ content = facilitiesPreviewContent }: FacilitiesPreviewSectionProps) {
  const { id, label, heading, description, cta, swipeHint, cards } = content;
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="relative overflow-hidden bg-ivory">
      <Spacer />
      <ResponsivePageContainer>
        {/* Header: title on the left, summary on the right in the same row (laptops) */}
        <div className="grid gap-3 sm:gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel label={label} rule={false} className="max-lg:justify-center" />
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id={headingId}
                className="mt-5 max-w-2xl text-display-md text-forest max-lg:mx-auto max-lg:mt-3 max-lg:text-center md:text-display-lg max-md:text-[1.55rem] lg:text-display-md"
              >
                {heading.before}
                <em className="text-emerald">{heading.emphasis}</em>
              </h2>
            </Reveal>
          </div>

          {/* Bottom-aligned with the heading, wide enough to sit in the heading's row */}
          <Reveal delay={0.2} className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground max-md:mx-auto max-md:max-w-[21rem] max-sm:text-[0.9rem] lg:pb-1.5 lg:text-sm xl:text-[0.95rem]">
              {description}
            </p>
          </Reveal>
        </div>

        <p aria-hidden="true" className="eyebrow mt-7 flex items-center justify-center gap-3 text-3xs text-moss md:hidden">
          {swipeHint}
          <ArrowIcon className="size-3.5" />
        </p>

        {/* Cards: swipe row on phones, bento grid from tablets up */}
        <ul
          className={cn(
            "mt-4 md:mt-12 lg:mt-14",
            // Phones: horizontal scroll-snap row that bleeds to the screen edges.
            "max-md:-mx-gutter max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:px-gutter max-md:pb-4 max-md:scroll-px-gutter",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "md:grid md:grid-cols-2 md:gap-5 xl:h-[max(32rem,min(72svh,42rem))] xl:grid-cols-4 xl:grid-rows-2 xl:gap-6",
          )}
        >
          {cards.map((card, index) => (
            <li
              key={card.href}
              className={cn(
                "max-md:w-[min(82%,22rem)] max-md:shrink-0 max-md:snap-start",
                LAYOUT[card.size].cell,
              )}
            >
              <Reveal delay={0.08 * index} className="h-full">
                <TiltCard max={5} glare className="h-full" stageClassName="relative h-full">
                  <FacilityCardLink card={card} number={4 + index} />
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Button centred below the cards on every screen size (full width on phones) */}
        <Reveal className="mt-8 md:mt-12 lg:mt-14">
          <div className="flex justify-center">
            <Button href={cta.href} variant="outline-dark" size="lg" fullWidth="mobile">
              {cta.label}
              <ArrowIcon className="transition-transform duration-500 ease-out-expo group-hover/button:translate-x-1.5" />
            </Button>
          </div>
        </Reveal>
      </ResponsivePageContainer>
      <Spacer />
    </section>
  );
}

/* ---------------------------------------------------------------- Card */

const cardBase =
  // Phones: height follows the content (min 22rem); cards in the row stretch to match.
  "group/card relative flex h-full min-h-88 w-full flex-col justify-between overflow-hidden text-ivory shadow-float md:min-h-0 xl:aspect-auto " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function FacilityCardLink({ card, number }: { card: FacilityCard; number: number }) {
  const { size, kicker, title, text, href, image, highlights } = card;
  // Photo cards need an image file; anything else renders as the text panel.
  const photo = size !== "panel" && image?.src ? { ...image, src: image.src } : null;
  const isPanel = !photo;
  const isFeature = size === "feature";

  return (
    <Link href={href} className={cn(cardBase, LAYOUT[size].card, isPanel ? "grain bg-forest-deep" : "bg-ink")}>
      {!photo ? (
        <LeafMark />
      ) : (
        <>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={
              isFeature || size === "wide"
                ? "(min-width: 1024px) 46vw, (min-width: 768px) 92vw, 82vw"
                : "(min-width: 1024px) 23vw, (min-width: 768px) 46vw, 82vw"
            }
            style={{ objectPosition: photo.position }}
            className="object-cover transition-transform duration-1600 ease-out-expo group-hover/card:scale-108 group-focus-visible/card:scale-108"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-card-veil" />
          <ImageNumber page="home" n={number} />
        </>
      )}

      {/* Top row: kicker, arrow badge */}
      <div className="relative flex items-start justify-between gap-3 p-5 md:p-6 xl:p-5 2xl:p-6">
        <span className="eyebrow bg-ink/55 px-3 py-1.5 text-3xs text-ivory/90 backdrop-blur-sm">{kicker}</span>
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-ivory/40 bg-ink/25 backdrop-blur-sm transition-all duration-500 ease-out-expo group-hover/card:border-gold group-hover/card:bg-gold group-hover/card:text-ink group-focus-visible/card:border-gold group-focus-visible/card:bg-gold group-focus-visible/card:text-ink md:size-11"
        >
          <ArrowIcon className="size-4 -rotate-45 transition-transform duration-500 ease-out-expo group-hover/card:rotate-0 group-focus-visible/card:rotate-0" />
        </span>
      </div>

      {/* Bottom: title, text, highlights */}
      <div className="relative p-5 pt-0 transition-transform duration-700 ease-out-expo group-hover/card:-translate-y-1 md:p-6 md:pt-0 xl:p-5 xl:pt-0 2xl:p-6 2xl:pt-0">
        <h3
          className={cn(
            "font-display leading-tight text-balance",
            isFeature ? "text-[1.625rem] sm:text-3xl md:text-4xl 2xl:text-5xl" : "text-[1.375rem] sm:text-2xl 2xl:text-3xl",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed text-ivory/80 md:mt-2.5",
            isFeature ? "max-w-md md:text-[0.95rem]" : "max-w-sm",
          )}
        >
          {text}
        </p>
        {highlights && highlights.length > 0 && (
          // Hidden in the compact desktop grid, where the card is too small for them.
          <ul className="mt-4 flex flex-wrap gap-1.5 xl:hidden">
            {highlights.map((item) => (
              <li key={item} className="eyebrow border border-ivory/20 px-2.5 py-1 text-3xs tracking-[0.2em] text-ivory/80">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}

/* ---------------------------------------------------------------- Icons */

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M4 12h15m-5-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Large faint leaf behind the text-only card, so it reads as designed rather than empty. */
function LeafMark() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      aria-hidden="true"
      className="pointer-events-none absolute -right-8 -top-4 size-56 text-gold/15 transition-transform duration-1600 ease-out-expo group-hover/card:rotate-6 group-hover/card:scale-105 md:size-64"
    >
      <path d="M20 100C20 50 55 18 105 15c-2 50-34 85-85 85Z" />
      <path d="M20 100 78 42" />
      <path d="M45 75c8-2 16-1 24 3M58 62c7-3 15-3 22 0M70 50c6-3 13-4 19-2M38 82c-1-8 0-15 4-22M52 68c-2-7-2-14 1-20M64 56c-2-6-2-12 0-17" />
    </svg>
  );
}
