import Image from "next/image";

import { FadeUp } from "@/components/common/fade-up";
import { ImageNumber } from "@/components/common/image-number";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import Spacer from "@/components/layout/spacer";
import { spaCenterContent, type SpaCenterContent } from "@/lib/ayurvedic-spa";

type SpaCenterSectionProps = {
  content?: SpaCenterContent;
};

/** Splits `text` around the first case-sensitive match of `part`. */
function splitAround(text: string, part: string): [string, string, string] {
  const at = text.indexOf(part);
  if (at === -1) return [text, "", ""];
  return [text.slice(0, at), part, text.slice(at + part.length)];
}

/*
 * "The Spa & Massage Center" — intro to the spa treatments.
 * Server component; only the fades (FadeUp) are client code.
 *
 * Everything sits in one rounded panel inside ResponsivePageContainer, so the section
 * never runs past the page's content width or gutters.
 *
 * Layout
 *   lg+: exactly one screen tall; the Spacers above and below the panel sit inside the
 *        section (the top one clears the fixed header). Copy and the
 *        products still life on the left; the portrait on the right fills the panel's
 *        height, so the whole section is always in view, whatever the screen height.
 *   md:  same two columns, natural height.
 *   <md: copy, portrait, products — centred (the left column becomes `contents` and
 *        CSS order puts the portrait between the copy and the products).
 *
 * The products photo has a white background; `mix-blend-multiply` drops the white onto
 * the panel so it reads as a cut-out with no visible box.
 */
export function SpaCenterSection({ content = spaCenterContent }: SpaCenterSectionProps) {
  const { id, eyebrow, title, emphasis, description, highlight, image, productsImage, badge } = content;
  const [titleBefore, titleEmphasis, titleAfter] = splitAround(title, emphasis);
  const [textBefore, textHighlight, textAfter] = splitAround(description, highlight);
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flow-root bg-ivory lg:flex lg:h-svh lg:min-h-176 lg:max-h-256 lg:flex-col"
    >
      <Spacer />
      <div className="lg:min-h-0 lg:flex-1">
        <ResponsivePageContainer>
          <div className="relative isolate h-full overflow-hidden rounded-4xl bg-linear-to-br from-sage/70 via-card to-ivory p-6 ring-1 ring-forest/10 sm:p-10 lg:p-[clamp(2rem,4svh,3.5rem)] xl:px-16">
            {/* Decorative: soft halo and a gold hairline, kept inside the panel. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-gold)_22%,transparent),transparent)]"
            />
            <div aria-hidden="true" className="hairline absolute inset-x-10 bottom-0 opacity-70" />

            <div className="grid h-full items-center gap-y-10 md:grid-cols-12 md:gap-x-10 lg:gap-x-14">
              {/* Copy + products */}
              <div className="text-center max-md:contents md:col-span-7 md:flex md:h-full md:flex-col md:items-start md:justify-center md:text-left lg:justify-between lg:py-2">
                <FadeUp className="flex flex-col items-center max-md:order-1 md:items-start">
                  {/* Below md the rules flex (up to their usual 3rem) so the label stays on one line, even at 320px. */}
                  <p className="flex items-center gap-3 text-emerald max-md:w-full max-md:justify-center sm:gap-4">
                    <span aria-hidden="true" className="gold-rule max-md:w-auto max-md:min-w-3 max-md:max-w-12 max-md:flex-1" />
                    <span className="eyebrow whitespace-nowrap text-2xs md:text-xs">{eyebrow}</span>
                    <span aria-hidden="true" className="gold-rule max-md:w-auto max-md:min-w-3 max-md:max-w-12 max-md:flex-1 md:hidden" />
                  </p>
                  <h2
                    id={headingId}
                    className="mt-4 max-w-[15ch] text-balance font-display text-[clamp(2.1rem,min(4.4vw,7svh),4rem)] leading-[1.04] tracking-[-0.02em] text-forest lg:mt-5"
                  >
                    {titleBefore}
                    {titleEmphasis && <span className="italic text-emerald">{titleEmphasis}</span>}
                    {titleAfter}
                  </h2>
                  <p className="mt-5 max-w-lg text-[0.95rem] leading-[1.8] text-charcoal/80 md:text-base lg:mt-6 lg:text-[clamp(0.95rem,2svh,1.0625rem)]">
                    {textBefore}
                    {textHighlight && <strong className="font-semibold text-forest">{textHighlight}</strong>}
                    {textAfter}
                  </p>
                </FadeUp>

                <FadeUp delay={0.2} className="mix-blend-multiply max-md:order-3 max-md:mx-auto max-md:w-full max-md:max-w-[18rem] md:mt-8 lg:mt-4">
                  <div className="relative motion-safe:animate-float">
                    <ImageNumber page="spa" n={2} />
                    <Image
                      src={productsImage.src}
                      alt={productsImage.alt}
                      width={productsImage.width}
                      height={productsImage.height}
                      sizes="(min-width: 1024px) 24rem, (min-width: 768px) 20rem, 18rem"
                      quality={90}
                      className="h-auto w-full md:w-[min(100%,20rem)] lg:h-[min(28svh,16rem)] lg:w-auto"
                    />
                  </div>
                </FadeUp>
              </div>

              {/* Portrait */}
              <FadeUp
                delay={0.1}
                className="mx-auto w-full max-w-[19rem] max-md:order-2 md:col-span-5 md:max-w-none lg:flex lg:h-full lg:items-center lg:justify-end"
              >
                <figure className="relative aspect-[400/569] w-full lg:h-full lg:max-h-full lg:w-auto lg:max-w-full">
                  <div className="absolute inset-0 overflow-hidden rounded-3xl shadow-float ring-1 ring-white/60">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 28rem, (min-width: 768px) 36vw, 19rem"
                      quality={90}
                      className="object-cover"
                    />
                    <ImageNumber page="spa" n={3} />

                  </div>
                  <figcaption className="absolute -left-3 bottom-6 rounded-xl bg-snow/90 px-4 py-3 shadow-soft ring-1 ring-forest/10 backdrop-blur-md sm:-left-6 md:bottom-10 md:px-5 md:py-3.5">
                    <span className="block font-display text-lg italic leading-none text-emerald md:text-xl">
                      {badge.value}
                    </span>
                    <span className="eyebrow mt-2 block text-3xs text-muted-foreground">{badge.label}</span>
                  </figcaption>
                </figure>
              </FadeUp>
            </div>
          </div>
        </ResponsivePageContainer>
      </div>
      <Spacer />
    </section>
  );
}
