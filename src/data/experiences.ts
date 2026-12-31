import { Experience } from "@/types";

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-boating",
    slug: "backwater-boating",
    title: "Backwater Boating",
    subtitle: "₹500 + GST Minimum · +₹100 + GST Extra Person",
    category: "On the Water",
    duration: "Guided Backwater Ride",
    bestTime: "Morning or Late Afternoon",
    shortDescription:
      "Enjoy calm backwater boating right from Cascade Island. Minimum charge is ₹500 + GST, with ₹100 + GST per additional person.",
    fullDescription: [
      "Experience the serene backwaters around Cat's Claw Home Stay with a gentle boat ride through quiet, palm-lined waterways.",
      "Pricing is straightforward and transparent: ₹500 + GST minimum charge, and ₹100 + GST for each extra person joining the ride.",
      "You can request boating directly during your room booking or arrange it with our desk upon arrival.",
    ],
    heroImage: "/images/property/fishing-net-dusk.jpg",
    gallery: [
      { src: "/images/property/fishing-net-dusk.jpg", alt: "Traditional Chinese fishing net over tranquil reflective backwaters at Cascade Island" },
      { src: "/images/property/jetty-sunset.jpg", alt: "Sunlit backwater channel and floating boat jetty at Cascade Island" },
    ],
    highlights: [
      "Minimum boating charge: ₹500 + GST",
      "Extra person charge: ₹100 + GST per person",
      "Ideal for couples, families, and small groups",
    ],
    inclusions: [
      "Guided backwater boat ride",
      "Life safety jackets",
      "Easy boarding near Cat's Claw Home Stay",
    ],
    samplePriceInr: 500,
    priceUnit: "+ GST minimum (+₹100 + GST extra person)",
    isSampleData: true,
  },
  {
    id: "exp-kayaking",
    slug: "backwater-kayaking",
    title: "Kayaking",
    subtitle: "₹200 per person",
    category: "Water Activity",
    duration: "Self-Paced Paddle",
    bestTime: "Early Morning or Sunset",
    shortDescription:
      "Paddle quietly through narrow, shaded backwater channels lined by coconut palms at ₹200 per person.",
    fullDescription: [
      "For guests who love quiet exploration close to the water, kayaking offers the simplest way to experience Kerala's calm inner canals.",
      "Rates are fixed clearly at ₹200 per person. Add kayaking when booking your room or request a session during your stay.",
    ],
    heroImage: "/images/property/kayaks-shore.jpg",
    gallery: [
      { src: "/images/property/kayaks-shore.jpg", alt: "Two kayaks resting beside mangroves at the edge of Cascade Island backwaters" },
      { src: "/images/property/lagoon-aerial.jpg", alt: "Calm emerald backwaters framed by mangroves" },
    ],
    highlights: [
      "Simple flat rate: ₹200 per person",
      "Calm waters suitable for beginners",
      "Close-up views of coconut groves and birdlife",
    ],
    inclusions: [
      "Kayak & paddle",
      "Life jacket",
      "Brief safety orientation before launch",
    ],
    samplePriceInr: 200,
    priceUnit: "per person",
    isSampleData: true,
  },
  {
    id: "exp-dining",
    slug: "on-site-restaurant",
    title: "On-Site Restaurant Dining",
    subtitle: "Fresh Kerala Meals",
    category: "Dining",
    duration: "Breakfast, Lunch & Dinner",
    bestTime: "All Day",
    shortDescription:
      "Relaxed waterfront meals served at our on-site restaurant. Please note outside food and alcohol are not permitted.",
    fullDescription: [
      "Our on-site restaurant takes care of dining throughout your stay with fresh Kerala-inspired dishes and comforting everyday meals.",
      "To maintain cleanliness, hygiene, and a peaceful home stay environment, outside food and outside alcohol are not allowed on the property.",
    ],
    heroImage: "/images/property/dining-hall.jpg",
    gallery: [
      { src: "/images/property/dining-hall.jpg", alt: "Panoramic on-site restaurant hall overlooking the backwaters at Cascade Island" },
      { src: "/images/property/courtyard-huts.jpg", alt: "Tiled-roof courtyard dining huts surrounded by palms" },
    ],
    highlights: [
      "Convenient on-site dining for all guests",
      "Fresh regional Kerala dishes",
      "No outside food or alcohol policy",
    ],
    inclusions: [
      "Comfortable restaurant seating",
      "Menu browsing available online",
      "Vegetarian & non-vegetarian selections",
    ],
    samplePriceInr: 0,
    priceUnit: "À la carte menu pricing",
    isSampleData: true,
  },
];

export function getExperienceBySlug(slug: string): Experience | undefined {
  return EXPERIENCES.find((e) => e.slug === slug);
}
