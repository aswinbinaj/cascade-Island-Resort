import { BookingTypeOption } from "@/types";

export const RESORT_INFO = {
  name: "Cascade Island",
  stayName: "Cat's Claw Home Stay",
  tagline: "Private Backwater Sanctuary",
  shortIntro:
    "Home to Cat's Claw Home Stay — three well-maintained King Size backwater rooms with AC, Wi-Fi, an on-site restaurant, boating, and kayaking.",
  region: "Kerala Backwaters, India",
  addressPlaceholder:
    "Cascade Island · Cat's Claw Home Stay, Kerala Backwaters, India (Exact jetty address shared after booking confirmation)",
  phonePlaceholder: "+91 (0) 484 000 0000",
  emailPlaceholder: "reservations@cascadeisland.example",
  whatsappPlaceholder: "https://wa.me/910000000000",
  totalRooms: 3,
  roomSizeLabel: "12 × 12 ft (144 sq ft)",
  baseRoomPrice: 2500,
  extraPersonCharge: 600,
  extraBedCharge: 600,
  childAbove5Charge: 600,
  boatingBasePrice: 500,
  boatingExtraPersonPrice: 100,
  kayakingPricePerPerson: 200,
  gstRatePercent: 12,
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  cancellationNote: "Free cancellation up to 48 hours before check-in. No cancellation during festival season.",
  rules: [
    "Check-in: 2:00 PM · Check-out: 12:00 PM",
    "Cancellation & Refund: Up to 48 hours before check-in (No cancellation during festival season)",
    "No pets allowed on the property",
    "Valid Government ID required at check-in (Aadhaar or Passport)",
    "No outside alcohol or food allowed",
    "No minimum or maximum stay duration",
    "Advance payment is required to confirm your booking",
  ],
  socialLinks: [
    { label: "Instagram", href: "#instagram" },
    { label: "Facebook", href: "#facebook" },
    { label: "Journal", href: "/gallery" },
  ],
  disclaimer:
    "Room details, pricing, amenities, and house rules reflect the latest information provided for Cat's Claw Home Stay at Cascade Island. Online reservations on this preview are frontend-only until connected to a live payment gateway.",
} as const;

export const BOOKING_TYPES: BookingTypeOption[] = [
  {
    id: "overnight",
    title: "Room Booking",
    subtitle: "Cat's Claw Home Stay · 1 to 3 Rooms",
    description:
      "Book 1, 2, or 3 well-maintained King Size rooms (12 × 12 ft) with AC, Wi-Fi, and on-site restaurant access. ₹2,500 / night + GST per room.",
    enabled: true,
    requiresDates: true,
    multiNight: true,
    iconName: "bed",
  },
  {
    id: "entire-resort",
    title: "All 3 Rooms (Full Home Stay)",
    subtitle: "Group & Family Stay",
    description:
      "Reserve all 3 rooms of Cat's Claw Home Stay together for complete privacy with friends or family. ₹7,500 / night + GST for all 3 rooms.",
    enabled: true,
    requiresDates: true,
    multiNight: true,
    iconName: "island",
  },
  {
    id: "day-visit",
    title: "Boating & Kayaking",
    subtitle: "Water Activities",
    description:
      "Book backwater boating (₹500 + GST minimum; ₹100 + GST per extra person) or kayaking (₹200 per person).",
    enabled: true,
    requiresDates: true,
    multiNight: false,
    iconName: "sun",
  },
  {
    id: "private-event",
    title: "Enquiry / Custom Group Stay",
    subtitle: "Special Requests",
    description:
      "Planning a family gathering, festival-season stay, or custom dining arrangement? Send a direct request preview.",
    enabled: true,
    requiresDates: true,
    multiNight: false,
    iconName: "sparkles",
  },
];

export const MAIN_NAV_LINKS = [
  { label: "The Island", href: "/about" },
  {
    label: "Stay",
    href: "/stay",
    children: [
      { label: "Cat's Claw Home Stay", href: "/stay", description: "3 King Size AC rooms · ₹2,500 + GST" },
      { label: "Room Details & Rates", href: "/stay/cats-claw-home-stay", description: "12 × 12 ft specs, extra bed & rules" },
      { label: "Full Home Stay (3 Rooms)", href: "/stay/full-home-stay", description: "Book all 3 rooms together" },
      { label: "Offers & Activities", href: "/offers", description: "Stay rates, boating & kayaking" },
    ],
  },
  {
    label: "Dining",
    href: "/dining",
    children: [
      { label: "On-Site Restaurant", href: "/dining", description: "Fresh Kerala coastal meals" },
      { label: "Full Food Menu", href: "/menus", description: "Prices, item codes & printed cards" },
      { label: "Live Fish & Seafood", href: "/menus/seafood-items", description: "Prawns, squid, oyster & crab" },
    ],
  },
  { label: "Menus", href: "/menus" },
  {
    label: "Experiences",
    href: "/experiences",
    children: [
      { label: "Boating & Kayaking", href: "/experiences", description: "Boating ₹500 + GST · Kayaking ₹200" },
      { label: "Amenities & Facilities", href: "/facilities", description: "AC, Wi-Fi, restaurant & water access" },
      { label: "Gatherings & Events", href: "/events", description: "Private group enquiries" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
