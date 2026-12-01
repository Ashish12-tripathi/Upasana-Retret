"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";

import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { ImageNumber } from "@/components/common/image-number";
import { StoryEyebrow } from "@/components/about/story-ornaments";
import { treatmentWheelContent, type SpaTreatment, type TreatmentWheelContent } from "@/lib/ayurvedic-spa";
import { cn } from "@/lib/utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

const pad = (value: number) => String(value).padStart(2, "0");

type TreatmentWheelProps = {
  content?: TreatmentWheelContent;
};

/*
 * Signature 3D moment: the seven treatments sit on a slowly turning lotus-wheel.
 * Scrolling turns the wheel; the card facing you is described on the left.
 *
 * - The section is tall (70vh of scroll per treatment) and its inner stage is sticky
 *   for one screen, so the page "pins" while the wheel turns.
 * - Scroll progress maps to the wheel's rotateY (spring smoothed). The active card is
 *   derived from the raw progress, so the copy changes exactly at each card.
 * - The copy flips in/out around its bottom edge (rotateX) as the active card changes.
 * - Cards face outward on a ring (rotateY + translateZ) with hidden backfaces; inactive
 *   cards are dimmed and desaturated.
 * Reduced motion: the copy cross-fades without the flip (MotionConfig "user"); the
 * wheel still follows the scrollbar since it is driven by the user's own scrolling.
 *
 * Layout
 *   lg+:             copy (5 cols) beside the wheel (7 cols), vertically centred.
 *   phone-landscape: the same two columns, sized to the short screen.
 *   below lg:        a column that exactly fills the pinned screen: header clearance,
 *                    copy, then the wheel takes whatever height is left. The wheel is a
 *                    size container, so the cards and the ring's radius are sized from
 *                    the space actually left (cqw / cqh) and never get cut off, from a
 *                    320x460 phone to a portrait tablet.
 */
