"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { ImageNumber } from "@/components/common/image-number";
import { spaQuoteContent, treatmentWheelContent, type SpaQuoteContent } from "@/lib/ayurvedic-spa";

import { FIRST_WHEEL_IMAGE_NO } from "./treatment-wheel";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

type SpaQuoteSectionProps = {
  content?: SpaQuoteContent;
};

/** Scroll progress (0-1) over which the words light up, and then the tagline appears. */
const WORDS_RANGE: [number, number] = [0.08, 0.72];
const TAGLINE_RANGE: number[] = [0.74, 0.86];

/*
 * "Every body needs balance" — full-bleed, cinematic.
 *
 * The section is ~2.6 screens tall; its stage is sticky for one screen, so the page
 * pins while you read. Over that scroll:
 *   - the photo slowly settles (zooms out) and the light shifts under a dark veil,
 *   - the quote's words light up one by one, from dim to full ivory,
 *   - the gold rule draws and the tagline rises in,
 *   - a hairline at the bottom tracks progress.
 * Text is always in the DOM at full strength for search engines and screen readers;
 * only its opacity is driven. The content sits in ResponsivePageContainer, so it keeps
 * the page's width and gutters while the photo runs edge to edge.
 *
 * Reduced motion (`motion-reduce:` and the JS check): one normal-height screen, all
 * words lit, no zoom.
 */
export function SpaQuoteSection({ content = spaQuoteContent }: SpaQuoteSectionProps) {
  const { id, quote, tagline, image } = content;
  const headingId = `${id}-heading`;

  const reduceMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const photoScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const veil = useTransform(scrollYProgress, [0, 0.5, 1], [0.82, 0.7, 0.78]);
  const ruleScale = useTransform(scrollYProgress, TAGLINE_RANGE, [0, 1]);
  const taglineOpacity = useTransform(scrollYProgress, TAGLINE_RANGE, [0, 1]);
  const taglineY = useTransform(scrollYProgress, TAGLINE_RANGE, [24, 0]);

  // Words across all paragraphs, numbered so each gets its own slice of the scroll.
  const paragraphs = quote.map((paragraph, p) => {
    const text = `${p === 0 ? "“" : ""}${paragraph}${p === quote.length - 1 ? "”" : ""}`;
    return text.split(" ");
  });
  const total = paragraphs.reduce((sum, words) => sum + words.length, 0);
  // Index of each paragraph's first word in the whole quote.
  const firstIndex = paragraphs.map((_, p) => paragraphs.slice(0, p).reduce((sum, words) => sum + words.length, 0));

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      className="relative h-[260svh] bg-ink text-ivory motion-reduce:h-auto"
    >
      <div className="grain sticky top-0 flex h-svh items-center overflow-hidden motion-reduce:relative">
        {/* Full-bleed photo */}
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { scale: photoScale }}
          className="absolute inset-0 -z-10"
        >
          {/* Wide banner photo: on portrait screens keep the narrow visible slice on the face and lotus. */}
          <Image
            src={image.src}
            alt=""
            fill
            sizes="100vw"
            quality={85}
            className="object-cover object-[78%_center] md:object-[70%_center]"
          />
        </motion.div>
        {/* Next number after the treatment wheel photos. */}
        <ImageNumber
          page="spa"
          n={FIRST_WHEEL_IMAGE_NO + treatmentWheelContent.treatments.length}
          className="left-4 top-24 md:top-28"
        />


        {/* Dark veil + vignette so the type reads on any photo. */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: reduceMotion ? 0.78 : veil }}
          className="absolute inset-0 -z-10 bg-ink"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_50%_50%,transparent_20%,color-mix(in_oklab,var(--color-ink)_80%,transparent)_100%)]"
        />

        <div className="w-full">
          <ResponsivePageContainer>
            <div className="relative pt-16 text-center lg:pt-12 phone-landscape:pt-12">
              {/* Decorative mark; dropped on very short screens so the quote itself fits. */}
              <span
                aria-hidden="true"
                className="block font-display text-[clamp(4.5rem,10vw,8rem)] leading-[0.6] text-gold/50 [@media(max-height:34rem)]:hidden"
              >
                &ldquo;
              </span>

              {/* Phones size the quote by width and height so both paragraphs always fit the
                  pinned screen (320x460 up); md+ keeps the desktop scale. */}
              <blockquote className="mx-auto mt-2 max-w-5xl space-y-[0.7em] font-display text-[clamp(1.0625rem,min(5.4vw,3.4svh),1.5rem)] italic leading-[1.4] tracking-[-0.01em] md:text-[clamp(1.3rem,min(2.6vw,4.4svh),2.4rem)] phone-landscape:text-[clamp(1rem,4.6svh,1.25rem)]">
                <span className="sr-only">{quote.join(" ")}</span>
                {paragraphs.map((words, p) => (
                  <p key={p} aria-hidden="true">
                    {words.map((word, w) => (
                      <Word
                        key={w}
                        word={word}
                        index={firstIndex[p] + w}
                        total={total}
                        progress={scrollYProgress}
                        reduceMotion={reduceMotion}
                      />
                    ))}
                  </p>
                ))}
              </blockquote>

              <motion.div
                style={reduceMotion ? undefined : { opacity: taglineOpacity, y: taglineY }}
                className="mt-8 flex flex-col items-center gap-4 sm:mt-10 sm:gap-5 md:mt-12 phone-landscape:mt-5 phone-landscape:gap-3"
              >
                <motion.span
                  aria-hidden="true"
                  style={reduceMotion ? undefined : { scaleX: ruleScale }}
                  className="block h-px w-16 bg-gold"
                />
                <h2 id={headingId} className="eyebrow text-2xs text-gold md:text-xs">
                  {tagline}
                </h2>
              </motion.div>
            </div>
          </ResponsivePageContainer>
        </div>

        {/* Reading progress */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-8 flex justify-center motion-reduce:hidden">
          <div className="h-px w-32 bg-ivory/15 md:w-48">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}

type WordProps = {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
};

/** One word that brightens from dim to full ivory over its own slice of the scroll. */
function Word({ word, index, total, progress, reduceMotion }: WordProps) {
  const [start, end] = WORDS_RANGE;
  const span = (end - start) / total;
  const from = start + index * span;
  const opacity = useTransform(progress, [from, from + span * 2.5], [0.16, 1]);

  return (
    <>
      <motion.span style={reduceMotion ? undefined : { opacity }} className="text-ivory">
        {word}
      </motion.span>{" "}
    </>
  );
}
