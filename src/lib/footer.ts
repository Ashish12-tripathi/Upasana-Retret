/*
 * Footer content: brand, navigation, contact details and address.
 * Edit text and links here; the Footer component only handles layout.
 *
 * Navigation links are shared with the header (lib/header.ts) so both always stay
 * in sync. "#" links are placeholders until the real pages exist.
 */
import { contact } from "./contact";
import { CONTACT_ENQUIRY_HREF } from "./contact-page";
import { headerContent, type HeaderContent, type HeaderLink } from "./header";

export type FooterContact = {
  /** Label shown before the value, e.g. "Phone". */
  label: string;
  /** Text shown to visitors, formatted as on the existing website. */
  value: string;
  /** tel:, mailto: or https: link. */
  href: string;
};

export type FooterContent = {
  /** Footer logo (artwork with the forest background baked in, so it needs no plate). */
  logo: HeaderContent["logo"];
  homeHref: string;
  /** Short brand description shown under the logo. */
  description: string;
  nav: { heading: string; links: readonly HeaderLink[] };
  contact: { heading: string; items: readonly FooterContact[] };
  location: {
    heading: string;
    company: string;
    /** Address, one entry per line. */
    addressLines: readonly string[];
    cta: HeaderLink;
  };
  /** Legal entity name used in the copyright line. */
  legalName: string;
  /** Social profiles shown on the right of the bottom bar. */
  social: { heading: string; links: readonly FooterSocialLink[] };
};

export type FooterSocialPlatform = "facebook" | "twitter" | "instagram" | "youtube";

export type FooterSocialLink = {
  platform: FooterSocialPlatform;
  /** Accessible name, e.g. "Upasana Retreat on Facebook". */
  label: string;
  href: string;
};

export const footerContent: FooterContent = {
  logo: {
    src: "/Upasana-logo-footers.png",
    alt: "Upasana Retreat",
    width: 120,
    height: 120,
  },
  homeHref: headerContent.homeHref,
  description:
    "A resort that brings you back to the lap of nature, with modern-day comforts — in the Western Ghats, bordering Kudremukh National Park.",
  nav: {
    heading: "Explore",
    // The header shows Contact as its button, not a nav link; the footer list still needs it.
    links: [...headerContent.navLinks, headerContent.cta],
  },
  contact: {
    heading: "Contact",
    items: [
      { label: "Phone", value: contact.phone.display, href: contact.phone.href },
      { label: "Mobile", value: contact.mobile.display, href: contact.mobile.href },
      { label: "Email", value: contact.email.display, href: contact.email.href },
      { label: "Web", value: contact.web.display, href: contact.web.href },
    ],
  },
  location: {
    heading: "Location",
    company: "Upasana Retreat Pvt Ltd",
    addressLines: ["Samse, Kalasa,", "Near Kudremukha National Park,", "Chikamagalur"],
    cta: { label: "Book Your Stay", href: CONTACT_ENQUIRY_HREF },
  },
  legalName: "Upasana Retreat Pvt Ltd",
  social: {
    heading: "Follow us",
    links: [
      { platform: "facebook", label: "Upasana Retreat on Facebook", href: "https://www.facebook.com/upasanaretreats/" },
      { platform: "twitter", label: "Upasana Retreat on X (Twitter)", href: "https://twitter.com/upasanaretreat" },
      { platform: "instagram", label: "Upasana Retreat on Instagram", href: "https://www.instagram.com/upasanaretreat" },
      { platform: "youtube", label: "Upasana Retreat on YouTube", href: "https://www.youtube.com/upasanaretreat" },
    ],
  },
};
