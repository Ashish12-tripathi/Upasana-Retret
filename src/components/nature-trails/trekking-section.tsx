import { ScrollReveal } from "@/components/about/scroll-reveal";
import { StoryEyebrow } from "@/components/about/story-ornaments";
import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { trekkingContent, wildlifeContent } from "@/lib/nature-trails";

import { TrekSlideshow } from "./trek-slideshow";

/*
 * "Mountain Trekking" — a deep-forest panel with the photo slideshow rising out of its top
 * edge on the left and the text on the right: eyebrow, serif heading, a short description,
 * a line of highlights and a "Book Your Stay" button to the contact page.
 * On mobile the photo sits on top, overlapping the panel's top edge, with the text below.
 * Vertical spacing: bottom padding only; the photo rising out of the panel gives the gap above.
 * Server component; only the slideshow and reveal wrappers are client code.
 */
export function TrekkingSection() {
  const { id, eyebrow, title, paragraph, highlights, cta, interval, slides } = trekkingContent;
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="bg-ivory pb-12 md:pb-16">
      <ResponsivePageContainer>
        <div className="relative mt-10 rounded-[1.75rem] bg-forest text-ivory shadow-[0_30px_60px_-34px_oklch(0.2_0.03_172/0.6)] lg:mt-14">
          {/* Soft emerald glow so the panel feels lit, not flat */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_at_85%_20%,oklch(0.45_0.06_165/0.5),transparent_60%)]"
          />

          <div className="relative grid gap-8 px-5 pb-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pb-4 lg:pl-12 lg:pr-14 xl:gap-20">
            {/* Slideshow, rising out of the panel's top edge */}
            <ScrollReveal className="-mt-10 lg:-mt-14 lg:self-start">
              <TrekSlideshow
                slides={slides}
                interval={interval}
                // TRAILS-1 banner, then the wildlife cards, then these slides.
                imageNo={{ page: "trails", n: 2 + wildlifeContent.cards.length }}

                className="aspect-4/3 rounded-2xl shadow-[0_2px_6px_-2px_oklch(0_0_0/0.25),0_30px_60px_-30px_oklch(0_0_0/0.7)]"
              />
            </ScrollReveal>

            {/* Text */}
            <ScrollReveal delay={0.1} className="text-center lg:py-12 lg:text-left">
              <StoryEyebrow>{eyebrow}</StoryEyebrow>
              <h2
                id={headingId}
                className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.1] tracking-[0.01em] text-snow"
              >
                {title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-[1.75] text-ivory/80 md:text-[1.0625rem] lg:mx-0">
                {paragraph}
              </p>
              <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold lg:justify-start">
                {highlights.map((item, index) => (
                  <span key={item} className="flex items-center gap-3">
                    {index > 0 && <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold/70" />}
                    {item}
                  </span>
                ))}
              </p>
              <div className="mt-8">
                <Button href={cta.href} variant="gold" size="md">
                  {cta.label}
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </ResponsivePageContainer>
    </section>
  );
}
