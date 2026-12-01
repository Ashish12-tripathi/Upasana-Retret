/*
 * Homepage content, one object per section. Components in components/home/
 * only handle layout and behaviour; edit text, links and options here.
 *
 * "#" links are placeholders until the real pages and booking engine are wired up.
 */
import type { StayValidationError } from "./booking";
import { contact } from "./contact";
import { CONTACT_ENQUIRY_HREF } from "./contact-page";
import {
  FACILITIES_PATH,
  accommodationContent,
  corporateContent,
  diningContent,
  poolContent,
} from "./facilities";

export type Link = { label: string; href: string };

/** Id of the homepage About section (the hero's scroll cue points to it). */
const ABOUT_SECTION_ID = "about";
export type ImageAsset = {
  /** Path under /public, e.g. "/images/home/hero.jpg". */
  src: string;
  alt: string;
};

/* ---------------------------------------------------------------- Loader */

export type LoaderContent = {
  /** Logo artwork on the forest background (matches the curtain colour). */
  logo: ImageAsset & { width: number; height: number };
  tagline: string;
};

export const loaderContent: LoaderContent = {
  logo: { src: "/Upasana-logo-footers.png", alt: "", width: 120, height: 120 },
  tagline: "Kudremukh · Western Ghats",
};

/* ---------------------------------------------------------------- Hero */

export type HeroContent = {
  /** Section id, used for in-page anchors. */
  id: string;
  /** Small label above the headline. */
  eyebrow: string;
  /** Headline, split into words so they can reveal one by one. */
  headline: readonly string[];
  /** Words in the headline set in italic sage for emphasis. */
  emphasis: readonly string[];
  description: string;
  primaryCta: Link;
  secondaryCta: Link;
  scrollCue: Link;
  /**
   * Full-bleed background photo. Optional: without it the hero uses the deep
   * forest gradient, mist and particles only. Add e.g. public/images/home/hero.jpg
   * (landscape, at least 2400px wide) and set { src: "/images/home/hero.jpg", alt: "..." }.
   */
  image?: ImageAsset;
  /**
   * Full-bleed background video (takes priority over `image`). Optional.
   * Use a short, silent, looping clip: e.g. public/videos/home/hero.mp4
   * (H.264, 1920x1080, ~10-20s, under ~5 MB) plus a poster still frame.
   *   video: { src: "/videos/home/hero.mp4", poster: "/images/home/hero-poster.jpg" }
   * Visitors with reduced motion see the poster instead.
   */
  video?: {
    src: string;
    /** MIME type. Defaults to "video/mp4". */
    type?: string;
    /** Still frame shown while loading and for reduced motion. */
    poster?: string;
  };
};

export const heroContent: HeroContent = {
  id: "home",
  // Non-breaking space keeps "960 m" together when the line wraps on phones.
  eyebrow: "Samse · Kudremukh · 960 m above sea level",
  headline: ["Where", "Nature", "Becomes", "Your", "Home."],
  emphasis: ["Becomes"],
  description:
    "A retreat among the rain-washed mountains of the Western Ghats, bordering Kudremukh National Park — the lap of nature, with modern-day comforts.",
  primaryCta: { label: "Explore Your Stay", href: `${FACILITIES_PATH}#${accommodationContent.id}` },
  secondaryCta: { label: "Book Your Experience", href: CONTACT_ENQUIRY_HREF },
  scrollCue: { label: "Discover", href: `#${ABOUT_SECTION_ID}` },
};

/* ---------------------------------------------------------------- Booking */

export type BookingContent = {
  /** Accessible name of the form. */
  title: string;
  labels: { checkIn: string; checkOut: string; guests: string; rooms: string };
  /** Singular/plural option labels, e.g. "1 Guest" / "2 Guests". */
  units: {
    guest: [singular: string, plural: string];
    room: [singular: string, plural: string];
  };
  maxGuests: number;
  maxRooms: number;
  defaultGuests: number;
  defaultRooms: number;
  submit: {
    label: string;
    /** Button label while the enquiry is being sent. */
    pendingLabel: string;
  };
  errors: Record<StayValidationError | "send-failed", string>;
  /** Confirmation shown after the enquiry is sent; hides after `successDurationMs`. */
  success: string;
  successDurationMs: number;
};