export function TreatmentWheel({ content = treatmentWheelContent }: TreatmentWheelProps) {
  const { id, eyebrow, title, emphasis, label, treatments } = content;
  const at = emphasis ? title.indexOf(emphasis) : -1;
  const [titleBefore, titleEmphasis, titleAfter] =
    at === -1 ? [title, "", ""] : [title.slice(0, at), emphasis, title.slice(at + emphasis.length)];
  const ref = useRef<HTMLElement>(null);
  const n = treatments.length;
  const step = 360 / n;
  const headingId = `${id}-heading`;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0.05, 0.95], [0, -(n - 1) * step]);
  const rot = useSpring(raw, { stiffness: 60, damping: 20 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(raw, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.round(-v / step)))));
  const current = treatments[active] ?? treatments[0];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        id={id}
        aria-labelledby={headingId}
        // --wheel-r: distance of each card from the wheel's axis (desktop value; the
        // wheel container overrides it below lg).
        className="relative bg-ink text-ivory [--wheel-r:clamp(170px,26vw,380px)]"
        style={{ height: `${n * 70 + 60}vh` }}
      >
        <div className="grain sticky top-0 flex h-svh items-center overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-forest-deep opacity-70" />

          <div className="relative h-full w-full lg:h-auto phone-landscape:h-full">
            <ResponsivePageContainer>
              <div
                className={cn(
                  // Below lg: a column filling the screen; top padding clears the fixed header.
                  "relative flex h-full flex-col pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-20 md:pt-28",
                  "lg:grid lg:h-auto lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-0",
                  "phone-landscape:grid phone-landscape:h-full phone-landscape:grid-cols-12 phone-landscape:grid-rows-1 phone-landscape:gap-6 phone-landscape:pb-3 phone-landscape:pt-14",
                )}
              >
                {/* Copy for the card facing the viewer. Centred while stacked above the wheel;
                    left-aligned once it sits beside it (lg+, phone-landscape). */}
                <div className="relative z-10 shrink-0 text-center lg:col-span-5 lg:text-left phone-landscape:col-span-6 phone-landscape:self-center phone-landscape:text-left">
                  <StoryEyebrow>{eyebrow}</StoryEyebrow>
                  <h2
                    id={headingId}
                    className="mt-3 text-balance font-display text-[clamp(2rem,min(4.4vw,7svh),3.75rem)] leading-[1.05] tracking-[-0.02em] sm:mt-4 phone-landscape:mt-2 phone-landscape:text-[1.75rem]"
                  >
                    {titleBefore}
                    {titleEmphasis && <span className="italic text-gold">{titleEmphasis}</span>}
                    {titleAfter}
                  </h2>
                  <p className="sr-only">
                    {label}: {treatments.map((t) => t.name).join(", ")}
                  </p>
                  {/* Decorative; dropped on short screens to leave the height to the wheel.
                      Fades out on both sides while centred, to the right only when left-aligned. */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mx-auto mt-4 block h-px w-full max-w-xs bg-linear-to-r from-transparent via-gold/50 to-transparent sm:mt-7 [@media(max-height:40rem)]:hidden",
                      "lg:mx-0 lg:max-w-md lg:from-gold/50 lg:via-gold/30",
                      "phone-landscape:mx-0 phone-landscape:max-w-md phone-landscape:from-gold/50 phone-landscape:via-gold/30",
                    )}
                  />

                  {/* The copy's height is that of the longest treatment *at the current width*:
                      every treatment is laid out invisibly in the same grid cell, and the live
                      one is drawn on top. The wheel never jumps as the copy changes, and no
                      height is wasted (a fixed height had to fit the narrowest phone, leaving a
                      gap everywhere else and squeezing the wheel on mobile). */}
                  <div className="mt-4 grid sm:mt-7 phone-landscape:mt-3 [@media(max-height:40rem)]:mt-3">
                    {treatments.map((t, i) => (
                      <div key={t.name} aria-hidden="true" className="invisible col-start-1 row-start-1">
                        <TreatmentCopy treatment={t} index={i} total={n} label={label} />
                      </div>
                    ))}
                    <div className="col-start-1 row-start-1" aria-live="polite">
                      <AnimatePresence mode="wait">
                        {current && (
                          <motion.div
                            key={current.name}
                            initial={{ opacity: 0, rotateX: -70, y: 30 }}
                            animate={{ opacity: 1, rotateX: 0, y: 0 }}
                            exit={{ opacity: 0, rotateX: 60, y: -30 }}
                            transition={{ duration: 0.7, ease: EASE }}
                            style={{ transformOrigin: "50% 100%", perspective: 800 }}
                          >
                            <TreatmentCopy treatment={current} index={active} total={n} label={label} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Progress */}
                  <div aria-hidden="true" className="mt-4 flex justify-center gap-2 sm:mt-6 lg:justify-start phone-landscape:mt-3 phone-landscape:justify-start">
                    {treatments.map((t, i) => (
                      <span
                        key={t.name}
                        className={cn(
                          "h-px transition-all duration-700",
                          i === active ? "w-12 bg-gold" : "w-5 bg-ivory/25",
                        )}
                      />
                    ))}
                  </div>
                </div>

                {/* The wheel. Below lg it takes the height left under the copy and is a size
                    container: --card-w fits the card (3:4, plus the front card's perspective
                    growth) inside that space, and the radius follows the card width. */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "relative flex items-center justify-center lg:col-span-7 lg:h-[78vh]",
                    "max-lg:mt-4 max-lg:min-h-0 max-lg:flex-1 max-lg:@container-size",
                    "max-lg:[--card-w:min(46cqw,58cqh,15rem)] max-lg:[--wheel-r:calc(var(--card-w)*1.3)]",
                    "phone-landscape:col-span-6 phone-landscape:mt-0 phone-landscape:h-full",
                  )}
                  style={{ perspective: 1600 }}
                >
                  {/* Glowing floor ring */}
                  <div
                    className="absolute bottom-[4%] h-[38%] w-[86%] rounded-[50%] border border-gold/30"
                    style={{ transform: "rotateX(78deg)", boxShadow: "0 0 80px -10px var(--color-gold)" }}
                  />
                  <motion.div
                    style={{ rotateY: rot, rotateX: -8 }}
                    className="relative transform-3d max-lg:aspect-3/4 max-lg:w-(--card-w) lg:h-[52%] lg:w-[34%] lg:max-w-[220px]"
                  >
                    {treatments.map((t, i) => (
                      <WheelCard key={t.name} i={i} angle={i * step} treatment={t} active={i === active} />
                    ))}
                  </motion.div>
                </div>
              </div>
            </ResponsivePageContainer>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

