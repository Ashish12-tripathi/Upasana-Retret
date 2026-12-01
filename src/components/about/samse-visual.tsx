"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";

import { Tilt3D, Tilt3DGlare, Tilt3DLayer } from "@/components/common/tilt-3d";
import { ImageNumber, type ImageNo } from "@/components/common/image-number";
import type { DeckImage, SamseContent } from "@/lib/about";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

/*
 * The Samse section's photographs as a 3D deck:
 *   back-left photo   (trek)    depth -90px
 *   back-right photo  (river)   depth -45px
 *   front photo       (aerial)  depth 0, with a cursor glare
 *   altitude badge              depth 70px, floating off the front photo's corner
 *
 * The cards start stacked and fan out once the deck scrolls into view; on hover they
 * fan a little wider and the whole deck tilts toward the mouse (Tilt3D). Phones get the
 * fanned deck and its depth without hover. Reduced motion: fanned at once, no tilt.
 * Fan motion uses the CSS `translate` / `rotate` properties, which compose with each
 * layer's translateZ — transform and opacity only.
 */

type SamseVisualProps = {
  image: SamseContent["image"];
  backImages: SamseContent["backImages"];
  badge: SamseContent["badge"];
};

// Landscape photos fill a 4:5 card, so each is drawn ~2.2x the card's width.
const SIZES = "(min-width: 1024px) 60vw, 120vw";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Fan position of a back card: closed (stacked), open, or open + hovered. */
function fan(side: -1 | 1, open: boolean, hover: boolean): CSSProperties {
  const x = !open ? 0 : hover ? 34 : 24; // % of the card's width
  const deg = !open ? 0 : hover ? 9 : 6;
  return { translate: `${side * x}% ${open ? 3 : 0}%`, rotate: `${side * deg}deg` };
}

export function SamseVisual({ image, backImages, badge }: SamseVisualProps) {
  // Hydration-safe: server and first client render assume reduced motion (deck open,
  // no transition), so the markup always matches; real preference applies right after.
  const reduceMotion = usePrefersReducedMotion();
  const deckRef = useRef<HTMLDivElement>(null);
  const inView = useInView(deckRef, { once: true, amount: 0.4 });
  const [hover, setHover] = useState(false);

  const open = inView || reduceMotion;
  const transition: CSSProperties = reduceMotion
    ? {}
    : { transition: `translate 1.2s ${EASE}, rotate 1.2s ${EASE}`, transitionDelay: open && !hover ? "0.25s" : "0s" };

  const [left, right] = backImages;

  return (
    <div
      ref={deckRef}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <Tilt3D max={7} innerClassName="flex h-[16.5rem] justify-center sm:h-[26rem] lg:h-[min(62vh,32rem)]">
        <Tilt3DLayer depth={-90} className="absolute top-0 h-full" style={{ ...transition, ...fan(-1, open, hover) }}>
          <DeckCard image={left} imageNo={{ page: "about", n: 3 }} className="opacity-90" />
        </Tilt3DLayer>
        <Tilt3DLayer depth={-45} className="absolute top-0 h-full" style={{ ...transition, ...fan(1, open, hover) }}>
          <DeckCard image={right} imageNo={{ page: "about", n: 4 }} imageNoClassName="right-2 top-2" className="opacity-95" />
        </Tilt3DLayer>

        {/* Front photo; lifts slightly on hover. Its own 3D context holds the badge. */}
        <Tilt3DLayer
          depth={0}
          className="absolute top-0 h-full transform-3d"
          style={{ ...transition, translate: `0 ${hover ? -2 : 0}%` }}
        >
          <DeckCard image={image} imageNo={{ page: "about", n: 2 }} priority glare />
          <Tilt3DLayer
            depth={70}
            className="absolute -bottom-5 -right-4 rounded-xl bg-snow/90 px-5 py-3.5 shadow-float ring-1 ring-forest/10 backdrop-blur-md md:-bottom-6 md:-right-8 md:px-6 md:py-4"
          >
            <p className="font-display text-3xl leading-none text-forest md:text-4xl">
              {badge.value}
              <span className="ml-1 text-lg text-emerald md:text-xl">{badge.unit}</span>
            </p>
            <p className="eyebrow mt-1.5 text-3xs text-muted-foreground">{badge.label}</p>
          </Tilt3DLayer>
        </Tilt3DLayer>
      </Tilt3D>
    </div>
  );
}

function DeckCard({
  image,
  priority = false,
  glare = false,
  imageNo,
  imageNoClassName,
  className,
}: {
  image: DeckImage;
  imageNo: ImageNo;
  imageNoClassName?: string;
  priority?: boolean;
  glare?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-4/5 h-full overflow-hidden rounded-2xl bg-forest-deep shadow-float ring-1 ring-white/40",
        className,
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={SIZES}
        quality={90}
        loading={priority ? "eager" : "lazy"}
        className="object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      {glare && <Tilt3DGlare />}
      <ImageNumber {...imageNo} className={imageNoClassName} />

    </div>
  );
}
