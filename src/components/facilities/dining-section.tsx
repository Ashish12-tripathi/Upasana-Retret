import { ScrollReveal } from "@/components/about/scroll-reveal";
import { OrnamentDivider, StoryEyebrow } from "@/components/about/story-ornaments";
import { Tilt3D, Tilt3DGlare, Tilt3DLayer } from "@/components/common/tilt-3d";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { diningContent } from "@/lib/facilities";
import { cn } from "@/lib/utils/cn";

import { ScrollUnroll } from "./scroll-unroll";

/*
 * "The Kitchen & Home-Cooked Food" — on the page's ivory background, sized to fit one
 * laptop screen, with both columns the same height on desktop.
 *   - Left: the story on one left edge — heading, intro, four facts on gold hairlines,
 *     and the kitchen's own words aligned to the bottom of the scroll.
 *   - Right: "A Day at Our Table" as a royal scroll (a patrika): hung by a gold cord from a
 *     ring, tassels at the roller ends, parchment between two forest-green rollers, an
 *     ornate double gold border with corner flourishes, and a wax seal on the top roller.
 *     The scroll tilts gently toward the mouse (Tilt3D) with a soft light on the paper.
 * Server component: all text is in the HTML; only the tilt and reveal wrappers are client code.
 */
export function DiningSection() {
  const { id, eyebrow, title, paragraph, facts, quote, dayTitle, dayNote, meals, chefNote, sealLetter } =
    diningContent;
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-hidden bg-ivory">
      <ResponsivePageContainer>
        <div className="grid gap-12 md:gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-stretch lg:gap-16 xl:gap-24">
          {/* Story — stretches to the scroll's height; the quote sits at the bottom */}
          <ScrollReveal className="flex max-w-xl flex-col lg:pb-2 lg:pt-14">
            <StoryEyebrow className="max-md:text-center">{eyebrow}</StoryEyebrow>
            <h2
              id={headingId}
              className="mt-3 text-balance font-display text-[1.55rem] leading-[1.15] max-md:text-center tracking-[0.005em] text-forest md:mt-4 md:text-[clamp(1.9rem,3.4vw,2.9rem)] md:leading-[1.1]"
            >
              {title}
            </h2>
            <p className="mt-4 text-[0.9rem] leading-[1.75] text-charcoal/75 max-md:mx-auto max-md:max-w-[21rem] md:mt-5 md:text-[1.0625rem] md:leading-[1.8]">
              {paragraph}
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:gap-x-10 md:mt-7">
              {facts.map((fact) => (
                <li key={fact.title} className="border-t border-gold/45 pt-3.5">
                  <p className="font-display text-[1.05rem] leading-tight text-forest md:text-xl">{fact.title}</p>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground md:text-sm">{fact.text}</p>
                </li>
              ))}
            </ul>

            <blockquote className="mt-9 lg:mt-auto lg:pt-8">
              <span aria-hidden="true" className="block font-display text-5xl leading-[0.5] text-gold/70">
                “
              </span>
              <p className="mt-2 font-display text-[1.05rem] italic leading-snug text-forest/85 md:text-xl">{quote.text}</p>
              <footer className="mt-3.5 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                <cite className="eyebrow text-3xs not-italic text-gold">{quote.author}</cite>
              </footer>
            </blockquote>
          </ScrollReveal>

          {/* Royal scroll */}
          <ScrollReveal delay={0.1} className="mx-auto w-full max-w-84 md:max-w-md lg:max-w-lg">
            <Tilt3D max={4}>
              {/* Gold hanging cord, tied to a ring above the top roller */}
              <div aria-hidden="true" className="relative mx-auto h-7 w-full md:h-9">
                <svg
                  viewBox="0 0 100 48"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute inset-x-[1.25rem] inset-y-0 h-full w-[calc(100%-2.5rem)] text-gold"
                >
                  <path d="M0 48L50 7L100 48" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                  <path
                    d="M0 48L50 7L100 48"
                    stroke="oklch(0.55 0.08 70)"
                    strokeWidth="1.6"
                    strokeDasharray="2 3"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <span className="absolute left-1/2 top-0 size-4 -translate-x-1/2 rounded-full border-2 border-gold bg-ivory shadow-[0_2px_4px_oklch(0.3_0.05_60/0.35)]" />
              </div>

              {/* Top roller with tassels and the wax seal */}
              <div className="relative">
                <ScrollRoller />
                <Tassel className="left-0" />
                <Tassel className="right-0" />
                <Tilt3DLayer
                  depth={45}
                  className="absolute left-1/2 top-1/2 z-30 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.42_0.06_165),oklch(0.26_0.04_168))] shadow-[0_8px_18px_-6px_oklch(0.2_0.03_172/0.6)] ring-2 ring-gold ring-offset-2 ring-offset-forest md:size-14"
                >
                  <span className="font-display text-lg leading-none text-gold md:text-2xl">{sealLetter}</span>
                </Tilt3DLayer>
              </div>

              {/* Parchment and bottom roller unroll downward when scrolled into view */}
              <ScrollUnroll>
              <div data-unroll-paper className="relative mx-3 bg-[linear-gradient(180deg,oklch(0.955_0.03_88),oklch(0.925_0.045_82)_55%,oklch(0.94_0.035_85))] shadow-[inset_0_0_50px_oklch(0.72_0.07_72/0.35),0_30px_60px_-30px_oklch(0.25_0.04_60/0.55)] sm:mx-4">
                {/* Ornate double border with corner flourishes */}
                <div className="pointer-events-none absolute inset-3 border border-gold/70 sm:inset-4" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-4.5 border border-gold/35 sm:inset-5.5" aria-hidden="true" />
                <CornerFlourish className="left-2 top-2 sm:left-3 sm:top-3" />
                <CornerFlourish className="right-2 top-2 rotate-90 sm:right-3 sm:top-3" />
                <CornerFlourish className="bottom-2 right-2 rotate-180 sm:bottom-3 sm:right-3" />
                <CornerFlourish className="bottom-2 left-2 -rotate-90 sm:bottom-3 sm:left-3" />

                <div className="relative px-7 pb-7 pt-8 md:px-12 md:pb-9 md:pt-11">
                  <header className="text-center">
                    <h3 className="font-display text-[1.3rem] italic leading-tight text-forest md:text-[1.75rem]">
                      {dayTitle}
                    </h3>
                    <p className="eyebrow mt-1.5 text-3xs text-gold md:mt-2">{dayNote}</p>
                  </header>

                  <ol className="mt-4 space-y-2.5 md:mt-5 md:space-y-3">
                    {meals.map((meal) => (
                      <li key={meal.name} className="group/meal">
                        <p className="flex items-baseline gap-2 md:gap-3">
                          <span className="font-display text-base leading-tight text-ink transition-colors duration-500 group-hover/meal:text-gold md:text-[1.2rem]">
                            {meal.name}
                          </span>
                          {/* Dotted leader, as on a printed menu */}
                          <span
                            aria-hidden="true"
                            className="min-w-5 flex-1 translate-y-[-0.22em] border-b border-dotted border-gold/70"
                          />
                          <span className="eyebrow shrink-0 text-3xs text-gold">{meal.time}</span>
                        </p>
                        <p className="mt-0.5 text-[0.8rem] italic leading-relaxed text-charcoal/70 md:text-sm">{meal.text}</p>
                      </li>
                    ))}
                  </ol>

                  <footer className="mt-4 text-center md:mt-5">
                    <OrnamentDivider />
                    <p className="mt-2 font-display text-base italic text-forest md:mt-2.5 md:text-lg">{chefNote.title}</p>
                    <p className="mx-auto mt-1 max-w-sm text-[0.8rem] leading-relaxed text-charcoal/70 md:text-sm">
                      {chefNote.text}
                    </p>
                  </footer>
                </div>

                <Tilt3DGlare />
              </div>

              <div data-unroll-roller className="relative z-20 transform-3d">
                <ScrollRoller />
              </div>
              </ScrollUnroll>
            </Tilt3D>
          </ScrollReveal>
        </div>
      </ResponsivePageContainer>
    </section>
  );
}

