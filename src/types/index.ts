export type BookingTypeId =
  | "overnight"
  | "entire-resort"
  | "day-visit"
  | "private-event";

export interface BookingTypeOption {
  id: BookingTypeId;
  title: string;
  subtitle: string;
  description: string;
  enabled: boolean;
  requiresDates: boolean;
  multiNight: boolean;
  iconName: "bed" | "island" | "sun" | "sparkles";
}

export interface Accommodation {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string[];
  heroImage: string;
  gallery: { src: string; alt: string; caption?: string }[];
  maxAdults: number;
  maxChildren: number;
  maxGuests: number;
  roomsAvailable: number;
  sizeSqm: number;
  sizeSqft: number;
  bedType: string;
  view: string;
  checkInTime: string;
  checkOutTime: string;
  samplePricePerNight: number;
  amenities: string[];
  highlights: string[];
  featured?: boolean;
  isSampleData: true;
}

export interface MenuCategory {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  servingHours: string;
  heroImage: string;
  description: string;
  pdfAvailable?: boolean;
}

export type DietaryTag = "veg" | "non-veg" | "vegan" | "gluten-free" | "dairy-free";

export interface MenuItem {
  id: string;
  itemCode?: string;
  categorySlug: string;
  name: string;
  description: string;
  priceInr: number;
  priceLabel?: string;
  includedItems?: string[];
  isVegetarian: boolean;
  dietary: DietaryTag[];
  allergens?: string[];
  isSignature?: boolean;
  image?: string;
  spiceLevel?: "Mild" | "Balanced" | "Coastal Spice";
}

export interface Experience {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  bestTime: string;
  shortDescription: string;
  fullDescription: string[];
  heroImage: string;
  gallery: { src: string; alt: string }[];
  highlights: string[];
  inclusions: string[];
  samplePriceInr: number;
  priceUnit: string;
  isSampleData: true;
}

export interface Facility {
  id: string;
  name: string;
  category: string;
  description: string;
  hours: string;
  image: string;
  details: string[];
  statusNote: string;
}

export interface OfferPackage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  highlights: string[];
  samplePriceInr: number;
  priceNote: string;
  validity: string;
  image: string;
  bookingType: BookingTypeId;
  featured?: boolean;
}

export type GalleryCategory =
  | "All"
  | "The Island"
  | "Accommodation"
  | "Dining"
  | "Experiences"
  | "Events";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  location: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "portrait" | "landscape" | "wide" | "square";
}

export interface EventOccasion {
  id: string;
  title: string;
  guestRange: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BookingSelectionState {
  bookingType: BookingTypeId;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number; // children aged 5 & under (free)
  childrenAbove5: number; // ₹600 per night
  rooms: number; // max 3 rooms
  extraBeds: number; // ₹600 per night
  includeBoating: boolean;
  boatingExtraPeople: number; // ₹100 + GST each
  kayakingGuests: number; // ₹200 each
  selectedOptionId: string | null;
  selectedOptionKind: "accommodation" | "package" | "buyout" | "event" | null;
}

export interface GuestDetails {
  fullName: string;
  email: string;
  mobile: string;
  country: string;
  city?: string;
  idType: "Aadhaar Card" | "Passport";
  arrivalWindow?: string;
  dietaryPreference?: string;
  specialRequests?: string;
  policyAccepted: boolean;
}

export interface BookingConfirmationPreview {
  reference: string;
  createdAt: string;
  bookingType: BookingTypeId;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  childrenUnder5: number;
  childrenAbove5: number;
  rooms: number;
  extraBeds: number;
  optionName: string;
  optionCategory: string;
  optionImage: string;
  includeBoating: boolean;
  boatingExtraPeople: number;
  kayakingGuests: number;
  roomSubtotal: number;
  extraPersonSubtotal: number;
  extraBedSubtotal: number;
  childrenAbove5Subtotal: number;
  stayGst: number;
  boatingSubtotal: number;
  boatingGst: number;
  kayakingSubtotal: number;
  totalBeforeGst: number;
  totalGst: number;
  total: number;
  guest: Omit<GuestDetails, "policyAccepted">;
}

export interface BookingRatePlan {
  id: string;
  name: string;
  badge?: string;
  shortNote: string;
  perNightModifier: number;
  percentDiscount: number;
  refundable: boolean;
  cancellationSummary: string;
  inclusions: string[];
}

export interface BookingAddOn {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  priceInr: number;
  unitLabel: string;
  pricingMode: "per_stay" | "per_guest" | "per_room";
  image: string;
}

export interface PromoCodeOption {
  code: string;
  label: string;
  discountType: "percent" | "flat";
  value: number;
  minNights: number;
  minSubtotal: number;
}
