import { FadeUp } from "@/components/common/fade-up";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { samseContent, type SamseContent } from "@/lib/about";

import { SamseVisual } from "./samse-visual";

type SamseSectionProps = {
  content?: SamseContent;
};

/*
 * "About Samse Village & Kudremukh National Park" — the location story.
 * Server component; only the 3D photo deck (SamseVisual) and the text fades are client code.
 *
 * Sized to sit within one screen on desktop: the deck's height follows the viewport
 * (max 32rem) and the text is a compact editorial column — a serif lead, two short
 * paragraphs at a comfortable measure, and a row of key facts.
 *   Desktop (lg+): photo deck left, text right, vertically centred.
 *   Mobile/tablet: heading and lead, then the deck, then the story and facts.
 * Vertical spacing: none of its own; the page places a <Spacer /> above and below it.
 */
export function SamseSection({ content = samseContent }: SamseSectionProps) {
  const { id, title, emphasis, lead, paragraphs, facts, image, backImages, badge } = content;
  const [before, after] = title.split(emphasis);
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-x-clip bg-ivory">
      <ResponsivePageContainer>
        <div className="grid items-center gap-y-8 sm:gap-y-12 lg:grid-cols-2 lg:gap-x-20 xl:gap-x-28">
          {/* Heading + lead */}
          <FadeUp className="lg:col-start-2 lg:row-start-1 lg:self-end">
            <h2
              id={headingId}
              className="text-balance font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-[0.005em] text-forest"
            >
              {before}
              <span className="italic text-emerald">{emphasis}</span>
              {after}
            </h2>
            <p className="mt-4 max-w-xl font-display text-[1.0625rem] leading-snug text-charcoal max-sm:mt-3 max-sm:text-base md:text-lg">{lead}</p>
          </FadeUp>

          {/* 3D photo deck: between the lead and the story on mobile, left column on desktop */}
          <div className="px-0 pb-4 sm:px-16 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:px-12">
            <SamseVisual image={image} backImages={backImages} badge={badge} />
          </div>

          {/* Story + facts */}
          <FadeUp delay={0.1} className="lg:col-start-2 lg:row-start-2 lg:self-start lg:-mt-4">
            <div className="max-w-xl space-y-4 text-[0.925rem] leading-[1.75] md:text-base text-charcoal/75 max-sm:space-y-3">
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <dl className="mt-6 grid max-w-xl sm:mt-8 grid-cols-1 border-t border-forest/15 sm:grid-cols-3">
              {facts.map((fact) => (
                <div
                  key={fact.value}
                  className="flex items-baseline justify-between gap-4 border-b border-forest/15 py-3.5 sm:flex-col sm:justify-start sm:gap-1 sm:border-b-0 sm:py-5 sm:pr-4 sm:not-first:border-l sm:not-first:pl-5"
                >
                  <dt className="eyebrow order-2 text-3xs text-muted-foreground">{fact.label}</dt>
                  <dd className="order-1 font-display text-base leading-tight text-forest sm:text-lg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </ResponsivePageContainer>
    </section>
  );
}