type TreatmentCopyProps = {
  treatment: SpaTreatment;
  index: number;
  total: number;
  label: string;
};

/** Counter, name and description for one treatment (rendered live and as the invisible sizer). */
function TreatmentCopy({ treatment, index, total, label }: TreatmentCopyProps) {
  return (
    <>
      <p className="eyebrow text-[0.62rem] text-gold">
        <span className="text-ivory/50">{label}</span>
        <span aria-hidden="true" className="mx-2 text-ivory/30">·</span>
        {pad(index + 1)} / {pad(total)}
      </p>
      <h3 className="mt-2.5 font-display text-[clamp(1.75rem,min(3.4vw,5.5svh),2.9rem)] italic leading-[1.1] sm:mt-3">
        {treatment.name}
      </h3>
      <p className="mx-auto mt-3 max-w-md text-[0.9rem] leading-relaxed text-ivory/75 sm:mt-4 sm:text-[0.95rem] md:text-base lg:mx-0 phone-landscape:mx-0 phone-landscape:mt-2 phone-landscape:text-sm">
        {treatment.text}
      </p>
    </>
  );
}

type WheelCardProps = {
  i: number;
  angle: number;
  treatment: SpaTreatment;
  active: boolean;
};

/** Temporary review badges: SPA-1 banner, SPA-2 products, SPA-3 portrait, then one per treatment. */
export const FIRST_WHEEL_IMAGE_NO = 4;

function WheelCard({ i, angle, treatment, active }: WheelCardProps) {

  return (
    <div
      className="absolute inset-0 backface-hidden"
      style={{ transform: `rotateY(${angle}deg) translateZ(var(--wheel-r))` }}
    >
      <div
        className={cn(
          "@container relative h-full w-full overflow-hidden shadow-float transition-all duration-700",
          !active && "brightness-50 saturate-50",
        )}
      >
        <Image
          src={treatment.image.src}
          alt={treatment.image.alt}
          fill
          sizes="220px"
          draggable={false}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-card-veil" />
        {/* Compact badge below lg, where the cards can be ~100px wide. */}
        <ImageNumber
          page="spa"
          n={FIRST_WHEEL_IMAGE_NO + i}
          className="left-3 top-3 max-lg:left-1.5 max-lg:top-1.5 max-lg:border max-lg:px-1.5 max-lg:py-0.5 max-lg:text-[0.55rem]"
        />
        <div
          className={cn(
            "absolute inset-2 border transition-colors duration-700 sm:inset-3",
            active ? "border-gold/80" : "border-ivory/15",
          )}
        />
        {/* Sized from the card's own width (it is an inline-size container), so the number
            and name always fit, from a ~90px card on a small phone up to the 220px desktop card. */}
        <div className="absolute inset-x-0 bottom-0 p-[clamp(0.6rem,9cqw,1.25rem)]">
          <p className="eyebrow text-[clamp(0.45rem,5.5cqw,0.55rem)] text-gold">{pad(i + 1)}</p>
          <p className="mt-[clamp(0.2rem,3cqw,0.5rem)] font-display text-[clamp(0.8rem,12.5cqw,1.25rem)] italic leading-tight">
            {treatment.name}
          </p>
        </div>
      </div>
    </div>
  );
}
