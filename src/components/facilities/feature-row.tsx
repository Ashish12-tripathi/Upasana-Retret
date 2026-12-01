import Image from "next/image";
import Link from "next/link";

import { ScrollReveal } from "@/components/about/scroll-reveal";
import { ImageNumber, type ImageNo } from "@/components/common/image-number";
import type { FeatureImage } from "@/lib/facilities";
import { cn } from "@/lib/utils/cn";

import { ListScroll } from "./list-scroll";

type FeatureRowProps = {
  id: string;
  eyebrow: string;
  title: string;
  /** Quiet detail line under the heading, e.g. ["1,400 sq ft", "Meetings, events & groups"]. */
  meta: readonly string[];
  paragraph: string;
  listTitle: string;
  list: readonly string[];
  cta?: { label: string; href: string };
  image: FeatureImage;
  /** Photo on the right (desktop). */
  reverse?: boolean;
  /** Temporary review badge for the photo (see ImageNumber). */
  imageNo?: ImageNo;
};

/*
 * One facility as a photo-and-text row: alternating sides on desktop, photo first on
 * mobile. On desktop the photo fills its column and matches the text's height exactly,
 * so the row is only as tall as its content. A single hairline gold border is set inside
 * the photo; it zooms very slowly on hover. The text is kept plain for easy reading:
 * eyebrow, serif heading, a quiet detail line, the description, a two-column list on
 * hairlines and an understated text link.
 * Server component: all text is in the HTML; only the reveal wrappers are client code.
 */
export function FeatureRow({
  id,
  eyebrow,
  title,
  meta,
  paragraph,
  listTitle,
  list,
  cta,
  image,
  reverse = false,
  imageNo,
}: FeatureRowProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid gap-8 md:gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16 xl:gap-20"
    >
      {/* Photo — fills the row's height on desktop */}
      <ScrollReveal className={cn("h-full", reverse && "lg:order-2")}>
        <div className="group/media relative aspect-4/3 h-full overflow-hidden rounded-md bg-forest shadow-[0_2px_6px_-2px_oklch(0.2_0.03_172/0.18),0_30px_60px_-34px_oklch(0.2_0.03_172/0.5)] lg:aspect-auto lg:min-h-full">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 46vw, 100vw"
            quality={90}
            loading="lazy"
            className="object-cover transition-[scale] duration-1600 ease-out-expo group-hover/media:scale-[1.04]"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          {imageNo && <ImageNumber {...imageNo} className="left-3 top-3" />}

        </div>
      </ScrollReveal>

      {/* Text */}
      <ScrollReveal delay={0.1} className={cn("flex flex-col justify-center lg:py-4", reverse && "lg:order-1")}>
        <p className="eyebrow text-[0.75rem] text-gold max-md:text-center md:text-[0.8125rem]">{eyebrow}</p>
        <h2
          id={headingId}
          className="mt-3 font-display text-[1.55rem] leading-[1.1] tracking-[-0.005em] text-forest max-md:text-center md:text-[clamp(2.25rem,3.6vw,3.1rem)] md:leading-[1.05]"
        >
          {title}
        </h2>
        <p className="mt-2 text-[0.8125rem] italic text-muted-foreground max-md:text-center md:mt-3 md:text-[0.95rem]">
          {meta.map((item, index) => (
            <span key={item}>
              {index > 0 && (
                <span aria-hidden="true" className="mx-2 not-italic text-gold">
                  /
                </span>
              )}
              {item}
            </span>
          ))}
        </p>

        <p className="mt-4 max-w-xl text-[0.9rem] leading-[1.75] text-charcoal/80 max-md:mx-auto max-md:max-w-[21rem] md:mt-6 md:text-[1.0625rem] md:leading-[1.8]">{paragraph}</p>

        <div className="mt-6 max-w-xl md:mt-7">
          <ListScroll title={listTitle} items={list} />
        </div>

        {cta && (
          <Link
            href={cta.href}
            className="group/cta mt-7 inline-flex items-center gap-3 self-start max-md:self-center md:mt-8 text-sm font-medium text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="border-b border-gold pb-1 transition-colors duration-500 group-hover/cta:border-forest">
              {cta.label}
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="size-4 text-gold transition-[translate] duration-500 ease-out-expo group-hover/cta:translate-x-1.5"
            >
              <path d="M5 12h14m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
      </ScrollReveal>
    </section>
  );
}
