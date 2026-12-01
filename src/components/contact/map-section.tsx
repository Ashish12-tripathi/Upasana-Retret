import { FadeUp } from "@/components/common/fade-up";
import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { contactMapContent } from "@/lib/contact-page";

type MapSectionProps = {
  content?: typeof contactMapContent;
};

/*
 * "Find Us Here": a location card inside the page container — the Google Map on
 * top, and below it a bar with the place name, address and a "Get Directions" link.
 *   Tablet/desktop (md+): name and address left, button right.
 *   Mobile: name, address, then a full-width button.
 * The iframe loads lazily, so it costs nothing until the visitor scrolls near it.
 * Vertical spacing: none of its own; the page places a <Spacer /> above and below it.
 */
export function MapSection({ content = contactMapContent }: MapSectionProps) {
  const { id, heading, title, address, directions, frameTitle, embedUrl } = content;
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="bg-ivory">
      <ResponsivePageContainer>
        <FadeUp>
          <h2
            id={headingId}
            className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.015em] text-forest"
          >
            {heading}
          </h2>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-6 md:mt-8">
          <div className="overflow-hidden border border-forest/15 bg-card shadow-soft">
            {/* Map */}
            <div className="h-62.5 w-full bg-sage md:h-75">
              <iframe
                src={embedUrl}
                title={frameTitle}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="block size-full border-0"
              />
            </div>

            {/* Info bar */}
            <div className="flex flex-col items-start gap-5 border-t border-forest/10 px-5 py-5 md:flex-row md:items-center md:justify-between md:gap-10 md:px-8 md:py-6">
              <div className="min-w-0">
                <h3 className="font-display text-xl leading-tight text-forest md:text-2xl">{title}</h3>
                <address className="mt-1.5 text-sm leading-relaxed not-italic text-charcoal/75 md:text-base">
                  {address}
                </address>
              </div>

              <Button href={directions.href} variant="forest" fullWidth="mobile" className="shadow-soft">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 11l18-8-8 18-2-8-8-2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {directions.label}
              </Button>
            </div>
          </div>
        </FadeUp>
      </ResponsivePageContainer>
    </section>
  );
}
