import Image from "next/image";

import { ScrollReveal } from "@/components/about/scroll-reveal";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { ImageNumber } from "@/components/common/image-number";
import { poolContent } from "@/lib/facilities";

import { FIRST_FEATURE_IMAGE_NO } from "./facility-features-section";

/*
 * "Swimming Pool" — closes the page as a large photograph card, the same width as the
 * sections above it, with the text set over it behind a thin gold rule: eyebrow, a serif
 * heading, the existing page's description and the highlights separated by gold diamonds.
 * The shade runs bottom-up on mobile (text at the bottom) and left-to-right on desktop
 * (text on the left); the photo zooms very slowly on hover, like the rows above.
 * Vertical spacing: none of its own; the page places a <Spacer /> above and below it.
 * Server component: all text is in the HTML; only the reveal wrapper is client code.
 */
export function PoolSection() {
  const { id, eyebrow, title, paragraph, highlights, image } = poolContent;
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="bg-ivory">
      <ResponsivePageContainer>
        <ScrollReveal>
          <div className="group/pool relative isolate flex min-h-[34rem] items-end overflow-hidden rounded-md bg-ink text-ivory shadow-[0_2px_6px_-2px_oklch(0.2_0.03_172/0.18),0_30px_60px_-34px_oklch(0.2_0.03_172/0.5)] md:min-h-[clamp(32rem,78svh,42rem)] md:items-center">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              quality={90}
              loading="lazy"
              className="-z-20 object-cover transition-[scale] duration-1600 ease-out-expo group-hover/pool:scale-[1.04]"
            />
            {/* After the hall and recreation rows. */}
            <ImageNumber page="facilities" n={FIRST_FEATURE_IMAGE_NO + 2} className="left-3 top-3" />

            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/55 to-ink/10 md:bg-linear-to-r md:from-ink/90 md:via-ink/50 md:to-ink/0"
            />

            <div className="w-full px-[1.5rem] py-[2.5rem] sm:px-[2.5rem] md:px-[3.5rem] md:py-[3.5rem]">
              <div className="max-w-xl text-center md:border-l md:border-gold/60 md:pl-8 md:text-left">
                <p className="eyebrow text-[0.75rem] text-gold md:text-[0.8125rem] [text-shadow:0_1px_12px_oklch(0_0_0/0.5)]">{eyebrow}</p>
                <h2
                  id={headingId}
                  className="mt-3 font-display text-[1.55rem] leading-[1.1] md:leading-[1.05] tracking-[-0.005em] text-snow [text-shadow:0_2px_28px_oklch(0_0_0/0.55)] md:text-[clamp(2.4rem,3.8vw,3.25rem)]"
                >
                  {title}
                </h2>
                <p className="mt-4 text-left text-[0.9rem] leading-[1.75] text-snow/95 max-md:mx-auto max-md:max-w-[21rem] [text-shadow:0_1px_14px_oklch(0_0_0/0.6)] md:text-[1.0625rem]">
                  {paragraph}
                </p>
                <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.7rem] font-semibold md:mt-6 md:justify-start md:text-xs uppercase tracking-[0.18em] text-gold [text-shadow:0_1px_10px_oklch(0_0_0/0.6)]">
                  {highlights.map((item, index) => (
                    <span key={item} className="flex items-center gap-3">
                      {index > 0 && <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold/70" />}
                      {item}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </ResponsivePageContainer>
    </section>
  );
}
