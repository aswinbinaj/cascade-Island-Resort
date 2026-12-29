"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CustomDatePicker } from "@/components/booking/CustomDatePicker";
import { GuestSelector } from "@/components/booking/GuestSelector";
import { useBookingSelection } from "@/hooks/useBookingState";
import { addDays, toIsoDate } from "@/lib/utils";

export function AvailabilityBar() {
  const router = useRouter();
  const { selection, updateSelection } = useBookingSelection();
  const todayIso = toIsoDate(new Date());

  const handleCheckAvailability = () => {
    const params = new URLSearchParams({
      type: selection.bookingType,
      checkIn: selection.checkIn,
      checkOut: selection.checkOut,
      adults: String(selection.adults),
      children: String(selection.children),
      rooms: String(selection.rooms),
    });
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <section
      id="availability"
      aria-label="Check resort availability"
      className="relative z-20 pt-6 pb-2 lg:pt-0 lg:pb-0 lg:-mt-14 px-4 sm:px-6 lg:px-10 bg-warm-ivory lg:bg-transparent scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto bg-pure-white border border-soft-beige shadow-[0_24px_60px_-30px_rgba(6,23,46,0.2)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-stretch">
          {/* Check-in */}
          <div className="lg:col-span-3 p-3.5 md:px-6 md:py-5 border-b md:border-r lg:border-b-0 border-soft-beige">
            <CustomDatePicker
              label="Check-in"
              value={selection.checkIn}
              minDate={todayIso}
              onChange={(date) =>
                updateSelection({
                  checkIn: date,
                  checkOut: selection.checkOut <= date ? addDays(date, 2) : selection.checkOut,
                })
              }
            />
          </div>

          {/* Check-out */}
          <div className="lg:col-span-3 p-3.5 md:px-6 md:py-5 border-b lg:border-r lg:border-b-0 border-soft-beige">
            <CustomDatePicker
              label="Check-out"
              value={selection.checkOut}
              minDate={addDays(selection.checkIn, 1)}
              onChange={(date) => updateSelection({ checkOut: date })}
            />
          </div>

          {/* Guests & Rooms */}
          <div className="lg:col-span-3 p-3.5 md:px-6 md:py-5 border-b md:border-b-0 md:border-r border-soft-beige">
            <GuestSelector
              adults={selection.adults}
              childrenCount={selection.children}
              rooms={selection.rooms}
              onChange={(next) => updateSelection(next)}
            />
          </div>

          {/* Action */}
          <div className="lg:col-span-3 p-4 md:p-5 flex items-center">
            <button
              type="button"
              onClick={handleCheckAvailability}
              className="w-full h-full min-h-[52px] px-6 bg-midnight-navy text-warm-ivory hover:bg-navy-soft transition-colors flex items-center justify-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] cursor-pointer"
            >
              Check Availability
              <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
