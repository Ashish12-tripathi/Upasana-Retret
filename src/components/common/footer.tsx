import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { footerContent, type FooterContent, type FooterSocialPlatform } from "@/lib/footer";

type FooterProps = {
  content?: FooterContent;
};

const headingClass = "eyebrow text-2xs text-gold";
const linkClass =
  "transition-colors duration-500 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

/** Site footer (server component, no client JavaScript). */
export function Footer({ content = footerContent }: FooterProps) {
  const { logo, homeHref, description, nav, contact, location, legalName, social } = content;

  return (
    <footer className="bg-forest text-ivory">
      <ResponsivePageContainer>
        <div className="grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-12">
          {/* Columns (of 12): lg = 3/2/4/3 so the email fits on one line; xl = 4/2/3/3. */}
          <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4 xl:pr-8">
            <Link href={homeHref} className={`inline-block ${linkClass}`}>
              {/* `unoptimized`: the logo's forest background must match the footer exactly;
                  re-encoding to lossy WebP could shift that colour and show a faint box. */}
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                unoptimized
                className="h-20 w-auto md:h-24"
              />
            </Link>
            <p className=" max-w-[18rem] text-sm leading-relaxed text-ivory/65 mt-1">{description}</p>
          </div>

          {/* Tablet: Explore fills the left column; Contact and Location stack on the right. */}
          <nav aria-labelledby="footer-nav-heading" className="sm:row-span-2 lg:col-span-2 lg:row-span-1">
            <h2 id="footer-nav-heading" className={headingClass}>
              {nav.heading}
            </h2>
            {/* Links carry their own vertical padding (instead of list gaps) so each is a
                32px tap target with the same visual rhythm. */}
            <ul className="mt-4.5 text-sm text-ivory/70">
              {nav.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={`inline-block py-1.5 ${linkClass}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4 xl:col-span-3">
            <h2 className={headingClass}>{contact.heading}</h2>
            <ul className="mt-4.5 text-sm">
              {contact.items.map((item) => (
                <li key={item.label} className="wrap-break-word">
                  <span className="text-ivory/60">{item.label}: </span>
                  <a href={item.href} className={`inline-block py-1.5 text-ivory ${linkClass}`}>
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={headingClass}>{location.heading}</h2>
            <address className="mt-6 text-sm leading-relaxed not-italic text-ivory/70">
              <span className="block text-ivory">{location.company}</span>
              {location.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            {/* Invisible ::after widens the tap area without moving the underline. */}
            <Button
              variant="link"
              href={location.cta.href}
              className="mt-8 after:absolute after:-inset-y-3 after:inset-x-0 after:content-['']"
            >
              {location.cta.label}
            </Button>
          </div>
        </div>
      </ResponsivePageContainer>

      <div aria-hidden="true" className="hairline opacity-40" />

      <ResponsivePageContainer>
        <div className="flex flex-col items-center gap-3 py-5 text-center text-xs text-ivory/60 md:flex-row md:justify-between md:text-left">
          <p>
            © <CopyrightYear /> {legalName}. All rights reserved.
          </p>
          {/* Icons are 44px touch targets on phones, portrait or landscape (36px from tablets up). On the narrowest
              phones the icon row wraps under its label instead of overflowing. */}
          <nav aria-label={social.heading} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <span className="eyebrow text-3xs text-ivory/50">{social.heading}</span>
            <span aria-hidden="true" className="h-px w-6 bg-gold/40 max-[389px]:hidden" />
            <ul className="flex items-center gap-2.5">
              {social.links.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                    className="group grid size-11 place-items-center md:size-9 phone-landscape:size-11 rounded-full border border-ivory/20 text-ivory/70 transition-all duration-500 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <SocialIcon platform={link.platform} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </ResponsivePageContainer>
    </footer>
  );
}

/** Brand marks (simplified single-colour paths, 24×24), drawn in currentColor. */
const socialIconPaths: Record<FooterSocialPlatform, string> = {
  facebook:
    "M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43H16.5V4.63A20.6 20.6 0 0 0 14.24 4.5c-2.24 0-3.77 1.37-3.77 3.88v2.18H7.95v2.94h2.52V21h3.03Z",
  twitter:
    "M17.75 3.5h2.9l-6.34 7.25L21.75 20.5h-5.84l-4.57-5.98-5.24 5.98H3.2l6.78-7.75L2.85 3.5h5.99l4.13 5.46L17.75 3.5Zm-1.02 15.28h1.6L7.97 5.13H6.25l10.48 13.65Z",
  instagram:
    "M12 3.6c2.74 0 3.06.01 4.14.06 1 .05 1.54.21 1.9.35.48.19.82.41 1.18.77.36.36.58.7.77 1.18.14.36.3.9.35 1.9.05 1.08.06 1.4.06 4.14s-.01 3.06-.06 4.14c-.05 1-.21 1.54-.35 1.9-.19.48-.41.82-.77 1.18-.36.36-.7.58-1.18.77-.36.14-.9.3-1.9.35-1.08.05-1.4.06-4.14.06s-3.06-.01-4.14-.06c-1-.05-1.54-.21-1.9-.35a3.17 3.17 0 0 1-1.18-.77 3.17 3.17 0 0 1-.77-1.18c-.14-.36-.3-.9-.35-1.9C3.61 15.06 3.6 14.74 3.6 12s.01-3.06.06-4.14c.05-1 .21-1.54.35-1.9.19-.48.41-.82.77-1.18.36-.36.7-.58 1.18-.77.36-.14.9-.3 1.9-.35C8.94 3.61 9.26 3.6 12 3.6ZM12 2c-2.72 0-3.06.01-4.12.06-1.07.05-1.8.22-2.43.46-.66.26-1.22.6-1.77 1.16-.56.55-.9 1.11-1.16 1.77-.24.64-.41 1.36-.46 2.43C2.01 8.94 2 9.28 2 12s.01 3.06.06 4.12c.05 1.07.22 1.8.46 2.43.26.66.6 1.22 1.16 1.77.55.56 1.11.9 1.77 1.16.64.24 1.36.41 2.43.46 1.06.05 1.4.06 4.12.06s3.06-.01 4.12-.06c1.07-.05 1.8-.22 2.43-.46.66-.26 1.22-.6 1.77-1.16.56-.55.9-1.11 1.16-1.77.24-.64.41-1.36.46-2.43.05-1.06.06-1.4.06-4.12s-.01-3.06-.06-4.12c-.05-1.07-.22-1.8-.46-2.43a4.9 4.9 0 0 0-1.16-1.77 4.9 4.9 0 0 0-1.77-1.16c-.64-.24-1.36-.41-2.43-.46C15.06 2.01 14.72 2 12 2Zm0 4.86a5.14 5.14 0 1 0 0 10.28 5.14 5.14 0 0 0 0-10.28Zm0 8.48a3.34 3.34 0 1 1 0-6.68 3.34 3.34 0 0 1 0 6.68Zm5.34-9.88a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z",
  youtube:
    "M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3-5.2 3Z",
};

function SocialIcon({ platform }: { platform: FooterSocialPlatform }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-5 transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
    >
      <path d={socialIconPaths[platform]} />
    </svg>
  );
}

/**
 * Current year, captured in the static page and refreshed daily.
 * With Cache Components enabled, `new Date()` must run inside "use cache" (or at request time).
 */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
