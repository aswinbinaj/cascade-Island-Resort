import { ButtonLink } from "@/components/ui/Button";
import { Accommodation } from "@/types";
import { formatInr } from "@/lib/utils";
import { Clock, Maximize2, ShieldCheck, Users } from "lucide-react";

export function StayDetailStickyBar({ accommodation }: { accommodation: Accommodation }) {
  const isFull = accommodation.slug === "full-home-stay";

  return (
    <>
      {/* Desktop Sticky Reservation Card */}
      <aside className="hidden lg:block sticky top-28 bg-pure-white border border-soft-beige p-7">
        <p className="type-eyebrow text-gold-muted">Room Tariff</p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="type-price text-[2.2rem] text-midnight-navy leading-none">
            {formatInr(accommodation.samplePricePerNight)}
          </span>
          <span className="text-[0.88rem] text-muted-grey">/ night + GST</span>
        </div>
        <p className="mt-2 text-[0.85rem] text-muted-grey">
          Extra person / extra bed: ₹600 · Child above 5 yrs: ₹600
        </p>

        <div className="my-6 hairline" />

        <div className="space-y-3.5 text-[0.92rem] text-charcoal">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-muted-grey">
              <Users className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
              Standard Guests
            </span>
            <span className="font-semibold text-midnight-navy">
              {isFull ? "6 guests (3 rooms)" : "2 guests / room"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-muted-grey">
              <Maximize2 className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
              Room Size
            </span>
            <span className="font-semibold text-midnight-navy">
              {isFull ? "3 × 12 × 12 ft" : "12 × 12 ft (144 sq ft)"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-muted-grey">
              <Clock className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
              Check-in / Out
            </span>
            <span className="font-semibold text-midnight-navy">
              {accommodation.checkInTime} / {accommodation.checkOutTime}
            </span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-warm-ivory border border-soft-beige text-[0.84rem] leading-relaxed text-charcoal space-y-1.5">
          <p className="inline-flex items-center gap-1.5 font-semibold text-midnight-navy">
            <ShieldCheck className="w-4 h-4 text-forest-green" />
            Key Rules
          </p>
          <p>48 hrs free cancellation (No festival cancel).</p>
          <p>Aadhaar or Passport required. No pets. No outside food or alcohol.</p>
          <p className="font-semibold text-midnight-navy">Advance payment required.</p>
        </div>

        <div className="mt-7 space-y-3">
          <ButtonLink
            href={`/booking?type=${isFull ? "entire-resort" : "overnight"}`}
            variant="primary"
            className="w-full"
          >
            Book Now
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-dark" className="w-full">
            Contact Us
          </ButtonLink>
        </div>
      </aside>

      {/* Mobile Fixed Bottom CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-warm-ivory/98 backdrop-blur-md border-t border-soft-beige px-5 py-3.5 flex items-center justify-between gap-4">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.14em] text-muted-grey font-semibold">
            Per Night + GST
          </p>
          <p className="type-price text-[1.4rem] text-midnight-navy leading-none">
            {formatInr(accommodation.samplePricePerNight)}
          </p>
        </div>
        <ButtonLink
          href={`/booking?type=${isFull ? "entire-resort" : "overnight"}`}
          variant="primary"
          className="px-6 py-3"
        >
          Book Now
        </ButtonLink>
      </div>
    </>
  );
}
