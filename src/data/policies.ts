import { PolicySection } from "@/types";

export const PRIVACY_POLICY: PolicySection[] = [
  {
    id: "priv-1",
    heading: "1. Guest Information & ID Verification",
    paragraphs: [
      "For confirmed stays at Cat's Claw Home Stay (Cascade Island), valid government-issued photo identification — Aadhaar card or Passport — is required for check-in as part of standard hospitality compliance.",
      "On this frontend preview website, personal details entered into booking or enquiry forms stay in your browser session only and are never permanently saved in localStorage or transmitted to a live database.",
    ],
  },
  {
    id: "priv-2",
    heading: "2. Local Browser State",
    paragraphs: [
      "To preserve your room selection, dates, and guest counts while navigating between pages, non-sensitive selections may be saved briefly in browser localStorage.",
    ],
  },
  {
    id: "priv-3",
    heading: "3. Live Payment Integration",
    paragraphs: [
      "No payment details are collected or stored on this preview application. Once live reservations open, advance payments will be processed securely through an authorized payment provider.",
    ],
  },
];

export const TERMS_AND_CONDITIONS: PolicySection[] = [
  {
    id: "terms-1",
    heading: "1. Accommodation & Occupancy",
    paragraphs: [
      "Cat's Claw Home Stay offers 3 well-maintained King Size rooms (12 × 12 ft each). Standard occupancy is 2 people per room at ₹2,500 per night + GST.",
    ],
    bullets: [
      "Extra person: ₹600 per night",
      "Extra bed: ₹600 per night",
      "Children above 5 years: ₹600 per night (5 years & under complimentary)",
      "No minimum or maximum stay duration",
    ],
  },
  {
    id: "terms-2",
    heading: "2. Resort House Rules",
    paragraphs: [
      "All guests agree to follow the property rules below to keep Cat's Claw Home Stay peaceful, safe, and welcoming:",
    ],
    bullets: [
      "Check-in: 2:00 PM · Check-out: 12:00 PM",
      "Valid Guest ID required at check-in (Aadhaar or Passport)",
      "No pets allowed",
      "No outside alcohol or outside food allowed (on-site restaurant available)",
    ],
  },
  {
    id: "terms-3",
    heading: "3. Activities & Pricing",
    paragraphs: [
      "Optional backwater water activities are priced clearly and billed alongside applicable GST where indicated:",
    ],
    bullets: [
      "Boating: ₹500 + GST minimum charge; ₹100 + GST per extra person",
      "Kayaking: ₹200 per person",
    ],
  },
];

export const CANCELLATION_POLICY: PolicySection[] = [
  {
    id: "cancel-1",
    heading: "1. Standard Cancellation & Refund",
    paragraphs: [
      "Our cancellation and refund guidelines are simple and transparent:",
    ],
    bullets: [
      "48 hours or more before check-in (2:00 PM): Eligible for cancellation and refund.",
      "Less than 48 hours before check-in: Please contact the property directly regarding modifications or applicable retention.",
      "Festival season bookings: Strictly no cancellation or refund.",
    ],
  },
  {
    id: "cancel-2",
    heading: "2. Advance Payment Requirement",
    paragraphs: [
      "Yes — advance payment is required to confirm all room bookings and group stays at Cat's Claw Home Stay.",
      "Note: This frontend preview calculates your full estimate and creates a booking request preview without charging any card online.",
    ],
  },
  {
    id: "cancel-3",
    heading: "3. Check-in, Check-out & Stay Duration",
    paragraphs: [
      "Standard check-in begins at 2:00 PM and check-out is at 12:00 PM. There is no minimum or maximum stay duration.",
    ],
  },
];
