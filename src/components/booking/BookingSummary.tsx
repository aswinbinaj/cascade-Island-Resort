"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { calculateHomeStayPrice, GST_RATE } from "@/lib/pricing";
import { BOOKING_TYPES, RESORT_INFO } from "@/data/resort";
import { HOME_STAY_RATES } from "@/data/booking";
import { BookingSelectionState } from "@/types";
import { diffNights, formatDateLong, formatInr } from "@/lib/utils";

interface BookingSummaryProps {
  selection: BookingSelectionState;
}

export function BookingSummary({ selection }: BookingSummaryProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const bookingTypeMeta = BOOKING_TYPES.find((t) => t.id === selection.bookingType);
  const nights = bookingTypeMeta?.multiNight
    ? Math.max(1, diffNights(selection.checkIn, selection.checkOut))
    : 1;

  const breakdown = calculateHomeStayPrice({
    bookingType: selection.bookingType,
    nights,
    rooms: selection.rooms,
    adults: selection.adults,
    childrenAbove5: selection.childrenAbove5,
    extraBeds: selection.extraBeds,
    includeBoating: selection.includeBoating,
    boatingExtraPeople: selection.boatingExtraPeople,
    kayakingGuests: selection.kayakingGuests,
  });

  const isStay =
    selection.bookingType === "overnight" || selection.bookingType === "entire-resort";
  const imageSrc =
    selection.bookingType === "entire-resort"
      ? "/images/rooms/room-grey-spacious.jpg"
      : selection.bookingType === "day-visit"
        ? "/images/property/fishing-net-dusk.jpg"
        : "/images/rooms/room-blue-king-ac.jpg";

  const summaryBody = (
    <div className="p-6 space-y-5 text-[0.94rem]">
      <div>
        <p className="type-eyebrow text-gold-muted">Cat&apos;s Claw Home Stay</p>
        <p className="mt-1 font-serif text-[1.4rem] font-medium text-midnight-navy leading-snug">
          {bookingTypeMeta?.title ?? "Booking Summary"}
        </p>
      </div>

      <div className="hairline" />

      <dl className="space-y-2.5 text-[0.9rem]">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-grey">
            {bookingTypeMeta?.multiNight ? "Check-in" : "Activity Date"}
          </dt>
          <dd className="text-midnight-navy font-semibold text-right">
            {formatDateLong(selection.checkIn)}
            {bookingTypeMeta?.multiNight && (
              <span className="block text-[0.78rem] font-normal text-muted-grey">
                From {HOME_STAY_RATES.checkInTime}
              </span>
            )}
          </dd>
        </div>

        {bookingTypeMeta?.multiNight && (
          <>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-grey">Check-out</dt>
              <dd className="text-midnight-navy font-semibold text-right">
                {formatDateLong(selection.checkOut)}
                <span className="block text-[0.78rem] font-normal text-muted-grey">
                  By {HOME_STAY_RATES.checkOutTime}
                </span>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-grey">Stay Duration</dt>
              <dd className="text-midnight-navy font-semibold">
                {nights} {nights === 1 ? "Night" : "Nights"}
              </dd>
            </div>
          </>
        )}

        {isStay && (
          <>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-grey">Rooms</dt>
              <dd className="text-midnight-navy font-semibold">
                {breakdown.rooms} {breakdown.rooms === 1 ? "Room" : "Rooms"} (12×12 ft AC)
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-grey">Guests</dt>
              <dd className="text-midnight-navy text-right">
                {selection.adults} Adult{selection.adults === 1 ? "" : "s"}
                {selection.childrenAbove5 > 0 ? `, ${selection.childrenAbove5} Child (>5)` : ""}
                {selection.children > 0 ? `, ${selection.children} Child (≤5 free)` : ""}
              </dd>
            </div>
          </>
        )}
      </dl>

      <div className="hairline" />

      {/* Exact Itemized Breakdown */}
      <div className="space-y-2.5 text-[0.9rem]">
        {isStay && (
          <div className="flex justify-between gap-4">
            <span className="text-muted-grey">
              {breakdown.rooms} room{breakdown.rooms > 1 ? "s" : ""} × ₹2,500 × {nights} nt
            </span>
            <span className="type-price text-midnight-navy">{formatInr(breakdown.roomSubtotal)}</span>
          </div>
        )}

        {breakdown.extraPersonSubtotal > 0 && (
          <div className="flex justify-between gap-4">
            <span className="text-muted-grey">
              Extra person ({breakdown.extraAdultsCount}) × ₹600 × {nights} nt
            </span>
            <span className="type-price text-midnight-navy">
              {formatInr(breakdown.extraPersonSubtotal)}
            </span>
          </div>
        )}

        {breakdown.extraBedSubtotal > 0 && (
          <div className="flex justify-between gap-4">
            <span className="text-muted-grey">
              Extra bed ({selection.extraBeds}) × ₹600 × {nights} nt
            </span>
            <span className="type-price text-midnight-navy">
              {formatInr(breakdown.extraBedSubtotal)}
            </span>
          </div>
        )}

        {breakdown.childrenAbove5Subtotal > 0 && (
          <div className="flex justify-between gap-4">
            <span className="text-muted-grey">
              Child &gt;5 yrs ({selection.childrenAbove5}) × ₹600 × {nights} nt
            </span>
            <span className="type-price text-midnight-navy">
              {formatInr(breakdown.childrenAbove5Subtotal)}
            </span>
          </div>
        )}

        {breakdown.stayGst > 0 && (
          <div className="flex justify-between gap-4">
            <span className="text-muted-grey">
              Room GST ({Math.round(GST_RATE * 100)}%)
            </span>
            <span className="type-price text-midnight-navy">{formatInr(breakdown.stayGst)}</span>
          </div>
        )}

        {selection.includeBoating && (
          <>
            <div className="flex justify-between gap-4 pt-2 border-t border-soft-beige/70">
              <span className="text-muted-grey">
                Boating (₹500 min
                {selection.boatingExtraPeople > 0
                  ? ` + ${selection.boatingExtraPeople}×₹100`
                  : ""}
                )
              </span>
              <span className="type-price text-midnight-navy">
                {formatInr(breakdown.boatingSubtotal)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">
                Boating GST ({Math.round(GST_RATE * 100)}%)
              </span>
              <span className="type-price text-midnight-navy">
                {formatInr(breakdown.boatingGst)}
              </span>
            </div>
          </>
        )}

        {selection.kayakingGuests > 0 && (
          <div className="flex justify-between gap-4 pt-1">
            <span className="text-muted-grey">
              Kayaking ({selection.kayakingGuests} × ₹200)
            </span>
            <span className="type-price text-midnight-navy">
              {formatInr(breakdown.kayakingSubtotal)}
            </span>
          </div>
        )}

        <div className="pt-3.5 mt-2 border-t border-midnight-navy/20 flex items-baseline justify-between gap-4">
          <div>
            <span className="text-[0.76rem] uppercase tracking-[0.14em] font-bold text-midnight-navy block">
              Total Estimate
            </span>
            <span className="text-[0.78rem] text-muted-grey">Incl. applicable GST</span>
          </div>
          <span className="type-price text-[1.75rem] text-midnight-navy">
            {formatInr(breakdown.grandTotal)}
          </span>
        </div>
      </div>

      <div className="p-4 bg-ivory-deep/75 border border-soft-beige text-[0.84rem] leading-relaxed text-charcoal space-y-1.5">
        <p className="inline-flex items-center gap-1.5 font-semibold text-midnight-navy">
          <ShieldCheck className="w-4 h-4 text-forest-green" />
          Advance Payment Required
        </p>
        <p>Free cancellation up to 48 hrs before check-in. No cancellation during festival season.</p>
        <p>ID required: Aadhaar or Passport. No pets or outside food/alcohol.</p>
      </div>

      <p className="text-[0.8rem] text-muted-grey">
        Questions? Call {RESORT_INFO.phonePlaceholder}
      </p>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block bg-pure-white border border-soft-beige overflow-hidden sticky top-28 shadow-[0_18px_45px_-30px_rgba(6,23,46,0.2)]">
        <div className="bg-midnight-navy text-warm-ivory px-6 py-4">
          <p className="type-eyebrow text-champagne-gold">Booking Summary</p>
        </div>
        <div className="relative aspect-[16/9] w-full bg-ivory-deep">
          <Image src={imageSrc} alt="Cat's Claw Home Stay" fill sizes="380px" className="object-cover" />
        </div>
        {summaryBody}
      </aside>

      {/* Mobile Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-pure-white border-t border-soft-beige shadow-[0_-10px_30px_-15px_rgba(6,23,46,0.25)]">
        <AnimatePresence>
          {mobileExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden max-h-[65vh] overflow-y-auto border-b border-soft-beige"
            >
              {summaryBody}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setMobileExpanded((e) => !e)}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-4 bg-midnight-navy text-warm-ivory cursor-pointer"
        >
          <div className="text-left">
            <p className="text-[0.68rem] uppercase tracking-[0.16em] text-champagne-gold">
              Total Estimate (Incl. GST)
            </p>
            <p className="type-price text-[1.45rem] leading-tight">
              {formatInr(breakdown.grandTotal)}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[0.76rem] uppercase tracking-[0.14em]">
            {mobileExpanded ? "Hide" : "Summary"}
            {mobileExpanded ? (
              <ChevronDown className="w-4 h-4 text-champagne-gold" />
            ) : (
              <ChevronUp className="w-4 h-4 text-champagne-gold" />
            )}
          </span>
        </button>
      </div>
    </>
  );
}