/** Forest-green roller with gold end caps, standing slightly forward of the paper. */
function ScrollRoller() {
  return (
    <Tilt3DLayer depth={20} className="relative z-20 h-4 sm:h-5">
      <span className="absolute inset-0 rounded-full bg-linear-to-b from-emerald via-forest to-ink shadow-[0_6px_14px_-6px_oklch(0.2_0.03_172/0.7)]" />
      <span className="absolute inset-x-6 top-1 h-px rounded-full bg-white/25" aria-hidden="true" />
      <RollerCap className="-left-2" />
      <RollerCap className="-right-2" />
    </Tilt3DLayer>
  );
}

function RollerCap({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute top-1/2 size-6 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.92_0.07_88),oklch(0.66_0.09_74))] shadow-[0_3px_8px_-2px_oklch(0.3_0.05_60/0.6)] sm:size-7",
        className,
      )}
    />
  );
}

/** Gold tassel hanging from a roller end, beside the parchment. */
function Tassel({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={cn("absolute top-1/2 z-10 flex w-2 flex-col items-center sm:w-3", className)}>
      <span className="h-8 w-px bg-gold sm:h-10" />
      <span className="size-2.5 rounded-full bg-gold" />
      <span className="h-6 w-2 rounded-b-full bg-linear-to-b from-gold to-gold/30 sm:h-7 sm:w-2.5" />
    </span>
  );
}

/** Gold corner flourish (top-left orientation; rotate for the other corners). */
function CornerFlourish({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={cn("pointer-events-none absolute size-6 text-gold md:size-9", className)}
    >
      <path d="M3 30V13a10 10 0 0110-10h17" />
      <path d="M8 26V15a7 7 0 017-7h11" />
      <path d="M13 13l3.5 3.5L13 20l-3.5-3.5z" fill="currentColor" fillOpacity="0.35" />
      <circle cx="30" cy="3" r="1.2" fill="currentColor" />
      <circle cx="3" cy="30" r="1.2" fill="currentColor" />
    </svg>
  );
}
