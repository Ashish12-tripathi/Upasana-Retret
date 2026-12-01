/*
 * Business contact details — the single source of truth for every place that
 * shows them (footer, call-to-action buttons, future contact page). Change a
 * number or address here and it updates everywhere.
 */

export type ContactPoint = {
  /** Text shown to visitors, formatted as on the existing website. */
  display: string;
  /** tel:, mailto: or https: link. */
  href: string;
};

export const contact = {
  phone: { display: "+91 948 2749 288", href: "tel:+919482749288" },
  mobile: { display: "+91 988 6574 141", href: "tel:+919886574141" },
  email: { display: "info@upasanaretreat.com", href: "mailto:info@upasanaretreat.com" },
  web: { display: "www.upasanaresort.com", href: "https://www.upasanaresort.com" },
} as const satisfies Record<string, ContactPoint>;
