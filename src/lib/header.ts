/*
 * Header content: logo, navigation links and the call-to-action button.
 * Edit labels and links here; the Header component only handles layout and behaviour.
 *
 * Links are "#" placeholders until the real pages exist. When they do, use the
 * final paths (matching the existing site's URLs, for SEO), e.g. "/about-upasana".
 */

export type HeaderLink = {
  label: string;
  href: string;
};

export type HeaderContent = {
  logo: {
    src: string;
    alt: string;
    /** Intrinsic size of the image file, in pixels. */
    width: number;
    height: number;
  };
  /** Where the logo links to. */
  homeHref: string;
  navLinks: readonly HeaderLink[];
  cta: HeaderLink;
  /**
   * Pages that open with a full-screen hero image. On these the header floats
   * transparent over the hero and turns solid ivory once the page is scrolled.
   */
  overlayPaths: readonly string[];
};

export const headerContent: HeaderContent = {
  logo: {
    src: "/Upasana-logo.png",
    alt: "Upasana Retreat",
    width: 120,
    height: 120,
  },
  homeHref: "/",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Upasana", href: "/about-upasana" },
    { label: "Facilities", href: "/facilities" },
    { label: "Nature Trails", href: "/nature-trails" },
    { label: "Ayurvedic Spa", href: "/ayurvedic-spa" },
    { label: "Gallery", href: "#" },
  ],
  /** Contact lives here (the button) rather than in navLinks, so it isn't shown twice. */
  cta: { label: "Contact Us", href: "/contact" },
  overlayPaths: ["/", "/about-upasana", "/facilities", "/nature-trails", "/contact", "/ayurvedic-spa"],
  
};
