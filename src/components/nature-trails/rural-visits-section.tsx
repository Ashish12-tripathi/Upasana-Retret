import Image from "next/image";

import { ScrollReveal } from "@/components/about/scroll-reveal";
import { StoryEyebrow } from "@/components/about/story-ornaments";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { ImageNumber } from "@/components/common/image-number";
import { ruralVisitsContent, trekkingContent, wildlifeContent } from "@/lib/nature-trails";

/*
 * "Rural Visits" — an editorial spread rather than a card:
 *   - left: the photo, exactly as tall as the text beside it on desktop, with a quiet italic
 *     caption set over its lower edge, like a magazine figure;
 *   - right: the eyebrow and heading, a display-serif lead line, a short body
 *     paragraph, and a deep-forest "Must do" strip for the morning waterfall walk.
 * Photo and "Must do" strip use rounded-2xl, matching the Trekking slideshow above.
 * On mobile the photo comes first (narrower, centred), then the text, also centred.
 * Vertical spacing: bottom padding only, so the gap to the Trekking section above matches
 * the gaps elsewhere on the page.
 * Server component: all text is in the HTML; only the reveal wrappers are client code.
 */
export function RuralVisitsSection() {
  const { id, eyebrow, title, lead, paragraph, mustDo, image, caption } = ruralVisitsContent;
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-hidden bg-ivory pb-12 md:pb-16">
      <ResponsivePageContainer>
        {/* max-w-6xl keeps the text column close to its content width (max-w-xl), so the
            spread sits centred in the page instead of leaving dead space on the right. */}
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:items-stretch md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:gap-20 xl:gap-24">
          {/* Figure */}
          <ScrollReveal className="mx-auto w-full max-w-sm md:h-full md:max-w-none">
            <figure className="md:h-full">
              {/* rounded-2xl matches the Trekking slideshow; transform-gpu keeps the corners
                  clipped while the photo scales on hover (Safari drops the radius otherwise). */}
              <div className="group/rural relative aspect-6/7 transform-gpu overflow-hidden rounded-2xl bg-forest-deep shadow-[0_2px_6px_-2px_oklch(0.2_0.03_172/0.18),0_34px_60px_-34px_oklch(0.2_0.03_172/0.55)] md:aspect-auto md:h-full md:min-h-96">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 90vw"
                    quality={90}
                    loading="lazy"
                    className="object-cover object-top transition-[scale] duration-1600 ease-out-expo group-hover/rural:scale-[1.03]"
                  />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-ink/55 to-transparent" />
                {/* After the banner, the wildlife cards and the trek slides. */}
                <ImageNumber
                  page="trails"
                  n={2 + wildlifeContent.cards.length + trekkingContent.slides.length}
                  className="left-3 top-3"
                />
                <figcaption className="absolute bottom-4 left-5 font-display text-sm italic text-snow/90">
                  {caption}
                </figcaption>
              </div>
            </figure>
          </ScrollReveal>

          {/* Story */}
          {/* Centred when stacked (as in the Trekking section), left-aligned beside the photo. */}
          <ScrollReveal delay={0.1} className="relative text-center md:self-center md:text-left">
            <div className="relative">
              <StoryEyebrow>{eyebrow}</StoryEyebrow>
              <h2
                id={headingId}
                className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.1] tracking-[0.01em] text-forest"
              >
                {title}
              </h2>
              {/* Lead + body use the same scale as the About page's Samse section, so the lead
                  reads as an intro line rather than a second heading. */}
              <p className="mx-auto mt-4 max-w-xl text-balance font-display text-[1.0625rem] leading-snug text-charcoal md:mx-0 md:mt-5 md:text-lg">
                {lead}
              </p>
              <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-[1.75] text-charcoal/75 md:mx-0 md:text-base">
                {paragraph}
              </p>

              {/* Must do — the strip itself is centred when stacked; its icon + text row stays left-aligned. */}
              <div className="mx-auto mt-9 flex max-w-xl items-center gap-5 rounded-2xl bg-forest px-6 py-5 text-left text-ivory shadow-[0_24px_44px_-28px_oklch(0.2_0.03_172/0.6)] sm:px-7 md:mx-0">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold"
                >
                  {/* Sunrise over water */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="size-5">
                    <path d="M6 14a6 6 0 0112 0" strokeLinecap="round" />
                    <path d="M12 4v2.5M4.5 7.5l1.6 1.6M19.5 7.5l-1.6 1.6M2.5 14h19" strokeLinecap="round" />
                    <path d="M5 17.5c1.2.8 2.3.8 3.5 0s2.3-.8 3.5 0 2.3.8 3.5 0 2.3-.8 3.5 0" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <p className="eyebrow text-3xs text-gold">{mustDo.label}</p>
                  <p className="mt-1 font-display text-lg leading-snug text-snow md:text-xl">{mustDo.title}</p>
                  <p className="mt-0.5 text-sm text-ivory/70">{mustDo.text}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </ResponsivePageContainer>
    </section>
  );
}
