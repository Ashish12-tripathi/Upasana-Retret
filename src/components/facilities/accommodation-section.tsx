import { ScrollReveal } from "@/components/about/scroll-reveal";
import { StoryEyebrow } from "@/components/about/story-ornaments";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { accommodationContent } from "@/lib/facilities";

import { RoomShowcase } from "./room-showcase";

/*
 * "Twin, Duplex & Dormitory" — compact heading, then the interactive room selector with
 * its photo stage (RoomShowcase) and the "Plan your stay" booking bar.
 * Server component wrapper; RoomShowcase is client code but server-rendered, so every
 * room's name, text and photo are in the HTML.
 */
export function AccommodationSection() {
  const { id, eyebrow, title, subtitle, roomTypes, includesTitle, includes, booking } = accommodationContent;
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="overflow-hidden bg-ivory"
    >
      <ResponsivePageContainer>
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <StoryEyebrow>{eyebrow}</StoryEyebrow>
          <h2
            id={headingId}
            className="mt-3 whitespace-nowrap font-display text-[clamp(1.5rem,5.5vw,2.5rem)] leading-[1.1] tracking-[-0.005em] text-forest"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[0.9rem] leading-relaxed text-muted-foreground md:max-w-none md:text-base">
            {subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8 md:mt-10">
          <RoomShowcase rooms={roomTypes} includesTitle={includesTitle} includes={includes} booking={booking} />
        </ScrollReveal>
      </ResponsivePageContainer>
    </section>
  );
}