export const bookingContent: BookingContent = {
  title: "Enquire now",
  labels: { checkIn: "Check-in", checkOut: "Check-out", guests: "Guests", rooms: "Rooms" },
  units: { guest: ["Guest", "Guests"], room: ["Room", "Rooms"] },
  maxGuests: 10,
  maxRooms: 8,
  defaultGuests: 2,
  defaultRooms: 1,
  submit: { label: "Enquire Now", pendingLabel: "Sending…" },
  errors: {
    "missing-dates": "Please choose your arrival and departure dates.",
    "too-short": "Check-out must be at least one night after check-in.",
    "too-many-rooms": "Each room needs at least one guest.",
    "send-failed": "We couldn't send your enquiry. Please try again.",
  },
  success: "Enquiry sent successfully. We'll be in touch soon.",
  successDurationMs: 4000,
};

/* ---------------------------------------------------------------- About */

/** Image whose file may not be supplied yet; without `src` a styled panel shows. */
export type OptionalImage = {
  src?: string;
  alt: string;
  /** CSS object-position: which part of the photo stays in frame when cropped. */
  position?: string;
};

export type AboutContent = {
  id: string;
  label: string;
  /** Heading in two parts; `emphasis` is set in italic emerald. */
  heading: { before: string; emphasis: string };
  /** Introduction under the heading's gold rule. */
  intro: string;
  /** Welcome note from the management, set as a quotation with its attribution. */
  welcome: { text: string; attribution: string };
  /** Link to the full About page, shown under the welcome note. */
  cta: Link;
  /** Large photo, cropped to portrait (4:5). */
  mainImage: OptionalImage;
  /** Small photo overlapping the bottom-left corner, cropped square. */
  insetImage: OptionalImage;
  /** Landscape photo (3:2) in the floating gold frame, overhanging the top-right corner. */
  accentImage: OptionalImage;
  quote: { text: string; caption: string };
};

export const aboutContent: AboutContent = {
  id: ABOUT_SECTION_ID,
  label: "Welcome to Upasana",
  heading: {
    before: "Upasana Retreat – A resort that will surely tug at the ",
    emphasis: "strings of your heart",
  },
  intro:
    "Nestled among the rain-washed mountains of the Western Ghats, bordering the Kudremukh National Park. Upasana Retreat – a resort that brings you back to the lap of nature, but with modern-day comforts and amenities.",
  welcome: {
    text: "Welcome to Upasana Retreat, a resort that is just different and unique. We would like to provide you with an opportunity to escape from the hustle and bustle and distractions of modern life, experience nature and connect and bond with each other – We look forward to welcoming you to our home in nature …",
    attribution: "Upasana Management",
  },
  cta: { label: "Discover Our Story", href: "/about-upasana" },
  mainImage: {
    src: "/images/home/about-pool-reflection.jpg",
    alt: "Upasana Retreat's terracotta-roofed house mirrored in the swimming pool under a blue sky",
    position: "50% 50%",
  },
  insetImage: {
    src: "/images/home/about-house-flowers.jpg",
    alt: "Begonias in bloom beneath a tree in front of the retreat house",
    position: "60% 50%",
  },
  accentImage: {
    src: "/images/home/about-house-lawn.jpg",
    alt: "A family of guests on the lawn in front of the retreat house",
    position: "50% 60%",
  },
  quote: {
    text: "“Breathe in the fresh air, bask in the sunshine, romance the rain.”",
    caption: "Coming home to one’s roots",
  },
};

/* ---------------------------------------------------------------- Facilities preview */

/*
 * Teaser for the Facilities page. Photos, titles and section ids come from
 * lib/facilities.ts, so each card stays in step with (and links to) its section there.
 */

/**
 * Card shape in the bento grid:
 *   feature — large photo card (two rows tall on laptops)
 *   wide    — landscape photo card
 *   compact — small photo card
 *   panel   — text-only card on deep forest (for a facility without a photo yet)
 */
