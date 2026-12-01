import Image from "next/image";

import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { upasanaHouseContent, type StoryImage } from "@/lib/about-story";
import { ImageNumber, type ImageNo } from "@/components/common/image-number";
import { cn } from "@/lib/utils/cn";

import { ScrollReveal } from "./scroll-reveal";
import { LineIcon, StoryEyebrow } from "./story-ornaments";

/*
 * "Upasana House" — stacked photo frames (a lifted main photo with two smaller
 * framed photos overlapping it) beside the story, features, CTAs and, under them, the link
 * to the resort's Form MGT-7A (PDF).
 * Server component: all text is in the HTML; only the reveal wrappers are client code.
 */
export function UpasanaHouseSection() {
  const { id, eyebrow, title, paragraph, features, primaryCta, secondaryCta, images, mgt7a } =
    upasanaHouseContent;
  const headingId = `${id}-heading`;
  const [galleryTop, galleryBottom] = images.gallery;

  return (
    <section id={id} aria-labelledby={headingId} className="bg-ivory">
      <ResponsivePageContainer>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-28">
          {/* Stacked photo frames */}
          <ScrollReveal className="px-3 pb-10 pt-8 sm:px-8 lg:px-6">
            <div className="group/frames relative">
              <FramedPhoto
                image={images.main}
                imageNo={{ page: "about", n: 10 }}
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="aspect-4/3 rounded-[1.75rem] shadow-[0_2px_6px_-2px_oklch(0.2_0.03_172/0.2),0_24px_48px_-24px_oklch(0.2_0.03_172/0.45),0_60px_90px_-50px_oklch(0.2_0.03_172/0.5)]"
              />
              <FramedPhoto
                image={galleryTop}
                imageNo={{ page: "about", n: 11 }}
                sizes="(min-width: 1024px) 18vw, 40vw"
                className="absolute -right-3 -top-8 aspect-4/3 w-[42%] rotate-3 rounded-2xl border-[5px] border-white shadow-float transition-[rotate,translate] duration-700 ease-out-expo group-hover/frames:-translate-y-1.5 group-hover/frames:rotate-5 sm:-right-6 md:border-[6px]"
              />
              <FramedPhoto
                image={galleryBottom}
                imageNo={{ page: "about", n: 12 }}
                sizes="(min-width: 1024px) 18vw, 40vw"
                className="absolute -bottom-10 -left-3 aspect-4/3 w-[44%] -rotate-3 rounded-2xl border-[5px] border-white shadow-float transition-[rotate,translate] duration-700 ease-out-expo group-hover/frames:translate-y-1.5 group-hover/frames:-rotate-5 sm:-left-6 md:border-[6px]"
              />
            </div>
          </ScrollReveal>

          {/* Story */}
          <ScrollReveal delay={0.1}>
            <StoryEyebrow className="max-lg:text-center">{eyebrow}</StoryEyebrow>
            <h2
              id={headingId}
              className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-[0.005em] text-forest max-lg:text-center"
            >
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-[0.925rem] leading-[1.75] md:text-base text-charcoal/75">{paragraph}</p>

            <ul className="mt-8 grid max-w-xl gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-charcoal md:text-[0.95rem]">
                  <LineIcon name="leaf" className="mt-0.5 size-4.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href={primaryCta.href} variant="forest" size="lg">
                {primaryCta.label}
              </Button>
              <Button href={secondaryCta.href} variant="outline-dark" size="lg">
                {secondaryCta.label}
              </Button>
            </div>

            {/* Form MGT-7A (statutory document), as on the existing page */}
            <a
              href={mgt7a.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/doc mt-8 inline-flex items-center gap-3.5 rounded-full py-1 pl-1 pr-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {/* Document seal: gold ring, fills gold on hover */}
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold bg-forest text-gold outline outline-offset-3 outline-gold/35 transition-colors duration-500 group-hover/doc:bg-gold group-hover/doc:text-forest">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" className="size-4.5">
                  <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" strokeLinejoin="round" />
                  <path d="M14 3v5h5" strokeLinejoin="round" />
                  <path d="M9 13h6M9 16.5h4" strokeLinecap="round" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="font-display text-[0.98rem] leading-snug text-forest transition-colors duration-500 group-hover/doc:text-emerald md:text-[1.05rem]">
                  {mgt7a.label}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-gold">
                  {mgt7a.meta}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    className="size-3.5 transition-[translate] duration-500 ease-out-expo group-hover/doc:translate-x-0.5 group-hover/doc:-translate-y-0.5"
                  >
                    <path d="M7 17L17 7m0 0H9m8 0v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
              <span className="sr-only">(opens a PDF in a new tab)</span>
            </a>
          </ScrollReveal>
        </div>
      </ResponsivePageContainer>
    </section>
  );
}

function FramedPhoto({
  image,
  imageNo,
  sizes,
  className,
}: {
  image: StoryImage;
  imageNo: ImageNo;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-forest-deep", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        quality={90}
        loading="lazy"
        className="object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      <ImageNumber {...imageNo} />
    </div>

  );
}
