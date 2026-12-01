import Image from "next/image";

import { ScrollReveal } from "@/components/about/scroll-reveal";
import { StoryEyebrow } from "@/components/about/story-ornaments";
import { ImageNumber } from "@/components/common/image-number";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { wildlifeContent } from "@/lib/nature-trails";
import { cn } from "@/lib/utils/cn";

/* Each print sits at its own gentle angle, like photographs laid on a table. The middle
   print is on top where corners meet. All three are white; the hovered one turns cream. */
const PRINTS = [
  { tilt: "rotate-3", paper: "bg-snow" },
  { tilt: "-rotate-3 md:-translate-y-1", paper: "bg-snow" },
  { tilt: "rotate-[2.5deg]", paper: "bg-snow" },
] as const;

/*
 * "Bird & Animal Watchers' Paradise" — the existing page's Western Ghats section as three
 * photo prints (Shola Forests, Birds, Animals): a wide border, the photo, a serif title,
 * one line of text and a quiet line of species, on the page's ivory. On desktop the
 * prints sit side by side with alternating tilts, so only the middle print's corners meet its
 * neighbours diagonally; the hovered one keeps its tilt, lifts slightly and comes to the
 * front. On mobile they stack as smaller prints with the same alternating tilts, so each
 * print's corner meets the next one's edge; the species line is desktop-only there.
 * Vertical spacing: its own (the sage band carries its padding), so no <Spacer /> around it.
 * Server component: all text is in the HTML; only the reveal wrappers are client code.
 */
export function WildlifeSection() {
  const { id, eyebrow, title, subtitle, cards } = wildlifeContent;
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="overflow-hidden bg-ivory py-12 md:py-16"
    >
      <ResponsivePageContainer>
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <StoryEyebrow>{eyebrow}</StoryEyebrow>
          <h2
            id={headingId}
            className="mt-3 text-balance font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.005em] text-forest"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground md:text-base">
            {subtitle}
          </p>
        </ScrollReveal>

        <ul className="mt-6 flex flex-col items-center gap-1 pb-4 pt-2 md:flex-row md:items-stretch md:gap-4 md:px-2">
          {cards.map((card, index) => {
            const print = PRINTS[index % PRINTS.length]!;
            return (
              <li
                key={card.title}
                className={cn(
                  "relative w-[86%] max-w-sm focus-within:z-20 hover:z-20 md:w-auto md:max-w-none md:flex-1",
                  // The middle print lies on top where the corners meet (top-left with the first print,
                  // bottom-right with the third), as in a hand-laid set.
                  index === 1 ? "z-10" : "z-0",
                )}
              >
                <ScrollReveal delay={index * 0.12} className="h-full">
                  {/* Focusable so a tap on touch screens gives the same lift as hover on desktop */}
                  <article
                    tabIndex={0}
                    className={cn(
                      "group/print flex h-full flex-col p-2.5 pb-4 shadow-[0_2px_6px_-2px_oklch(0.2_0.03_172/0.16),0_24px_44px_-28px_oklch(0.2_0.03_172/0.45)] transition-[rotate,translate,scale,box-shadow,background-color] duration-700 hover:bg-ivory ease-out-expo hover:-translate-y-2 hover:scale-[1.025] hover:shadow-[0_4px_10px_-4px_oklch(0.2_0.03_172/0.2),0_44px_70px_-30px_oklch(0.2_0.03_172/0.55)] focus:-translate-y-2 focus:scale-[1.025] focus:bg-ivory focus:shadow-[0_4px_10px_-4px_oklch(0.2_0.03_172/0.2),0_44px_70px_-30px_oklch(0.2_0.03_172/0.55)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none sm:p-4 sm:pb-6",
                      print.tilt,
                      print.paper,
                    )}
                  >
                    <div className="relative aspect-3/2 overflow-hidden bg-forest-deep">
                      <Image
                        src={card.image.src}
                        alt={card.image.alt}
                        fill
                        sizes="(min-width: 768px) 30vw, 78vw"
                        quality={90}
                        loading="lazy"
                        className="object-cover transition-[scale] duration-1600 ease-out-expo group-hover/print:scale-[1.04] group-focus/print:scale-[1.04]"
                        style={card.image.position ? { objectPosition: card.image.position } : undefined}
                      />
                      {/* TRAILS-1 is the banner, so cards start at 2. */}
                      <ImageNumber page="trails" n={2 + index} />
                    </div>


                    <div className="flex flex-1 flex-col px-2 pt-3 text-center md:px-4 md:pt-4">
                      <h3 className="font-display text-xl leading-tight text-gold sm:text-[1.6rem] md:text-[1.75rem]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75 md:mt-2 md:text-[0.95rem]">{card.text}</p>
                      <p className="mt-auto hidden pt-3 font-display text-[0.9rem] italic leading-relaxed text-forest/80 md:block">
                        {card.tags.join(" · ")}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </ResponsivePageContainer>
    </section>
  );
}
