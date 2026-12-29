import { Accommodation } from "@/types";

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: "acc-cats-claw-room",
    slug: "cats-claw-home-stay",
    name: "Cat's Claw Home Stay — King Size Room",
    category: "Well-Maintained Room · 3 Total",
    tagline: "Comfortable 12 × 12 ft King Size AC rooms with Wi-Fi and backwater calm.",
    shortDescription:
      "3 well-maintained rooms in total, designed for 2 guests per room (extra person / extra bed ₹600 per night). Equipped with AC, Wi-Fi, attached modern bathroom, and easy access to our restaurant, boating, and kayaking.",
    fullDescription: [
      "Cat's Claw Home Stay at Cascade Island features 3 well-maintained King Size rooms (12 × 12 ft / 144 sq ft each), offering a peaceful, clean, and welcoming stay surrounded by Kerala's backwaters.",
      "Each room comfortably hosts 2 standard guests at ₹2,500 per night + GST. Additional guests or an extra bed can be arranged at ₹600 per night, and children above 5 years are charged ₹600 per night (children aged 5 and below stay complimentary).",
      "Guests enjoy AC, Wi-Fi, clean attached bathrooms, an on-site restaurant, plus optional backwater boating (₹500 + GST minimum, ₹100 + GST per extra person) and kayaking (₹200 per person). Check-in is at 2:00 PM and check-out is at 12:00 PM, with no minimum or maximum stay duration. Advance payment is required to confirm.",
    ],
    heroImage: "/images/rooms/room-blue-king-ac.jpg",
    gallery: [
      {
        src: "/images/rooms/room-blue-king-ac.jpg",
        alt: "Cat's Claw Home Stay King Size bed with blue linen, red runner, curtains, and AC",
        caption: "King Size AC room — 12 × 12 ft (144 sq ft) with archway entry.",
      },
      {
        src: "/images/rooms/room-blue-wardrobe.jpg",
        alt: "Bedroom wardrobe, mirror vanity, wooden King bed, and AC unit",
        caption: "Spacious wardrobe, dressing mirror, and side table.",
      },
      {
        src: "/images/rooms/room-grey-king-ac.jpg",
        alt: "Second King Size bedroom with grey linen, full-length maroon curtains, and AC",
        caption: "Well-maintained King Size AC room with corner curtains.",
      },
      {
        src: "/images/rooms/room-grey-spacious.jpg",
        alt: "Wide view of the grey King Size room showing attached bathroom entry",
        caption: "Generous floor space with attached private bathroom.",
      },
      {
        src: "/images/rooms/room-window-seating.jpg",
        alt: "Sunlit window seating with lush green tree views",
        caption: "Bright window seating overlooking lush greenery.",
      },
      {
        src: "/images/rooms/room-wardrobe-mirror.jpg",
        alt: "Modern white wardrobe and fluted wood dressing mirror",
        caption: "Storage wardrobe and mirror vanity unit.",
      },
      {
        src: "/images/rooms/bath-palm-tiles.jpg",
        alt: "Clean attached bathroom with tropical palm leaf wall tiles",
        caption: "Clean attached bathroom with palm-tile finish.",
      },
      {
        src: "/images/rooms/bath-floral-tiles.jpg",
        alt: "Modern attached bathroom with floral marble wall tiles and sink mirror",
        caption: "Modern tiled bathroom with ventilation window and basin.",
      },
    ],
    maxAdults: 3,
    maxChildren: 2,
    maxGuests: 4,
    roomsAvailable: 3,
    sizeSqm: 13.4,
    sizeSqft: 144,
    bedType: "King Size Bed (12 × 12 ft room)",
    view: "Backwater & Tropical Garden",
    checkInTime: "2:00 PM",
    checkOutTime: "12:00 PM",
    samplePricePerNight: 2500,
    amenities: [
      "Air Conditioning (AC)",
      "Wi-Fi Access",
      "King Size Bed (12 × 12 ft room)",
      "Clean Attached Bathroom",
      "Wardrobe & Dressing Mirror",
      "On-Site Restaurant",
      "Boating Available (₹500 + GST min)",
      "Kayaking Available (₹200 / person)",
      "Extra Person / Extra Bed (₹600)",
      "No Minimum or Maximum Stay",
    ],
    highlights: [
      "3 well-maintained rooms in total — peaceful, uncrowded stay",
      "Standard occupancy: 2 people per room (Extra person / bed: ₹600)",
      "Children above 5 years: ₹600 · Children 5 and below: Free",
      "Check-in: 2:00 PM · Check-out: 12:00 PM",
    ],
    featured: true,
    isSampleData: true,
  },
  {
    id: "acc-full-home-stay",
    slug: "full-home-stay",
    name: "Full Home Stay — All 3 Rooms",
    category: "Private Group Booking",
    tagline: "Reserve all 3 King Size rooms at Cat's Claw Home Stay together.",
    shortDescription:
      "Ideal for families or small groups who want all 3 rooms exclusively: 6 standard guests included (extra person / bed ₹600 per night), AC, Wi-Fi, restaurant, boating & kayaking.",
    fullDescription: [
      "Reserve all 3 well-maintained King Size rooms (12 × 12 ft each) of Cat's Claw Home Stay under a single booking for privacy and shared time together on the backwaters.",
      "Base rate covers 3 rooms at ₹2,500 each = ₹7,500 per night + GST for up to 6 standard guests. Extra guests or extra beds can be added at ₹600 per night per person, and children above 5 years are ₹600 per night.",
      "All house rules apply: valid Aadhaar or Passport ID required at check-in, no pets allowed, no outside food or alcohol, free cancellation up to 48 hours before check-in (no cancellation during festival season), and advance payment required to confirm.",
    ],
    heroImage: "/images/rooms/room-grey-spacious.jpg",
    gallery: [
      {
        src: "/images/rooms/room-grey-spacious.jpg",
        alt: "Spacious King Size room at Cat's Claw Home Stay",
        caption: "Room view — clean tiled flooring and wooden King bed.",
      },
      {
        src: "/images/rooms/room-blue-king-ac.jpg",
        alt: "Blue linen King Size room with AC",
        caption: "Second King Size AC room with curtains and archway.",
      },
      {
        src: "/images/rooms/room-teal-king.jpg",
        alt: "Third King Size room with dark teal bedding and wooden frame",
        caption: "Third King Size bedroom with fresh bedding.",
      },
      {
        src: "/images/rooms/room-window-seating.jpg",
        alt: "Window seating overlooking lush trees",
        caption: "Calm window seating corner.",
      },
      {
        src: "/images/rooms/bath-palm-tiles.jpg",
        alt: "Attached palm-tiled bathroom",
        caption: "Spotless attached bathroom.",
      },
      {
        src: "/images/rooms/bath-floral-tiles.jpg",
        alt: "Attached floral-tiled bathroom",
        caption: "Modern attached bathroom with mirror and basin.",
      },
    ],
    maxAdults: 9,
    maxChildren: 4,
    maxGuests: 10,
    roomsAvailable: 1,
    sizeSqm: 40.1,
    sizeSqft: 432,
    bedType: "3 King Size Beds (3 × 12 × 12 ft rooms)",
    view: "Full Backwater Home Stay Setting",
    checkInTime: "2:00 PM",
    checkOutTime: "12:00 PM",
    samplePricePerNight: 7500,
    amenities: [
      "All 3 Well-Maintained AC Rooms",
      "Clean Attached Bathrooms",
      "Wi-Fi Across the Property",
      "6 Standard Guests Included",
      "On-Site Restaurant Access",
      "Boating (₹500 + GST min, +₹100/extra)",
      "Kayaking (₹200 / person)",
      "Extra Person / Extra Bed (₹600 each)",
    ],
    highlights: [
      "Combined floor area of 432 sq ft across 3 King Size rooms",
      "Total privacy for families and small groups",
      "No minimum stay requirement — book from 1 night onwards",
    ],
    featured: true,
    isSampleData: true,
  },
];

export function getAccommodationBySlug(slug: string): Accommodation | undefined {
  return ACCOMMODATIONS.find((item) => item.slug === slug);
}
