"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Info, Printer, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { RESORT_INFO } from "@/data/resort";
import { HOME_STAY_RATES } from "@/data/booking";
import { BookingConfirmationPreview } from "@/types";
import { formatDateLong, formatInr } from "@/lib/utils";

export function BookingConfirmationView() {
  const [preview, setPreview] = useState<BookingConfirmationPreview | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("cascade_island_demo_confirmation");
      if (raw) {
        setPreview(JSON.parse(raw) as BookingConfirmationPreview);
      }
    } catch {
      // ignore
    } finally {
      setLoaded(true);
    }
  }, []);

  if (!loaded) {
    return (
      <div className="editorial-container py-24 text-center text-muted-grey">
        Loading booking summary…
      </div>
    );
  }

  if (!preview) {
    return (
      <div className="editorial-container py-24 text-center max-w-xl mx-auto">
        <p className="type-eyebrow text-gold-muted mb-3">Booking Request Preview</p>
        <h1 className="type-section text-midnight-navy">No Active Booking Found</h1>
        <p className="mt-4 text-[1rem] leading-[1.75] text-muted-grey">
          Select your room, dates, and optional boating or kayaking to generate a full price summary and request reference.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <ButtonLink href="/booking" variant="primary">
            Go to Booking Page
          </ButtonLink>
          <ButtonLink href="/" variant="outline-dark">
            Return Home
          </ButtonLink>
        </div>
      </div>
    );
  }

  const isStay =
    preview.bookingType === "overnight" || preview.bookingType === "entire-resort";

  return (
    <div className="editorial-container py-14 md:py-20 max-w-4xl mx-auto print-clean">
      <div className="text-center mb-10 no-print">
        <CheckCircle2 className="w-11 h-11 text-champagne-gold mx-auto mb-4" strokeWidth={1.5} />
        <p className="type-eyebrow text-gold-muted mb-2">Booking Request Preview</p>
        <h1 className="type-page text-midnight-navy">Your Summary Is Ready</h1>
        <p className="mt-3 text-[1rem] text-muted-grey max-w-xl mx-auto">
          Review every detail below. Advance payment is required to confirm a live stay at Cat&apos;s Claw Home Stay.
        </p>
      </div>

      <div className="mb-8 flex items-start gap-3.5 px-5 py-4 bg-midnight-navy text-warm-ivory border border-champagne-gold/35">
        <Info className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
        <div className="text-[0.92rem] leading-relaxed">
          <strong className="font-semibold text-champagne-gold">Advance Payment Note:</strong>{" "}
          This is a frontend booking request preview — no card has been charged online. Once live reservations are active, advance payment confirms your room and boat timing.
        </div>
      </div>

      <div className="bg-pure-white border border-soft-beige overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-soft-beige">
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto min-h-[240px] bg-ivory-deep">
            <Image
              src={preview.optionImage}
              alt={preview.optionName}
              fill
              sizes="(max-width: 768px) 100vw, 340px"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-7 p-7 sm:p-8 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.74rem] uppercase tracking-[0.16em] text-muted-grey font-semibold">
                  Reference Number
                </p>
                <p className="mt-1 type-price text-[1.9rem] text-midnight-navy">
                  {preview.reference}
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center justify-center gap-2 h-[40px] px-4 border border-soft-beige text-[0.75rem] font-semibold uppercase tracking-[0.14em] leading-none whitespace-nowrap text-midnight-navy hover:border-champagne-gold cursor-pointer shrink-0"
              >
                <Printer className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>Print</span>
              </button>
            </div>
            <div>
              <p className="type-eyebrow text-gold-muted">{preview.optionCategory}</p>
              <h2 className="mt-1 font-serif text-[1.65rem] font-medium text-midnight-navy">
                {preview.optionName}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-7 sm:p-9 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-soft-beige">
          <div className="space-y-3 text-[0.94rem]">
            <p className="type-eyebrow text-gold-muted mb-2">Stay &amp; Activity Schedule</p>
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">Check-in</span>
              <span className="font-semibold text-midnight-navy">
                {formatDateLong(preview.checkIn)} ({HOME_STAY_RATES.checkInTime})
              </span>
            </div>
            {preview.checkOut !== preview.checkIn && (
              <div className="flex justify-between gap-4">
                <span className="text-muted-grey">Check-out</span>
                <span className="font-semibold text-midnight-navy">
                  {formatDateLong(preview.checkOut)} ({HOME_STAY_RATES.checkOutTime})
                </span>
              </div>
            )}
            {isStay && (
              <>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-grey">Rooms / Duration</span>
                  <span className="text-midnight-navy">
                    {preview.rooms} Room{preview.rooms > 1 ? "s" : ""} · {preview.nights} Night
                    {preview.nights > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-grey">Guests</span>
                  <span className="text-midnight-navy text-right">
                    {preview.adults} Adult(s)
                    {preview.childrenAbove5 > 0 ? `, ${preview.childrenAbove5} Child (>5)` : ""}
                    {preview.childrenUnder5 > 0 ? `, ${preview.childrenUnder5} Child (≤5)` : ""}
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="space-y-2 text-[0.94rem]">
            <p className="type-eyebrow text-gold-muted mb-2">Guest Information</p>
            <p className="font-semibold text-midnight-navy">{preview.guest.fullName}</p>
            <p className="text-muted-grey">{preview.guest.email}</p>
            <p className="text-muted-grey">
              {preview.guest.mobile} · {preview.guest.city ? `${preview.guest.city}, ` : ""}
              {preview.guest.country}
            </p>
            <p className="pt-1 text-charcoal">
              ID to carry: <strong>{preview.guest.idType}</strong>
            </p>
            {preview.guest.arrivalWindow && (
              <p className="text-muted-grey">Arrival: {preview.guest.arrivalWindow}</p>
            )}
            {preview.guest.specialRequests && (
              <p className="pt-1 italic text-muted-grey">“{preview.guest.specialRequests}”</p>
            )}
          </div>
        </div>

        {/* Itemized Price Breakdown */}
        <div className="p-7 sm:p-9 space-y-2.5 text-[0.95rem]">
          <p className="type-eyebrow text-gold-muted mb-3">Itemized Price Summary</p>

          {preview.roomSubtotal > 0 && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">
                Room Tariff ({preview.rooms} × ₹2,500 × {preview.nights} night
                {preview.nights > 1 ? "s" : ""})
              </span>
              <span className="type-price text-midnight-navy">{formatInr(preview.roomSubtotal)}</span>
            </div>
          )}
          {preview.extraPersonSubtotal > 0 && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">Extra Person Charges (₹600/night)</span>
              <span className="type-price text-midnight-navy">
                {formatInr(preview.extraPersonSubtotal)}
              </span>
            </div>
          )}
          {preview.extraBedSubtotal > 0 && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">
                Extra Bed ({preview.extraBeds} × ₹600 × {preview.nights} night)
              </span>
              <span className="type-price text-midnight-navy">
                {formatInr(preview.extraBedSubtotal)}
              </span>
            </div>
          )}
          {preview.childrenAbove5Subtotal > 0 && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">
                Children Above 5 yrs ({preview.childrenAbove5} × ₹600 × {preview.nights} night)
              </span>
              <span className="type-price text-midnight-navy">
                {formatInr(preview.childrenAbove5Subtotal)}
              </span>
            </div>
          )}
          {preview.includeBoating && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">
                Boating (₹500 min
                {preview.boatingExtraPeople > 0 ? ` + ${preview.boatingExtraPeople} × ₹100` : ""})
              </span>
              <span className="type-price text-midnight-navy">
                {formatInr(preview.boatingSubtotal)}
              </span>
            </div>
          )}
          {preview.kayakingGuests > 0 && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-grey">
                Kayaking ({preview.kayakingGuests} × ₹200)
              </span>
              <span className="type-price text-midnight-navy">
                {formatInr(preview.kayakingSubtotal)}
              </span>
            </div>
          )}
          <div className="flex justify-between gap-4 pt-2 border-t border-soft-beige">
            <span className="text-muted-grey">Total GST (12% on rooms &amp; boating)</span>
            <span className="type-price text-midnight-navy">{formatInr(preview.totalGst)}</span>
          </div>

          <div className="pt-4 mt-2 border-t border-midnight-navy/20 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
            <div>
              <span className="block text-[0.8rem] uppercase tracking-[0.14em] font-bold text-midnight-navy">
                Grand Total (Incl. GST)
              </span>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[0.84rem] text-muted-grey">
                <ShieldCheck className="w-4 h-4 text-forest-green shrink-0" />
                <span>Free cancellation 48 hrs before check-in (No festival-season cancellation).</span>
              </p>
            </div>
            <p className="type-price text-[2.2rem] text-midnight-navy leading-none">
              {formatInr(preview.total)}
            </p>
          </div>
        </div>

        <div className="px-7 sm:px-9 py-5 bg-ivory-deep/75 border-t border-soft-beige text-[0.88rem] text-charcoal space-y-1">
          <p className="font-semibold text-midnight-navy">Check-in Reminders</p>
          <p>
            • Please carry your original {preview.guest.idType} (Aadhaar or Passport required for check-in).
          </p>
          <p>• No pets allowed · No outside alcohol or outside food (on-site restaurant available).</p>
          <p>• Contact: {RESORT_INFO.phonePlaceholder} · {RESORT_INFO.emailPlaceholder}</p>
        </div>
      </div>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 no-print">
        <ButtonLink href="/" variant="primary" className="w-full sm:w-auto">
          Return to Homepage
        </ButtonLink>
        <ButtonLink href="/booking" variant="outline-dark" className="w-full sm:w-auto">
          Make Another Booking
        </ButtonLink>
      </div>
    </div>
  );
}
