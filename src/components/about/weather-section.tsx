import Link from "next/link";

import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import Spacer from "@/components/layout/spacer";
import { weatherContent } from "@/lib/about-story";

import { ScrollReveal } from "./scroll-reveal";
import { SeasonTiltCard } from "./season-tilt-card";
import { LineIcon, StoryEyebrow } from "./story-ornaments";

/*
 * "Upasana Retreat Weather" — soft sage-tinted band with three season cards that tilt
 * gently in 3D on hover (SeasonTiltCard). Server component: all text is in the HTML.
 */
export function WeatherSection() {
  const { id, eyebrow, title, intro, seasons, links } = weatherContent;
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flow-root bg-ivory"
    >
      <Spacer />
      <ResponsivePageContainer>
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <StoryEyebrow>{eyebrow}</StoryEyebrow>
          <h2
            id={headingId}
            className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-[0.005em] text-forest"
          >
            {title}
          </h2>
          <p className="mt-4 text-[0.925rem] leading-[1.75] md:text-base text-charcoal/75">{intro}</p>
        </ScrollReveal>

        <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3 lg:gap-8">
          {seasons.map((season, index) => (
            <li key={season.name}>
              <ScrollReveal delay={index * 0.12} className="h-full">
                <SeasonTiltCard>
                  <article className="relative flex h-full flex-col rounded-[1.75rem] border border-white bg-snow/80 p-7 shadow-soft transform-3d md:p-8">
                    {/* Content lifted forward for depth while the card tilts */}
                    <div className="flex h-full flex-col transform-[translateZ(28px)]">
                      <span className="flex size-12 items-center justify-center rounded-full border border-gold/40">
                        <LineIcon name={season.icon} />
                      </span>
                      <h3 className="mt-6 font-display text-display-sm text-forest">{season.name}</h3>
                      <p className="mt-3 flex items-baseline gap-3">
                        <span className="font-display text-[clamp(2.5rem,4vw,3.25rem)] leading-none text-gold">
                          {season.figure}
                        </span>
                        <span className="eyebrow text-3xs text-muted-foreground">{season.figureLabel}</span>
                      </p>
                      <p className="mt-5 text-sm leading-relaxed text-charcoal/75 md:text-[0.95rem]">{season.text}</p>
                      <p className="mt-auto border-t border-gold/25 pt-4 text-sm text-forest">
                        <span className="eyebrow mr-2 text-3xs text-gold">Best for</span>
                        {season.bestFor}
                      </p>
                    </div>
                  </article>
                </SeasonTiltCard>
              </ScrollReveal>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Plan your days around our{" "}
          {links.map((link, index) => (
            <span key={link.href}>
              <Link
                href={link.href}
                className="border-b border-gold/60 pb-0.5 text-forest transition-colors duration-500 hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {link.label}
              </Link>
              {index < links.length - 1 ? " and " : "."}
            </span>
          ))}
        </p>
      </ResponsivePageContainer>
      <Spacer />
    </section>
  );
}
