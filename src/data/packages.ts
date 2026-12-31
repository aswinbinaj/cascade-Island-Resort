import { OfferPackage } from "@/types";

export const OFFER_PACKAGES: OfferPackage[] = [
  {
    id: "pkg-room-stay",
    slug: "cats-claw-room-stay",
    title: "Cat's Claw King Size Room",
    subtitle: "Standard Stay · 1 to 3 Rooms",
    duration: "Flexible (No Min / Max Stay)",
    description:
      "Well-maintained 12 × 12 ft AC room with Wi-Fi and restaurant access. Standard occupancy is 2 people per room; extra person or bed ₹600, children above 5 years ₹600.",
    highlights: [
      "3 well-maintained rooms available in total",
      "AC, Wi-Fi & on-site restaurant access",
      "Check-in 2:00 PM · Check-out 12:00 PM",
      "Free cancellation up to 48 hrs before check-in*",
    ],
    samplePriceInr: 2500,
    priceNote: "Per room / night + GST",
    validity: "Advance payment required",
    image: "/images/rooms/room-blue-king-ac.jpg",
    bookingType: "overnight",
    featured: true,
  },
  {
    id: "pkg-full-stay",
    slug: "full-home-stay-3-rooms",
    title: "All 3 Rooms · Full Home Stay",
    subtitle: "Families & Small Groups",
    duration: "Flexible (No Min / Max Stay)",
    description:
      "Reserve all 3 King Size rooms exclusively for your family or group (6 standard guests included; extra person / extra bed ₹600 per night).",
    highlights: [
      "Exclusive access to all 3 AC rooms",
      "Total privacy for 6 standard guests",
      "Wi-Fi & on-site restaurant access",
      "Optional boating & kayaking",
    ],
    samplePriceInr: 7500,
    priceNote: "All 3 rooms / night + GST",
    validity: "No festival-season cancellation",
    image: "/images/rooms/room-grey-spacious.jpg",
    bookingType: "entire-resort",
    featured: true,
  },
  {
    id: "pkg-boating-kayaking",
    slug: "boating-and-kayaking",
    title: "Boating & Kayaking",
    subtitle: "Water Activities",
    duration: "Same-Day Activity Booking",
    description:
      "Discover the calm Kerala backwaters right outside the property. Boating starts at ₹500 + GST (+₹100 + GST per extra person) and kayaking is ₹200 per person.",
    highlights: [
      "Boating minimum: ₹500 + GST",
      "Extra person for boating: ₹100 + GST",
      "Kayaking: ₹200 per person",
      "Add during room booking or book standalone",
    ],
    samplePriceInr: 500,
    priceNote: "Boating min + GST · Kayaking ₹200/person",
    validity: "Advance confirmation advised",
    image: "/images/property/kayaks-shore.jpg",
    bookingType: "day-visit",
    featured: true,
  },
];
