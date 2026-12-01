import Image from "next/image";

import { Tilt3D, Tilt3DGlare, Tilt3DLayer } from "@/components/common/tilt-3d";
import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { ImageNumber } from "@/components/common/image-number";
import { motherNatureContent } from "@/lib/about-story";

import { ScrollReveal } from "./scroll-reveal";
import { LineIcon, StoryEyebrow } from "./story-ornaments";

/*
 * "Feel the True Mother Nature" — a compact split layout that fits one laptop screen:
 * a 3D "postcard" of the resort (photo, gold frame set back, glass quote card and altitude
 * badge floating forward; tilts gently toward the mouse) beside the heading, a short story,
 * three highlights and a CTA. On desktop the text is kept compact so it spans the photo's height.
 * Server component: all text is in the HTML; only the tilt and reveal wrappers are client code.
 */
export function MotherNatureSection() {
  const { id, eyebrow, quote, title, paragraph, highlights, badge, link, image } = motherNatureContent;
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative isolate overflow-hidden bg-ink py-12 text-ivory sm:py-16 md:py-24"
    >
      {/* Soft emerald and gold glows so the dark band feels lit, not flat */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_30%,oklch(0.42_0.06_165/0.55),transparent_60%),radial-gradient(ellipse_at_85%_90%,oklch(0.72_0.08_80/0.14),transparent_55%)]"
      />

      <ResponsivePageContainer>
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16 xl:gap-24">
          {/* 3D postcard */}
          <ScrollReveal className="sm:px-4 lg:px-0">
            <Tilt3D max={6} innerClassName="pb-0 sm:pb-12">
              {/* Gold frame set back behind the photo */}
              <Tilt3DLayer
                depth={-40}
                className="absolute inset-x-0 top-0 aspect-16/10 translate-x-3 translate-y-3 rounded-[1.75rem] border border-gold/45 sm:translate-x-5 sm:translate-y-5"
              />

              {/* Photo */}
              <Tilt3DLayer className="relative aspect-16/10 overflow-hidden rounded-[1.75rem] bg-forest-deep shadow-[0_30px_70px_-30px_oklch(0_0_0/0.8)]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  quality={90}
                  loading="lazy"
                  className="object-cover transition-transform duration-1200 ease-out-expo group-hover/tilt:scale-[1.04]"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/45 via-transparent to-transparent" />
                <Tilt3DGlare />
                <ImageNumber page="about" n={9} />

              </Tilt3DLayer>

              {/* Altitude badge, floating forward */}
              <Tilt3DLayer
                depth={70}
                className="absolute -top-4 right-4 flex flex-col items-center rounded-2xl border border-white/25 bg-ink/55 px-4 py-2.5 text-center shadow-float backdrop-blur-md sm:-right-4 sm:-top-5"
              >
                <span className="font-display text-xl leading-none text-gold md:text-2xl">{badge.value}</span>
                <span className="eyebrow mt-1 text-3xs text-ivory/75">{badge.label}</span>
              </Tilt3DLayer>

              {/* Glass quote card, floating forward over the photo's corner */}
              <Tilt3DLayer
                depth={55}
                className="relative mx-4 -mt-10 rounded-2xl border border-white/30 bg-snow/12 p-5 shadow-float backdrop-blur-xl sm:absolute sm:bottom-0 sm:-left-5 sm:mx-0 sm:mt-0 sm:max-w-[17.5rem] md:p-6"
              >
                <blockquote>
                  <p className="font-display text-[0.95rem] italic leading-snug text-snow md:text-base">
                    “{quote.text}”
                  </p>
                  <footer className="mt-3 flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-6 bg-gold" />
                    <cite className="eyebrow text-3xs not-italic text-ivory/75">{quote.author}</cite>
                  </footer>
                </blockquote>
              </Tilt3DLayer>
            </Tilt3D>
          </ScrollReveal>

          {/* Story */}
          <ScrollReveal delay={0.1} className="text-center lg:pb-12 lg:text-left">
            <StoryEyebrow>{eyebrow}</StoryEyebrow>
            <h2
              id={headingId}
              className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-[0.005em] text-snow"
            >
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[0.925rem] leading-[1.75] text-ivory/80 md:text-base lg:mx-0">
              {paragraph}
            </p>

            <ul className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-3 border-t border-gold/30 pt-6 sm:gap-5 lg:mx-0 lg:mt-6 lg:pt-5">
              {highlights.map((item) => (
                <li key={item.title} className="flex flex-col items-center lg:items-start">
                  <LineIcon name={item.icon} className="size-6 lg:size-5" />
                  <h3 className="mt-2.5 font-display lg:mt-2 text-base text-snow md:text-lg">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/65 md:text-[0.8125rem]">{item.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 lg:mt-6">
              <Button href={link.href} variant="outline-light" size="md">
                {link.label}
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </ResponsivePageContainer>
    </section>
  );
}
