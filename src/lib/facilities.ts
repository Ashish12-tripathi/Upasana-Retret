import type { AboutHeroContent } from "@/lib/about";

/*
 * Content for the Facilities page (/facilities). Sections are added one at a time.
 */

export const FACILITIES_PATH = "/facilities";

/* ---------------------------------------------------------------- SEO */

export const facilitiesSeo = {
  title: "Facilities | Upasana Retreat, Resort near Kudremukh, Chikmagalur",
  description:
    "Explore the facilities at Upasana Retreat in Samse, Kalasa — valley-view verandas, landscaped lawns and gardens, a swimming pool, Ayurvedic spa and nature trails on the edge of Kudremukh National Park.",
  keywords: [
    "Upasana Retreat facilities",
    "resort facilities Kudremukh",
    "Chikmagalur resort amenities",
    "Kalasa resort",
    "Samse stay",
    "Western Ghats nature resort",
  ],
} as const;

/* ---------------------------------------------------------------- Hero */

// Same shape as the About hero content; the page passes it to the shared CommonHero banner.
export const facilitiesHeroContent: AboutHeroContent = {
  title: "Facilities",
  image: {
    // Upscaled to 2000px and gently sharpened from the original 1000px photo.
    src: "/images/facilities/facilities-house-exterior.jpg",
    alt: "Upasana Retreat's red-tiled house with white columns and balconies beside a brick courtyard, lawns and the hills of Kudremukh under a blue sky",
    width: 2000,
    height: 1334,
  },
};

/* ---------------------------------------------------------------- Shared */

export type FacilityImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for the crop. */
  position?: string;
};

export type FacilityIconName =
  | "twin"
  | "duplex"
  | "group"
  | "check"
  | "sunrise"
  | "juice"
  | "lunch"
  | "tea"
  | "dinner"
  | "chef"
  | "leaf"
  | "water";

/* ---------------------------------------------------------------- Accommodation */

// Facts are from the existing Facilities page (capacity, bathrooms, linen, toiletries).
export const accommodationContent = {
  id: "accommodation",
  eyebrow: "Services & Facilities",
  title: "Twin, Duplex & Dormitory",
  // Word joiners (⁠) keep "80–100" from breaking across lines.
  subtitle: "Comfortable stays for couples, families and groups of up to 80⁠–⁠100 guests.",
  // TODO: swap in real photos of each room type when available.
  roomTypes: [
    {
      name: "Twin Rooms",
      text: "Two beds, for couples and friends travelling together.",
      image: {
        src: "/images/facilities/facilities-veranda-view.jpg",
        alt: "Veranda at Upasana Retreat looking out over lawns and flower beds to the hills",
        position: "50% 55%",
      },
    },
    {
      name: "Duplex Rooms",
      text: "Two levels joined by a wooden staircase, for families and small groups.",
      image: {
        src: "/images/facilities/accommodation-duplex-staircase.jpg",
        alt: "Polished wooden staircase and gallery railing inside a duplex at Upasana Retreat",
        position: "50% 30%",
      },
    },
    {
      name: "Dormitory",
      text: "Shared stays for groups, schools and retreats.",
      image: {
        src: "/images/home/about-house-lawn.jpg",
        alt: "Guests on the lawn in front of the red-roofed buildings of Upasana Retreat",
        position: "50% 50%",
      },
    },
  ],
  includesTitle: "In every room",
  includes: ["Attached bathroom", "Western-style toilet", "Hot water", "Bedding & towels", "Toiletries"],
  // Booking widget: a plain GET form, so it works without JavaScript. The values arrive
  // on the contact page as ?checkIn=…&checkOut=…&adults=…&children=…&room=…
  booking: {
    action: "/contact",
    title: "Plan your stay",
    checkIn: "Check in",
    checkOut: "Check out",
    guests: { label: "Guests", unit: ["Guest", "Guests"], max: 100, initial: 2 },
    rooms: { label: "Rooms", unit: ["Room", "Rooms"], max: 20, initial: 1 },
    submit: "Enquire Now",
  },
} as const;

/* ---------------------------------------------------------------- Dining */

