import { HOME_STAY_RATES } from "@/data/booking";

export const GST_RATE = HOME_STAY_RATES.gstRate; // 12% standard slab for room tariffs <= ₹7,500

export interface HomeStayPriceInput {
  bookingType: "overnight" | "entire-resort" | "day-visit" | "private-event";
  nights: number;
  rooms: number;
  adults: number;
  childrenAbove5: number;
  extraBeds: number;
  includeBoating: boolean;
  boatingExtraPeople: number;
  kayakingGuests: number;
}

export interface HomeStayPriceBreakdown {
  nights: number;
  rooms: number;
  standardIncludedAdults: number;
  extraAdultsCount: number;
  roomSubtotal: number;
  extraPersonSubtotal: number;
  extraBedSubtotal: number;
  childrenAbove5Subtotal: number;
  stayTaxableSubtotal: number;
  stayGst: number;
  boatingBase: number;
  boatingExtraSubtotal: number;
  boatingSubtotal: number;
  boatingGst: number;
  kayakingSubtotal: number;
  totalBeforeGst: number;
  totalGst: number;
  grandTotal: number;
}

export function calculateHomeStayPrice(input: HomeStayPriceInput): HomeStayPriceBreakdown {
  const nights = Math.max(1, input.nights);
  const rooms =
    input.bookingType === "entire-resort"
      ? HOME_STAY_RATES.totalRooms
      : Math.max(1, Math.min(HOME_STAY_RATES.totalRooms, input.rooms));

  const isStayBooking =
    input.bookingType === "overnight" || input.bookingType === "entire-resort";

  const standardIncludedAdults = isStayBooking ? rooms * HOME_STAY_RATES.standardGuestsPerRoom : 0;
  const extraAdultsCount = isStayBooking
    ? Math.max(0, input.adults - standardIncludedAdults)
    : 0;

  const roomSubtotal = isStayBooking
    ? rooms * HOME_STAY_RATES.roomPricePerNight * nights
    : 0;
  const extraPersonSubtotal = isStayBooking
    ? extraAdultsCount * HOME_STAY_RATES.extraPersonPerNight * nights
    : 0;
  const extraBedSubtotal = isStayBooking
    ? Math.max(0, input.extraBeds) * HOME_STAY_RATES.extraBedPerNight * nights
    : 0;
  const childrenAbove5Subtotal = isStayBooking
    ? Math.max(0, input.childrenAbove5) * HOME_STAY_RATES.childAbove5PerNight * nights
    : 0;

  const stayTaxableSubtotal =
    roomSubtotal + extraPersonSubtotal + extraBedSubtotal + childrenAbove5Subtotal;
  const stayGst = Math.round(stayTaxableSubtotal * GST_RATE);

  const boatingBase = input.includeBoating ? HOME_STAY_RATES.boatingMinimumPrice : 0;
  const boatingExtraSubtotal = input.includeBoating
    ? Math.max(0, input.boatingExtraPeople) * HOME_STAY_RATES.boatingExtraPersonPrice
    : 0;
  const boatingSubtotal = boatingBase + boatingExtraSubtotal;
  const boatingGst = Math.round(boatingSubtotal * GST_RATE);

  const kayakingSubtotal = Math.max(0, input.kayakingGuests) * HOME_STAY_RATES.kayakingPerPerson;

  const totalBeforeGst = stayTaxableSubtotal + boatingSubtotal + kayakingSubtotal;
  const totalGst = stayGst + boatingGst;
  const grandTotal = totalBeforeGst + totalGst;

  return {
    nights,
    rooms,
    standardIncludedAdults,
    extraAdultsCount,
    roomSubtotal,
    extraPersonSubtotal,
    extraBedSubtotal,
    childrenAbove5Subtotal,
    stayTaxableSubtotal,
    stayGst,
    boatingBase,
    boatingExtraSubtotal,
    boatingSubtotal,
    boatingGst,
    kayakingSubtotal,
    totalBeforeGst,
    totalGst,
    grandTotal,
  };
}
