import { BookingAddOn } from "@/types";

export const HOME_STAY_RATES = {
  roomPricePerNight: 2500,
  totalRooms: 3,
  standardGuestsPerRoom: 2,
  extraPersonPerNight: 600,
  extraBedPerNight: 600,
  childAbove5PerNight: 600,
  boatingMinimumPrice: 500,
  boatingExtraPersonPrice: 100,
  kayakingPerPerson: 200,
  gstRate: 0.12, // Standard Indian GST slab for hotel rooms <= ₹7,500/night
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
} as const;

export const BOOKING_ADDONS: BookingAddOn[] = [
  {
    id: "addon-boating",
    title: "Backwater Boating",
    category: "Water Activity",
    description:
      "Peaceful guided boating on the backwaters. ₹500 + GST minimum charge; ₹100 + GST for each extra person.",
    duration: "Minimum Base Rate",
    priceInr: 500,
    unitLabel: "₹500 + GST min (+₹100 + GST / extra person)",
    pricingMode: "per_stay",
    image: "/images/property/fishing-net-dusk.jpg",
  },
  {
    id: "addon-kayaking",
    title: "Kayaking",
    category: "Water Activity",
    description:
      "Explore calm canals and palm-shaded waterways by kayak at your own pace. ₹200 per person.",
    duration: "Per Session",
    priceInr: 200,
    unitLabel: "₹200 per person",
    pricingMode: "per_guest",
    image: "/images/property/kayaks-shore.jpg",
  },
];

export const RESORT_RULES = [
  {
    title: "Check-in & Check-out",
    detail: "Check-in from 2:00 PM · Check-out by 12:00 PM.",
  },
  {
    title: "Cancellation & Refund",
    detail:
      "Free cancellation up to 48 hours before check-in. No cancellation or refund during festival season.",
  },
  {
    title: "Guest ID Required",
    detail: "Valid Aadhaar card or Passport is mandatory for all adult guests at check-in.",
  },
  {
    title: "No Pets Allowed",
    detail: "Pets are not permitted inside the home stay or property grounds.",
  },
  {
    title: "Food & Alcohol Policy",
    detail:
      "No outside alcohol or outside food is allowed. Meals are served at our on-site restaurant.",
  },
  {
    title: "Stay Duration & Payment",
    detail:
      "No minimum or maximum stay duration. Advance payment is required to confirm every booking.",
  },
] as const;

export const GUEST_ID_TYPES = ["Aadhaar Card", "Passport"] as const;

export const GUEST_PREFERENCE_OPTIONS = {
  arrivalWindows: [
    "2:00 PM – 4:00 PM (Standard Check-in)",
    "4:00 PM – 6:00 PM (Afternoon Arrival)",
    "6:00 PM – 8:00 PM (Evening Arrival)",
    "After 8:00 PM (Inform in advance)",
  ],
  dietary: [
    "No Specific Restrictions",
    "Vegetarian",
    "Non-Vegetarian",
    "Vegan",
    "Food Allergy (Mention in notes)",
  ],
};

export const BOOKING_TIMELINE = [
  {
    stage: "48+ Hours Before Check-in",
    detail: "Eligible for cancellation & refund (except festival season dates).",
    tone: "good" as const,
  },
  {
    stage: "Under 48 Hours Before Check-in",
    detail: "Within the 48-hour window — contact the property regarding changes.",
    tone: "warn" as const,
  },
  {
    stage: "Festival Season",
    detail: "Strictly no cancellation or refund on festival-season bookings.",
    tone: "strict" as const,
  },
];
