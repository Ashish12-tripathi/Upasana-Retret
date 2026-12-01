import Image from "next/image";

import { ImageNumber, type ImageNo } from "@/components/common/image-number";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { aboutHeroContent, type AboutHeroContent } from "@/lib/about";
import { animationDelay as delay } from "@/lib/intro";

type CommonHeroProps = {
  /** The one line of text on the hero; also the page's <h1>. */
  title: string;
  /** Banner photograph. Defaults to the valley view. */
  image?: AboutHeroContent["image"];
  /** Photo crop classes (object-position). Defaults to slightly right of centre on mobile, centred on desktop. */
  imageClassName?: string;
  /** Temporary review badge for the banner photo (see ImageNumber). */
  imageNo?: ImageNo;
};

/*
 * Page-title banner: the valley photograph full-bleed with one line of white display type.
 *
 * Built for speed (server component, zero client JavaScript):
 *   - Entrance: the photo settles in once (fade + slight zoom-out) and the title's
 *     words rise. Pure CSS, opacity/transform only, so it runs on the GPU compositor.
 *   - Scroll: the photo drifts slower than the page and the title fades out, via CSS
 *     scroll-driven animations (`banner-scroll-*` in globals.css). Off the main thread;
 *     browsers without support simply show a static banner.
 * Nothing loops, and all motion is skipped under prefers-reduced-motion.
 *
 * Height
 *   below md:        ~62% of the screen (min 22rem), so the page's first section peeks
 *                    in below the banner instead of the banner filling the whole phone.
 *   md+:             one full screen (min 40rem).
 *   phone-landscape: exactly one screen; the 40rem minimum would be ~1.6 screens tall.
 *
 * Title: centred vertically at every size, in the area below the fixed header (the top
 * padding matches the header's height, so it sits in the middle of the visible photo).
 */
export function CommonHero({
  title,
  image = aboutHeroContent.image,
  imageClassName = "object-[58%_center] md:object-center",
  imageNo,
}: CommonHeroProps) {
  const words = title.split(" ");

  return (
    <section className="relative isolate flex h-[62svh] min-h-88 w-full items-center overflow-hidden bg-ink md:h-svh md:min-h-160 phone-landscape:min-h-0">
      <div className="banner-scroll-photo absolute inset-0 -z-10">
        <div className="absolute inset-0 animate-banner-settle">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className={`object-cover ${imageClassName}`}
          />
        </div>
      </div>

      {/* Top shade keeps the white header legible over the bright sky; the vignette
          and deeper base seat the title and give the photo a low-lit, royal feel. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-veil" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(75%_65%_at_50%_55%,transparent_30%,color-mix(in_oklab,var(--color-ink)_55%,transparent)_100%)]"
      />

      {imageNo && <ImageNumber {...imageNo} className="left-4 top-24 md:top-28" />}

      <div className="banner-scroll-title relative
 w-full pt-20 text-center md:pt-24 phone-landscape:pt-14">
        <ResponsivePageContainer>
          <h1 className="font-display text-[clamp(2.5rem,11vw,3.25rem)] leading-[0.95] md:text-[clamp(3.5rem,15vw,9.5rem)] phone-landscape:text-[clamp(2.75rem,16svh,5rem)] tracking-[-0.02em] text-snow [text-shadow:0_2px_40px_color-mix(in_oklab,var(--color-ink)_55%,transparent)]">
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>
                {/* Each word rises out of a clipped line; real spaces keep the heading readable for search. */}
                <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <span className="inline-block animate-word-rise" style={delay(0.35 + index * 0.12, 1.3)}>
                    {word}
                  </span>
                </span>
                {index < words.length - 1 && " "}
              </span>
            ))}
          </h1>
        </ResponsivePageContainer>
      </div>
    </section>
  );
}
