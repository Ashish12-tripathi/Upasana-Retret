import { existsSync } from "node:fs";
import { join } from "node:path";
import Spacer from "@/components/layout/spacer";

import { FadeUp } from "@/components/common/fade-up";
import { TiltCard } from "@/components/common/tilt-card";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { experienceContent, type ExperienceContent } from "@/lib/experience";

type ExperienceSectionProps = {
  content?: ExperienceContent;
};

/** True when the image exists under /public, so missing photos fall back to the brand gradient. */
const hasPublicFile = (src: string) => existsSync(join(process.cwd(), "public", src));

/*
 * "Experience Upasana" — four 3D tilt cards linking to the experience pages.
 * Server component; only the cards (TiltCard) and the heading fade (FadeUp) are client code.
 *
 * Layout: below 768px the cards form a horizontal scroll-snap row (one card and a peek
 * of the next); 2 columns from 768px; 4 columns from 1280px. The row scrolls inside
 * itself, so the page never scrolls sideways.
 * Vertical spacing: none of its own; the page places a <Spacer /> above and below it.
 */
export function ExperienceSection({ content = experienceContent }: ExperienceSectionProps) {
  const { id, title, emphasis, subtitle, ctaLabel, cards } = content;
  const [before, after] = title.split(emphasis);
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-hidden bg-ivory">
      <ResponsivePageContainer>
        <FadeUp className="mx-auto max-w-3xl text-center">
          {/* One line at every width: the size scales with the screen and never wraps. */}
          <h2
            id={headingId}
            className="whitespace-nowrap font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-[0.005em] text-forest"
          >
            {before}
            <span className="italic text-emerald">{emphasis}</span>
            {after}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.925rem] leading-[1.75] md:text-base text-charcoal/75 md:max-w-none">
            {subtitle}
          </p>
        </FadeUp>

        <ul
          className={[
            // Mobile: horizontal snap row that bleeds to the screen edges.
            "-mx-gutter mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-gutter px-gutter pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            // Tablet / desktop: grid.
            "md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4 xl:gap-5 2xl:gap-7",
          ].join(" ")}
        >
          {cards.map((card, index) => (
            <li key={card.title} className="w-[78%] shrink-0 snap-start perspective-[1000px] sm:w-[46%] md:w-auto">
              <TiltCard
                href={card.href}
                title={card.title}
                description={card.description}
                ctaLabel={ctaLabel}
                image={hasPublicFile(card.image.src) ? card.image : undefined}
                // The 3:2 photo area matches most photos; slightly over-asked so the
                // wide 4:1 spa banner (cropped to the area) also stays sharp.
                sizes="(min-width: 1280px) 32vw, (min-width: 768px) 60vw, 100vw"
                index={index}
                // ABOUT-1 is the banner and ABOUT-2..4 the Samse deck, so cards start at 5.
                imageNo={{ page: "about", n: 5 + index }}

              />
            </li>
          ))}
        </ul>
      </ResponsivePageContainer>
      <Spacer />
    </section>
  );
}