// From the existing page's "The Kitchen & The Home Cooked Food" section.
export const diningContent = {
  id: "dining",
  eyebrow: "Upasana Retreat Dining",
  // Non-breaking hyphen keeps "Home-Cooked" on one line.
  title: "The Kitchen & Home‑Cooked Food",
  paragraph:
    "Our traditional South Indian kitchen prepares wholesome vegetarian dishes from all around India. Every meal is cooked fresh, and three generous buffets are served each day.",
  facts: [
    { title: "Three buffets", text: "Freshly prepared, every day" },
    { title: "Vegetarian", text: "Wholesome dishes from across India" },
    { title: "Purified water", text: "Safe drinking water at the retreat" },
    { title: "Special diets", text: "Catered for with prior notice" },
  ],
  sealLetter: "U",
  dayNote: "Served fresh, every day",
  quote: {
    text: "It's all about the local dish here. We bring our own take on traditions to the table, and sign off with signature dishes that keep you coming back for more.",
    author: "Upasana Retreat",
  },
  dayTitle: "A Day at Our Table",
  // Order of the day only; the existing page gives no serving times.
  meals: [
    { icon: "sunrise", time: "Morning", name: "Breakfast", text: "A fresh, wholesome spread to start the day." },
    { icon: "juice", time: "Mid-morning", name: "Fresh Fruit Juice", text: "Served fresh between activities." },
    { icon: "lunch", time: "Midday", name: "Lunch Buffet", text: "Local favourites and dishes from across India." },
    { icon: "tea", time: "Afternoon", name: "Tea & Snacks", text: "A warm cup after a walk or a trail." },
    { icon: "dinner", time: "Evening", name: "Dinner Buffet", text: "Home-style cooking to end the day together." },
  ],
  chefNote: {
    title: "Cook with our chefs",
    text: "Step into the kitchen and learn recipes cooked for generations.",
  },
} as const satisfies {
  facts: readonly { title: string; text: string }[];
  meals: readonly { icon: FacilityIconName; time: string; name: string; text: string }[];
  [key: string]: unknown;
};


/* ---------------------------------------------------------------- Corporate facilities */

export type FeatureImage = { src: string; alt: string; position?: string };

// Text kept from the existing page's "Corporate Facilities" section (for search).
export const corporateContent = {
  id: "multipurpose-hall",
  eyebrow: "Corporate Facilities",
  title: "Multi-Purpose Hall",
  /** Quiet detail line under the heading. */
  meta: ["1,400 sq ft", "Meetings, events & groups"],
  paragraph:
    "The Upasana Retreat has a 1400 sq feet multi-purpose hall with facilities like a large-screen projector with audio system, table tennis, board games, dart boards, yoga mats and, for the crooners, a karaoke system to sing along in various languages. Available also is a guitar and an electronic keyboard for the musically minded.",
  listTitle: "In the hall",
  list: [
    "Large-screen projector & audio",
    "Table tennis",
    "Board games & dart boards",
    "Yoga mats",
    "Karaoke in many languages",
    "Guitar & electronic keyboard",
  ],
  cta: { label: "Enquire for events", href: "/contact" },
  image: {
    // Enlarged 2x and gently sharpened from the 552px original.
    src: "/images/facilities/multipurpose-hall.jpg",
    alt: "The multi-purpose hall at Upasana Retreat, set with cane chairs and tables under white walls and windows",
  },
} as const satisfies { image: FeatureImage; [key: string]: unknown };

/* ---------------------------------------------------------------- Other facilities */

// Text kept from the existing page's "Other Facilities" section (for search).
export const recreationContent = {
  id: "recreation-room",
  eyebrow: "Other Facilities",
  title: "Recreation Room",
  meta: ["Indoor games", "Music & karaoke"],
  paragraph:
    "We have a recreation room, which allows guests to enjoy table tennis, carom, chess, cards and Scrabble. Music lovers can play the piano and enjoy our Mediacom karaoke system to try out their singing talent with a wide list of the most popular English, Hindi and Indian regional-language songs.",
  listTitle: "Games & music",
  list: ["Table tennis", "Carom", "Chess", "Cards & Scrabble", "Piano", "Mediacom karaoke"],
  image: {
    // Enlarged 2x and gently sharpened from the 400px original.
    src: "/images/facilities/recreation-room.jpg",
    alt: "Guests smiling over a game of carom in the recreation room at Upasana Retreat",
    position: "22% 45%",
  },
} as const satisfies { image: FeatureImage; [key: string]: unknown };

export const poolContent = {
  id: "swimming-pool",
  eyebrow: "Other Facilities",
  title: "Swimming Pool",
  paragraph:
    "The Upasana Retreat has a modern, well-maintained swimming pool with mountain spring water and a filtration system, providing a hygienic swim for all ages.",
  highlights: ["Mountain spring water", "Filtration system", "For all ages"],
  image: {
    // Upscaled to 2000px and gently sharpened (full-width background).
    src: "/images/facilities/swimming-pool.jpg",
    alt: "The swimming pool at Upasana Retreat reflecting the red-roofed buildings, lawns and blue sky",
  },
} as const satisfies { image: FeatureImage; [key: string]: unknown };