export type FacilityCardSize = "feature" | "wide" | "compact" | "panel";

export type FacilityCard = {
  size: FacilityCardSize;
  /** Short label on the card, e.g. "Stay". */
  kicker: string;
  title: string;
  text: string;
  href: string;
  /** Required for photo cards; `panel` cards have none. */
  image?: OptionalImage;
  /** Small highlights listed on `panel` cards. */
  highlights?: readonly string[];
};

export type FacilitiesPreviewContent = {
  id: string;
  label: string;
  /** Heading in two parts; `emphasis` is set in italic emerald. */
  heading: { before: string; emphasis: string };
  description: string;
  cta: Link;
  /** Hint shown above the swipeable card row on phones. */
  swipeHint: string;
  cards: readonly FacilityCard[];
};

const facilityLink = (sectionId: string) => `${FACILITIES_PATH}#${sectionId}`;

export const facilitiesPreviewContent: FacilitiesPreviewContent = {
  id: "facilities",
  label: "Facilities",
  heading: { before: "Modern comforts, ", emphasis: "rooted in nature." },
  description:
    "Valley-view rooms, a home-style kitchen, a multi-purpose hall, a recreation room and a spring-fed swimming pool.",
  cta: { label: "Explore All Facilities", href: FACILITIES_PATH },
  swipeHint: "Swipe to explore",
  cards: [
    {
      size: "feature",
      kicker: "Stay",
      title: accommodationContent.title,
      text: "Comfortable rooms for couples, families and groups of up to 80–100 guests, each with an attached bathroom and hot water.",
      href: facilityLink(accommodationContent.id),
      image: accommodationContent.roomTypes[0].image,
    },
    {
      size: "wide",
      kicker: "Swim",
      title: poolContent.title,
      text: "Mountain spring water and a filtration system — a hygienic swim for all ages.",
      href: facilityLink(poolContent.id),
      image: { ...poolContent.image, position: "50% 60%" },
    },
    {
      size: "compact",
      kicker: "Gather",
      title: corporateContent.title,
      text: "1,400 sq ft for meetings, events and groups.",
      href: facilityLink(corporateContent.id),
      image: { ...corporateContent.image, position: "50% 50%" },
    },
    {
      size: "compact",
      kicker: "Dine",
      title: "Home-Cooked Food",
      text: "Three fresh vegetarian buffets a day from our traditional South Indian kitchen.",
      href: facilityLink(diningContent.id),
      image: {
        src: "/images/facilities/dining-south-indian-breakfast.jpg",
        alt: "South Indian breakfast on a banana leaf: dosa, idli and medu vada with coconut chutney, green chutney and sambar",
        position: "50% 45%",
      },
      highlights: diningContent.facts.slice(0, 3).map((fact) => fact.title),
    },
  ],
};

/* ---------------------------------------------------------------- Final call to action */

export type FinalCtaContent = {
  id: string;
  eyebrow: string;
  /** Heading in two parts; `emphasis` is set in italic gold. */
  heading: { before: string; emphasis: string };
  /** Supporting line under the heading: a short italic `lead`, then the `body` sentence. */
  tagline: { lead: string; body: string };
  primaryCta: Link;
  secondaryCta: Link;
  /** Full-bleed background photo (landscape). */
  image: ImageAsset;
};

export const finalCtaContent: FinalCtaContent = {
  id: "plan-your-stay",
  eyebrow: "Back to nature",
  heading: { before: "Your Escape Into ", emphasis: "Nature Awaits." },
  tagline: {
    lead: "Say Yes to Peace of Mind!",
    body: "Having pleasure through a cozy nights in Upasana will be a memorable experience in your life",
  },
  primaryCta: { label: "Plan Your Stay", href: CONTACT_ENQUIRY_HREF },
  secondaryCta: { label: `Call ${contact.mobile.display}`, href: contact.mobile.href },
  image: {
    src: "/images/home/cta-western-ghats.png",
    alt: "Rolling green shola grasslands and forested valleys of the Western Ghats under a cloudy sky",
  },
};
