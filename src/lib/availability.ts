import { ACCOMMODATIONS } from "@/data/accommodations";
import { OFFER_PACKAGES } from "@/data/packages";
import { Accommodation, BookingTypeId, OfferPackage } from "@/types";

export interface AvailabilityResult {
  id: string;
  kind: "accommodation" | "package" | "buyout" | "event";
  name: string;
  category: string;
  description: string;
  image: string;
  maxGuests: number;
  amenities: string[];
  highlights?: string[];
  unitPrice: number;
  priceUnitLabel: string;
  isMultiNight: boolean;
  sizeLabel?: string;
  bedType?: string;
  view?: string;
  roomsLeft?: number;
  slug?: string;
}

export const ENTIRE_RESORT_BUYOUT: AvailabilityResult = {
  id: "entire-island-buyout",
  kind: "buyout",
  name: "Private Island Exclusive Buyout",
  category: "Entire Resort",
  description:
    "Reserve all island pavilions, waterfront decks, dining spaces, and private backwater jetties exclusively for your family gathering, milestone celebration, or executive retreat. (Sample configuration pending final resort confirmation.)",
  image: "/images/property/river-palms-view.jpg",
  maxGuests: 24,
  amenities: [
    "All Private Pavilions & Suites",
    "Dedicated Culinary & Host Team",
    "Private Backwater Boat Access",
    "Exclusive Dining Lawn & Pool",
    "Bespoke Itinerary Curation",
  ],
  unitPrice: 485000,
  priceUnitLabel: "per night (sample)",
  isMultiNight: true,
  sizeLabel: "Full Island Sanctuary",
};

export const PRIVATE_EVENT_OPTION: AvailabilityResult = {
  id: "private-event-retreat",
  kind: "event",
  name: "Curated Island Celebration or Retreat",
  category: "Private Event Enquiry",
  description:
    "A bespoke demonstration proposal covering waterfront ceremonies, candlelit banquet dining, floral styling coordination, and guest boat transfers. Final scope and pricing are confirmed individually.",
  image: "/images/property/dining-hall.jpg",
  maxGuests: 80,
  amenities: [
    "Backwater Lawn & Pavilion Access",
    "Custom Kerala & Coastal Tasting Menus",
    "Traditional Oil-Lamp Lighting Setup",
    "Dedicated Celebration Planner",
  ],
  unitPrice: 325000,
  priceUnitLabel: "estimated starting package",
  isMultiNight: false,
  sizeLabel: "Up to 80 Guests (Sample)",
};

export function getMockAvailability(params: {
  bookingType: BookingTypeId;
  adults: number;
  children: number;
  rooms: number;
}): AvailabilityResult[] {
  const totalGuests = params.adults + params.children;

  if (params.bookingType === "entire-resort") {
    if (totalGuests > ENTIRE_RESORT_BUYOUT.maxGuests) return [];
    return [ENTIRE_RESORT_BUYOUT];
  }

  if (params.bookingType === "private-event") {
    if (totalGuests > PRIVATE_EVENT_OPTION.maxGuests) return [];
    return [PRIVATE_EVENT_OPTION];
  }

  if (params.bookingType === "day-visit") {
    const dayPackages: OfferPackage[] = OFFER_PACKAGES.filter(
      (p) => p.bookingType === "day-visit"
    );
    if (totalGuests > 16) return [];
    return dayPackages.map((pkg) => ({
      id: pkg.id,
      kind: "package",
      name: pkg.title,
      category: "Day Visit Package",
      description: pkg.description,
      image: pkg.image,
      maxGuests: 16,
      amenities: pkg.highlights,
      unitPrice: pkg.samplePriceInr,
      priceUnitLabel: "per guest (sample)",
      isMultiNight: false,
      sizeLabel: pkg.duration,
      slug: pkg.slug,
    }));
  }

  // Overnight stay: ensure selected rooms can comfortably accommodate guests
  const matching: Accommodation[] = ACCOMMODATIONS.filter((acc) => {
    const capacityWithRooms = acc.maxGuests * params.rooms;
    const adultsCapacity = acc.maxAdults * params.rooms;
    return (
      acc.roomsAvailable >= params.rooms &&
      capacityWithRooms >= totalGuests &&
      adultsCapacity >= params.adults
    );
  });

  return matching.map((acc) => ({
    id: acc.id,
    kind: "accommodation",
    name: acc.name,
    category: acc.category,
    description: acc.shortDescription,
    image: acc.heroImage,
    maxGuests: acc.maxGuests,
    amenities: acc.amenities,
    highlights: acc.highlights,
    unitPrice: acc.samplePricePerNight,
    priceUnitLabel: "per night (sample)",
    isMultiNight: true,
    sizeLabel: `${acc.sizeSqm} sq m · ${acc.sizeSqft} sq ft`,
    bedType: acc.bedType,
    view: acc.view,
    roomsLeft: acc.roomsAvailable,
    slug: acc.slug,
  }));
}
