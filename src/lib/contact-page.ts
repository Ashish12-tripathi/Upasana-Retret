/*
 * "Contact" page content, one object per section. Components in
 * components/contact/ only handle layout and behaviour; edit text here.
 *
 * The route and copy follow the existing page at https://www.upasanaresort.com/contact/
 * so its indexed URL carries over. The main email and web address come from
 * lib/contact.ts (shared with the footer); the rest is listed as on the existing page.
 */
import { contact, type ContactPoint } from "./contact";
import type { ImageAsset } from "./home";

/** Route of this page. Matches the existing site's URL (without trailing slash). */
export const CONTACT_PATH = "/contact";

/* ---------------------------------------------------------------- SEO */

export const contactSeo = {
  title: "Contact Upasana Retreat | Resort in Samse, Kalasa near Kudremukh",
  description:
    "Contact Upasana Retreat in Samse, Kalasa, near Kudremukh National Park, Chikmagalur. Call +91 988 657 4141 or email info@upasanaretreat.com, or send an enquiry for your stay.",
  keywords: [
    "contact Upasana Retreat",
    "Upasana Retreat phone number",
    "Upasana Retreat booking enquiry",
    "Samse resort contact",
    "Kalasa resort",
    "resort near Kudremukh",
    "Chikmagalur resort contact",
  ],
} as const;

/* ---------------------------------------------------------------- Hero */

export const contactHeroContent = {
  /** The one line of text on the hero; also the page's <h1>. */
  title: "Contact Us",
  image: {
    src: "/images/contact/upasana-lawn-valley-view.png",
    alt: "Brick path through the flower-lined lawns of Upasana Retreat to a garden terrace, with the green hills of the Western Ghats under a blue sky",
    width: 1000,
    height: 667,
  },
} satisfies { title: string; image: ImageAsset & { width: number; height: number } };

/* ---------------------------------------------------------------- Details + form */

export type ContactIcon = "pin" | "phone" | "mail";

export type ContactDetailGroup = {
  icon: ContactIcon;
  /** Short label shown before the first line, e.g. "Resort". */
  label: string;
  /** Lines of the group; entries with an href are links. */
  items: readonly (ContactPoint | { display: string; href?: undefined })[];
};

export type EnquiryField = "name" | "email" | "subject" | "message";

export type EnquiryError = "name-required" | "email-required" | "email-invalid";

export type ContactSectionContent = {
  id: string;
  /** Panel heading; `emphasis` is set in italic gold. */
  title: string;
  emphasis: string;
  /** Photo behind the panel (shown under a dark overlay). */
  image: ImageAsset;
  details: readonly ContactDetailGroup[];
  form: {
    title: string;
    lead: string;
    /** Enquiries are emailed to this address. */
    recipient: string;
    /** Placeholders, as on the existing site; also the fields' (visually hidden) labels. */
    placeholders: Record<EnquiryField, string>;
    submit: string;
    errors: Record<EnquiryError, string>;
    success: string;
  };
};

export const contactSectionContent: ContactSectionContent = {
  id: "get-in-touch",
  title: "Get in Touch",
  emphasis: "Touch",
  image: {
    src: "/images/home/about-pool-reflection.jpg",
    alt: "The red-roofed main house of Upasana Retreat reflected in the still water of the pool",
  },
  details: [
    {
      icon: "pin",
      label: "Resort",
      items: [{ display: "Samse, Kalasa, Near Kudremukha National Park, Karnataka - 577 124, India." }],
    },
    {
      icon: "phone",
      label: "Mob",
      items: [
        { display: "+91 988 657 4141", href: "tel:+919886574141" },
        { display: "+91 734 946 5550", href: "tel:+917349465550" },
      ],
    },
    {
      icon: "mail",
      label: "Email",
      items: [contact.email, { display: "sales@upasanaretreat.com", href: "mailto:sales@upasanaretreat.com" }],
    },
  ],
  form: {
    title: "Please fill the form",
    lead: "Really curious about Upasana Retreat? Great, fill out below enquiry form and we will get back to you as soon as possible.",
    recipient: contact.email.display,
    placeholders: {
      message: "Message",
      name: "Name (required)",
      email: "Email (required)",
      subject: "Subject",
    },
    submit: "Send Enquiry",
    errors: {
      "name-required": "Please enter your name.",
      "email-required": "Please enter your email address.",
      "email-invalid": "Please enter a valid email address.",
    },
    success: "Your email app should now open with the enquiry filled in. If it doesn't, write to us at",
  },
};

/** The enquiry form on this page. Booking calls to action across the site link here. */
export const CONTACT_ENQUIRY_HREF = `${CONTACT_PATH}#${contactSectionContent.id}`;

/* ---------------------------------------------------------------- Map */

/** Google Maps place of the resort (same pin as the existing site). */
const MAP = {
  lat: 13.1799916,
  lng: 75.3351886,
  placeUrl:
    "https://www.google.com/maps/place/Upasana+Retreat/@13.1799916,75.3351886,15z/data=!4m5!3m4!1s0x0:0xec1ab8fd719bf9b3!8m2!3d13.1799916!4d75.3351886",
} as const;

export const contactMapContent = {
  id: "location",
  heading: "Find Us Here",
  /** Place name in the bar under the map. */
  title: "Upasana Retreat",
  address: "Samse, Kalasa, Near Kudremukha National Park, Karnataka - 577 124, India.",
  directions: { label: "Get Directions", href: MAP.placeUrl },
  /** Accessible name of the embedded map. */
  frameTitle: "Google Map showing Upasana Retreat in Samse, Kalasa, near Kudremukha National Park",
  /** Google Maps "Share → Embed a map" URL for the Upasana Retreat place. */
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15538.883464334021!2d75.3351886!3d13.1799916!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbb4a73fed5f4d7%3A0xec1ab8fd719bf9b3!2sUpasana%20Retreat!5e0!3m2!1sen!2sin!4v1795585405049!5m2!1sen!2sin",
  coordinates: MAP,
} as const;

/* ---------------------------------------------------------------- Enquiry rules */

export type Enquiry = Record<EnquiryField, string>;

export type EnquiryErrors = Partial<Record<EnquiryField, EnquiryError>>;

/** Upper bound for the message: mailto: links get unreliable past ~2,000 characters. */
export const MESSAGE_MAX_LENGTH = 1200;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Name and email are required (as on the existing form); message and subject are optional. */
export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const email = enquiry.email.trim();

  if (!enquiry.name.trim()) errors.name = "name-required";
  if (!email) errors.email = "email-required";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "email-invalid";

  return errors;
}

/** Builds the mailto: link that carries the enquiry to the resort's inbox. */
export function enquiryMailto(recipient: string, enquiry: Enquiry): string {
  const name = enquiry.name.trim();
  const subject = enquiry.subject.trim();
  const message = enquiry.message.trim();
  const lines = [...(message ? [message, "", "—"] : []), `Name: ${name}`, `Email: ${enquiry.email.trim()}`];

  const params = new URLSearchParams({
    subject: subject ? `${subject} — enquiry from ${name}` : `Enquiry from ${name}`,
    body: lines.join("\n"),
  });
  // URLSearchParams encodes spaces as "+", which mail apps show literally.
  return `mailto:${recipient}?${params.toString().replace(/\+/g, "%20")}`;
}
