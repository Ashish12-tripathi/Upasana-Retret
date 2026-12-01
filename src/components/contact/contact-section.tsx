import Image from "next/image";
import type { ReactNode } from "react";

import { Tilt3D, Tilt3DGlare, Tilt3DLayer } from "@/components/common/tilt-3d";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { ImageNumber } from "@/components/common/image-number";
import { contactSectionContent, type ContactIcon, type ContactSectionContent } from "@/lib/contact-page";

import { ContactForm } from "./contact-form";
import { Enter3D } from "./enter-3d";

type ContactSectionProps = {
  content?: ContactSectionContent;
};

const linkClass =
  "transition-colors duration-500 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

/*
 * "Get in Touch": a photo panel with the contact details beside the enquiry form.
 *
 * 3D, in layers (Tilt3D), from back to front:
 *   0px   the photo under a deep overlay; it slowly zooms in on hover
 *   24px  a thin gold frame floating above the photo
 *   48px  the heading and contact details
 * With a mouse the panel tilts toward the pointer and a soft glare follows the cursor,
 * so the layers separate visibly. Both cards also swing in once as they scroll into
 * view (Enter3D, from opposite sides). Touch and reduced motion get the static layers.
 *
 *   Desktop (lg+): panel left (5/12), form right (7/12). Grid rows stretch, so both
 *   sides are always the same height, and spacing is kept tight so the whole section
 *   fits one laptop screen.
 *   Mobile/tablet: panel, then the form, full width.
 * Server component; only the tilt, the entrance and the form are client code.
 * Vertical spacing: none of its own; the page places a <Spacer /> above and below it.
 */
export function ContactSection({ content = contactSectionContent }: ContactSectionProps) {
  const { id, title, emphasis, image, details, form } = content;
  const [before, after] = title.split(emphasis);
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-x-clip bg-ivory">
      {/* `grid-cols-1` = minmax(0, 1fr): without it the single mobile column grows to the
          longest unbreakable word (the email addresses) and pushes past the right gutter. */}
      <ResponsivePageContainer>
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-8 xl:gap-x-10">
          {/* Photo + details panel */}
          <Enter3D from="left" className="min-w-0 lg:col-span-5">
            <Tilt3D max={6} className="h-full" innerClassName="flex h-full min-h-112 flex-col shadow-float sm:min-h-104">
              {/* Photo and overlay. Clipped, so it holds only flat art. */}
              <Tilt3DLayer depth={0} className="absolute inset-0 overflow-hidden bg-forest-deep">
                <div className="absolute inset-0 transition-[scale] duration-1600 ease-out-expo group-hover/tilt:scale-108">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {/* Even tint for legibility, then a deeper base under the details. */}
                <span aria-hidden="true" className="absolute inset-0 bg-ink/55" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-forest)_35%,transparent)_0%,transparent_35%,color-mix(in_oklab,var(--color-ink)_80%,transparent)_100%)]"
                />
                <Tilt3DGlare />
                <ImageNumber page="contact" n={2} className="left-3 top-3" />

              </Tilt3DLayer>

              {/* Floating gold frame */}
              <Tilt3DLayer
                depth={24}
                className="pointer-events-none absolute inset-3 border border-gold/45 transition-colors duration-700 group-hover/tilt:border-gold/80 sm:inset-4"
              />

              {/* Heading (top) and details (bottom), floating forward */}
              <Tilt3DLayer
                depth={48}
                className="relative flex min-w-0 flex-1 flex-col justify-between gap-10 px-6 py-9 text-ivory sm:px-10 sm:py-10"
              >
                <div>
                  <h2
                    id={headingId}
                    className="font-display text-[clamp(2.25rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.02em] text-snow [text-shadow:0_2px_24px_color-mix(in_oklab,var(--color-ink)_60%,transparent)]"
                  >
                    {before}
                    <span className="italic text-gold">{emphasis}</span>
                    {after}
                  </h2>
                  <span aria-hidden="true" className="gold-rule mt-4" />
                </div>

                <ul className="space-y-5">
                  {details.map((group) => (
                    <li key={group.label} className="group/item flex items-start gap-3 sm:gap-4">
                      <span
                        aria-hidden="true"
                        className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/30 bg-ink/25 text-gold backdrop-blur-sm transition-[background-color,border-color,color,scale] duration-500 group-hover/item:scale-110 group-hover/item:border-gold group-hover/item:bg-gold group-hover/item:text-ink [&_svg]:size-4.5"
                      >
                        <Icon name={group.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="eyebrow text-3xs text-gold">{group.label}</p>
                        <ul className="mt-1 space-y-0.5">
                          {group.items.map((item) => (
                            <li key={item.display} className="wrap-break-word text-[0.9375rem] leading-snug md:text-base">
                              {item.href ? (
                                <a href={item.href} className={`text-snow ${linkClass}`}>
                                  <BreakableEmail text={item.display} />
                                </a>
                              ) : (
                                <span className="text-ivory/90">{item.display}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ul>
              </Tilt3DLayer>
            </Tilt3D>
          </Enter3D>

          {/* Enquiry form */}
          <Enter3D from="right" delay={0.12} className="min-w-0 lg:col-span-7">
            <ContactForm content={form} className="h-full" />
          </Enter3D>
        </div>
      </ResponsivePageContainer>
    </section>
  );
}

/**
 * Lets an email address wrap only after the "@" ("sales@" / "upasanaretreat.com").
 * Without this, an address is one unbreakable word that sets the panel's minimum
 * width and overflows the narrowest phones (320px). Other text is returned as is.
 */
function BreakableEmail({ text }: { text: string }) {
  const at = text.indexOf("@");
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at + 1)}
      <wbr />
      {text.slice(at + 1)}
    </>
  );
}

/** Line icons (24px grid, 1.5 stroke), matching the site's other icons. */
function Icon({ name }: { name: ContactIcon }) {
  const paths: Record<ContactIcon, ReactNode> = {
    pin: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 1114 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
    phone: (
      <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="M3.5 6l8.5 7 8.5-7" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
