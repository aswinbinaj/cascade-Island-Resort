import { Facility } from "@/types";

export const FACILITIES: Facility[] = [
  {
    id: "fac-ac-rooms",
    name: "Air-Conditioned King Size Rooms",
    category: "Accommodation",
    description:
      "3 well-maintained King Size rooms (12 × 12 ft / 144 sq ft each), designed for 2 standard guests with optional extra bed (₹600).",
    hours: "Check-in 2:00 PM · Check-out 12:00 PM",
    image: "/images/rooms/room-blue-king-ac.jpg",
    details: [
      "3 well-maintained rooms in total",
      "Air conditioning (AC) & attached bathroom in every room",
      "King Size bed · 12 × 12 ft dimensions",
    ],
    statusNote: "₹2,500 / night + GST · Extra person / bed ₹600 · Child > 5 yrs ₹600.",
  },
  {
    id: "fac-wifi",
    name: "Wi-Fi & Quiet Comfort",
    category: "Guest Comfort",
    description:
      "Stay connected while unwinding by the backwaters with complimentary Wi-Fi access and sunlit garden views at Cat's Claw Home Stay.",
    hours: "24 Hours",
    image: "/images/rooms/room-window-seating.jpg",
    details: [
      "Available for resident guests",
      "Bright window seating overlooking trees",
      "Included in room tariff",
    ],
    statusNote: "Included at no extra charge with your room stay.",
  },
  {
    id: "fac-restaurant",
    name: "On-Site Restaurant",
    category: "Dining",
    description:
      "Fresh Kerala seafood, live-grilled fish, meat roasts, traditional meals, and drinks served on-site. Outside food and alcohol are not permitted.",
    hours: "All-Day Service",
    image: "/images/property/dining-hall.jpg",
    details: [
      "Seafood Platter (₹3,990/-) & Live Grilled Fish",
      "Vegetarian & non-vegetarian choices",
      "No outside food or outside alcohol allowed",
    ],
    statusNote: "Explore full prices and item codes on the Menus page.",
  },
  {
    id: "fac-boating-kayaking",
    name: "Boating & Kayaking",
    category: "Water Activities",
    description:
      "Step straight onto the backwaters with guided boating and calm canal kayaking available for guests.",
    hours: "Daylight Hours",
    image: "/images/property/jetty-sunset.jpg",
    details: [
      "Boating: ₹500 + GST minimum · ₹100 + GST per extra person",
      "Kayaking: ₹200 per person",
      "Bookable online or at the home stay desk",
    ],
    statusNote: "Transparent per-ride and per-person pricing.",
  },
];
