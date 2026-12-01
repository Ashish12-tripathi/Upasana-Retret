"use client";

import { motion } from "motion/react";

import { ImageNumber } from "@/components/common/image-number";
import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { ParallaxImage, useParallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { SectionLabel } from "@/components/motion/section-label";
import { TiltCard } from "@/components/motion/tilt-card";
import { useFinePointer } from "@/lib/hooks/use-fine-pointer";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { aboutContent, type AboutContent } from "@/lib/home";
import Spacer from "@/components/layout/spacer";

/*
 * "Welcome to Upasana" — story on the left, layered photo composition on the right.
 *
 * Sized so the whole section fits one laptop/desktop screen: compact type on the
 * left, and a composition whose height follows the viewport (min(66svh, 36rem)).
 *
 * Motion: text reveals on scroll; photos wipe up into view and drift with
 * parallax (the two small photos drift in opposite directions to the main one);
 * the landscape photo floats in a gold frame; photos zoom softly on hover. The composition is a 3D
 * stage that tilts with the mouse, each layer at its own depth (z), with a light
 * sheen following the pointer.
 */

/** Depth (px) of each layer on the 3D stage. */
const DEPTH = { accent: 50, inset: 70, quote: 95 } as const;

const photoFrame = "border-ivory shadow-float";

type AboutSectionProps = {
  content?: AboutContent;
};

export function AboutSection({ content = aboutContent }: AboutSectionProps) {
  const { id, label, heading, intro, welcome, cta, mainImage, insetImage, accentImage, quote } = content;

  const [insetRef, insetY] = useParallax(110);
  // Kept modest: on stacked (mobile) layouts the framed photo rises toward the text above.
  const [accentRef, accentY] = useParallax(-40);
  const reduceMotion = usePrefersReducedMotion();
  // 3D depth (z) only where the tilt can happen (mouse/trackpad); on touch screens a
  // static z would just enlarge the layers through the perspective.
  const finePointer = useFinePointer();
  const depth = (z: number) => (!reduceMotion && finePointer ? { z } : {});
  const drift = (y: typeof insetY, z: number) => (reduceMotion ? depth(z) : { y, ...depth(z) });

  return (
    // Clipped sideways only, and raised above the next section: the bottom-left photo
    // and the photo shadows overlap softly into the Facilities band instead of being
    // cut off in a hard light strip at this section's bottom edge.
    <section id={id} aria-labelledby={`${id}-heading`} className="relative z-10 overflow-x-clip">
      <ResponsivePageContainer>
        <Spacer />
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Story */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel label={label} rule={false} className="max-lg:justify-center" />
            </Reveal>

            {/* Long sentence-style title: its own, smaller scale than text-display-md so
                it sets in about three lines next to the photos. */}
            <Reveal delay={0.1}>
              <h2
                id={`${id}-heading`}
                className="mt-5 max-w-2xl font-display text-[clamp(1.6rem,1.1rem+1.5vw,2.25rem)] leading-[1.15] tracking-[-0.015em] text-forest text-balance max-lg:mx-auto max-lg:mt-3 max-lg:text-center max-sm:text-[1.45rem] lg-short:mt-4 lg-short:text-[1.75rem]"
              >
                {heading.before}
                <em className="text-emerald">{heading.emphasis}</em>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground max-lg:mt-3 max-md:mx-auto max-md:max-w-[21rem] max-sm:text-[0.9rem] lg:text-sm xl:text-[0.95rem] lg-short:mt-4">
                {intro}
              </p>
            </Reveal>

            {/* Welcome note from the management */}
            <Reveal delay={0.3}>
              <figure className="mt-6 max-w-2xl border-l-2 border-gold/70 pl-5 lg-short:mt-4">
                <blockquote className="font-display text-[0.95rem] leading-relaxed italic text-forest/85 xl:text-base lg-short:text-md">
                  <p>“{welcome.text}”</p>
                </blockquote>
                <figcaption className="eyebrow mt-3 text-3xs text-moss">
                  {welcome.attribution}
                </figcaption>
              </figure>
            </Reveal>

            {/* Link to the full About page. The gold sweep fills in from the left on hover
                and the arrow slides forward, for a calm but clearly clickable cue. */}
            <Reveal delay={0.4}>
              <Button
                href={cta.href}
                variant="forest"
                size="lg"
                fullWidth="mobile"
                className="mt-8 overflow-hidden hover:bg-forest hover:text-ink focus-visible:text-ink lg:mt-7 xl:mt-8 lg-short:mt-5 lg-short:h-12"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out-expo group-hover/button:scale-x-100 group-focus-visible/button:scale-x-100"
                />
                <span className="relative">{cta.label}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  className="relative transition-transform duration-500 ease-out-expo group-hover/button:translate-x-1.5"
                >
                  <path d="M4 12h15m-5-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
            </Reveal>
          </div>

          {/* Photo composition on a 3D stage. Vertical padding leaves room for the
              small photos and gold frame that overhang the main photo. */}
          {/* Top padding: room for the framed photo's overhang + float + parallax (worst case
              ~86px on phones, ~110px on tablets) when stacked under the text. */}
          {/* Bottom padding (phones/tablets) keeps the overhanging photo clear of the next
              section's heading; on laptops it overlaps the next section's top spacer. */}
          {/* Phones in landscape: the stacked composition is sized by width (a 4:5 photo
              ~700px tall on a ~390px screen), so it is narrowed to stay near one screen. */}
          <div className="pb-10 pt-16 sm:pt-20 lg:col-span-6 lg:pb-0 lg:pl-4 lg:pt-14 max-lg:phone-landscape:mx-auto max-lg:phone-landscape:w-full max-lg:phone-landscape:max-w-sm max-lg:phone-landscape:pt-14">
            <TiltCard stageClassName="relative" glare>
              {/* Main photo */}
              <ClipReveal className="relative w-full shadow-float sm:ml-auto sm:w-[78%]">
                <ImageNumber page="home" n={1} />
                <ParallaxImage
                  src={mainImage.src}
                  alt={mainImage.alt}
                  position={mainImage.position}
                  sizes="(min-width: 1024px) 34vw, (min-width: 640px) 78vw, 100vw"
                  distance={40}
                  hoverZoom
                  className="aspect-4/5 w-full lg:aspect-auto lg:h-[min(66svh,36rem)]"
                />
              </ClipReveal>

              {/* Landscape photo inside the floating gold frame, overhanging the main
                  photo's top-right corner. Layers: drift (parallax + depth) -> float
                  (gentle bob) -> gold frame -> photo. */}
              <motion.div
                ref={accentRef}
                style={drift(accentY, DEPTH.accent)}
                className="absolute -top-8 right-[3%] w-[48%] sm:-top-10 sm:right-[-2%] sm:w-[40%] lg:w-[38%]"
              >
                <div className="animate-float">
                  <div className="border border-gold/80 p-1.5 shadow-float sm:p-2">
                    <ClipReveal delay={0.2} className="relative border-4 border-ivory">
                      <ImageNumber page="home" n={2} />
                      <ParallaxImage
                        src={accentImage.src}
                        alt={accentImage.alt}
                        position={accentImage.position}
                        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 38vw, 48vw"
                        distance={14}
                        hoverZoom
                        placeholderClassName="bg-moss"
                        className="aspect-3/2 w-full"
                      />
                    </ClipReveal>
                  </div>
                </div>
              </motion.div>

              {/* Square photo, bottom-left, raised and on its own parallax */}
              <motion.div
                ref={insetRef}
                style={drift(insetY, DEPTH.inset)}
                className={`absolute -bottom-10 left-[4%] w-[46%] border-8 sm:w-[36%] md:border-10 ${photoFrame}`}
              >
                <ClipReveal delay={0.35} className="relative">
                  <ImageNumber page="home" n={3} />
                  <ParallaxImage
                    src={insetImage.src}
                    alt={insetImage.alt}
                    position={insetImage.position}
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 36vw, 46vw"
                    distance={14}
                    hoverZoom
                    placeholderClassName="bg-sage"
                    className="aspect-square w-full"
                  />
                </ClipReveal>
              </motion.div>

              {/* Quote card, brought furthest forward */}
              <Reveal
                delay={0.45}
                style={depth(DEPTH.quote)}
                className="absolute -right-2 bottom-12 hidden max-w-56 bg-forest p-5 text-ivory shadow-float md:block lg:right-4 xl:-right-6 xl:max-w-60 xl:p-6"
              >
                <blockquote>
                  <p className="font-display text-base leading-snug italic xl:text-lg">{quote.text}</p>
                  <footer className="eyebrow mt-3 text-3xs text-gold">{quote.caption}</footer>
                </blockquote>
              </Reveal>
            </TiltCard>
          </div>
        </div>
        <Spacer />
      </ResponsivePageContainer>
    </section>
  );
}
