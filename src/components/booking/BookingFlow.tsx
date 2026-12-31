"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Clock,
  Compass,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Sun,
  Waves,
  Wifi,
  Wind,
  Utensils,
} from "lucide-react";
import { BOOKING_TYPES, RESORT_INFO } from "@/data/resort";
import {
  BOOKING_TIMELINE,
  GUEST_ID_TYPES,
  GUEST_PREFERENCE_OPTIONS,
  HOME_STAY_RATES,
  RESORT_RULES,
} from "@/data/booking";
import { useBookingSelection } from "@/hooks/useBookingState";
import { calculateHomeStayPrice } from "@/lib/pricing";
import { guestDetailsSchema, GuestDetailsInput } from "@/lib/validation";
import { CustomDatePicker } from "./CustomDatePicker";
import { BookingSummary } from "./BookingSummary";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { EditorialImage } from "@/components/ui/EditorialImage";
import {
  addDays,
  cn,
  diffNights,
  formatDateLong,
  formatInr,
  generateDemoReference,
  toIsoDate,
} from "@/lib/utils";
import { BookingConfirmationPreview, BookingTypeId } from "@/types";

const STEPS = [
  { num: 1, label: "Booking Type" },
  { num: 2, label: "Dates & Rooms" },
  { num: 3, label: "Activities" },
  { num: 4, label: "Guest & ID" },
  { num: 5, label: "Review & Book" },
];

const COUNTRIES = [
  "India",
  "United Kingdom",
  "United States",
  "United Arab Emirates",
  "Singapore",
  "Australia",
  "Other",
];

// Shared consistent button & row alignment classes across all 5 booking steps
const STEP_NAV_ROW =
  "flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3";
const BTN_BASE =
  "inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] leading-none whitespace-nowrap transition-colors cursor-pointer w-full sm:w-auto";
const BTN_BACK = `${BTN_BASE} border border-soft-beige bg-pure-white text-midnight-navy hover:border-midnight-navy`;
const BTN_PRIMARY = `${BTN_BASE} border border-midnight-navy bg-midnight-navy text-warm-ivory hover:bg-navy-soft`;
const BTN_GOLD = `${BTN_BASE} border border-champagne-gold bg-champagne-gold text-midnight-navy hover:bg-[#d1ae69]`;

function MiniCounter({
  label,
  hint,
  value,
  min = 0,
  max = 12,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 border border-soft-beige bg-pure-white">
      <div>
        <p className="font-semibold text-[0.98rem] text-midnight-navy">{label}</p>
        <p className="text-[0.84rem] text-muted-grey">{hint}</p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="w-9 h-9 flex items-center justify-center border border-soft-beige text-midnight-navy hover:border-midnight-navy disabled:opacity-35 cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-6 text-center type-price text-[1.15rem] text-midnight-navy">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="w-9 h-9 flex items-center justify-center border border-soft-beige text-midnight-navy hover:border-midnight-navy disabled:opacity-35 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function BookingFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selection, updateSelection, hydrated } = useBookingSelection();

  const [step, setStep] = useState<number>(1);
  const [guestDraft, setGuestDraft] = useState<GuestDetailsInput | null>(null);
  const [reviewAccepted, setReviewAccepted] = useState(false);
  const [policyError, setPolicyError] = useState<string | null>(null);

  const todayIso = useMemo(() => toIsoDate(new Date()), []);

  useEffect(() => {
    if (!hydrated) return;
    const typeParam = searchParams.get("type") as BookingTypeId | null;
    const checkInParam = searchParams.get("checkIn");
    const checkOutParam = searchParams.get("checkOut");
    const adultsParam = searchParams.get("adults");
    const childrenParam = searchParams.get("children");
    const roomsParam = searchParams.get("rooms");

    const patch: Partial<typeof selection> = {};
    if (typeParam && BOOKING_TYPES.some((t) => t.id === typeParam && t.enabled)) {
      patch.bookingType = typeParam;
      if (typeParam === "entire-resort") patch.rooms = 3;
      if (typeParam === "day-visit") {
        patch.includeBoating = true;
      }
    }
    if (checkInParam && checkInParam >= todayIso) patch.checkIn = checkInParam;
    if (checkOutParam) patch.checkOut = checkOutParam;
    if (adultsParam && !Number.isNaN(Number(adultsParam))) {
      patch.adults = Math.max(1, Math.min(12, Number(adultsParam)));
    }
    if (childrenParam && !Number.isNaN(Number(childrenParam))) {
      patch.children = Math.max(0, Math.min(6, Number(childrenParam)));
    }
    if (roomsParam && !Number.isNaN(Number(roomsParam))) {
      patch.rooms = Math.max(1, Math.min(3, Number(roomsParam)));
    }

    if (Object.keys(patch).length > 0) {
      updateSelection(patch);
      if (typeParam === "day-visit") setStep(3);
      else if (checkInParam && checkOutParam) setStep(2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const bookingTypeMeta = BOOKING_TYPES.find((t) => t.id === selection.bookingType);
  const isStay =
    selection.bookingType === "overnight" || selection.bookingType === "entire-resort";
  const nights = bookingTypeMeta?.multiNight
    ? Math.max(1, diffNights(selection.checkIn, selection.checkOut))
    : 1;

  const breakdown = useMemo(
    () =>
      calculateHomeStayPrice({
        bookingType: selection.bookingType,
        nights,
        rooms: selection.rooms,
        adults: selection.adults,
        childrenAbove5: selection.childrenAbove5,
        extraBeds: selection.extraBeds,
        includeBoating: selection.includeBoating,
        boatingExtraPeople: selection.boatingExtraPeople,
        kayakingGuests: selection.kayakingGuests,
      }),
    [selection, nights]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GuestDetailsInput>({
    resolver: zodResolver(guestDetailsSchema),
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      country: "India",
      city: "",
      idType: "Aadhaar Card",
      arrivalWindow: GUEST_PREFERENCE_OPTIONS.arrivalWindows[0],
      dietaryPreference: GUEST_PREFERENCE_OPTIONS.dietary[0],
      specialRequests: "",
      policyAccepted: true,
    },
  });

  const goToStep = (target: number) => {
    setStep(target);
    window.scrollTo({ top: 150, behavior: "smooth" });
  };

  const onGuestSubmit = (values: GuestDetailsInput) => {
    setGuestDraft(values);
    setReviewAccepted(false);
    setPolicyError(null);
    goToStep(5);
  };

  const handleConfirmPreview = () => {
    if (!guestDraft) return;
    if (!reviewAccepted) {
      setPolicyError(
        "Please accept the resort rules, cancellation policy, and advance payment notice to continue."
      );
      return;
    }

    const optionName =
      selection.bookingType === "entire-resort"
        ? "Full Home Stay — All 3 King Size Rooms"
        : selection.bookingType === "day-visit"
          ? "Boating & Kayaking Activity Booking"
          : selection.bookingType === "private-event"
            ? "Custom Group / Special Stay Enquiry"
            : `Cat's Claw Home Stay — ${breakdown.rooms} King Size ${breakdown.rooms === 1 ? "Room" : "Rooms"}`;

    const preview: BookingConfirmationPreview = {
      reference: generateDemoReference(),
      createdAt: new Date().toISOString(),
      bookingType: selection.bookingType,
      checkIn: selection.checkIn,
      checkOut: bookingTypeMeta?.multiNight ? selection.checkOut : selection.checkIn,
      nights,
      adults: selection.adults,
      childrenUnder5: selection.children,
      childrenAbove5: selection.childrenAbove5,
      rooms: breakdown.rooms,
      extraBeds: selection.extraBeds,
      optionName,
      optionCategory: "Cat's Claw Home Stay",
      optionImage:
        selection.bookingType === "entire-resort"
          ? "/images/rooms/room-grey-spacious.jpg"
          : selection.bookingType === "day-visit"
            ? "/images/property/fishing-net-dusk.jpg"
            : "/images/rooms/room-blue-king-ac.jpg",
      includeBoating: selection.includeBoating,
      boatingExtraPeople: selection.boatingExtraPeople,
      kayakingGuests: selection.kayakingGuests,
      roomSubtotal: breakdown.roomSubtotal,
      extraPersonSubtotal: breakdown.extraPersonSubtotal,
      extraBedSubtotal: breakdown.extraBedSubtotal,
      childrenAbove5Subtotal: breakdown.childrenAbove5Subtotal,
      stayGst: breakdown.stayGst,
      boatingSubtotal: breakdown.boatingSubtotal,
      boatingGst: breakdown.boatingGst,
      kayakingSubtotal: breakdown.kayakingSubtotal,
      totalBeforeGst: breakdown.totalBeforeGst,
      totalGst: breakdown.totalGst,
      total: breakdown.grandTotal,
      guest: {
        fullName: guestDraft.fullName,
        email: guestDraft.email,
        mobile: guestDraft.mobile,
        country: guestDraft.country,
        city: guestDraft.city,
        idType: guestDraft.idType,
        arrivalWindow: guestDraft.arrivalWindow,
        dietaryPreference: guestDraft.dietaryPreference,
        specialRequests: guestDraft.specialRequests,
      },
    };

    try {
      window.sessionStorage.setItem(
        "cascade_island_demo_confirmation",
        JSON.stringify(preview)
      );
    } catch {
      // ignore
    }

    router.push("/booking/confirmation");
  };

  const renderIcon = (name: "bed" | "island" | "sun" | "sparkles") => {
    if (name === "bed") return <BedDouble className="w-5 h-5 text-champagne-gold" strokeWidth={1.6} />;
    if (name === "island") return <Compass className="w-5 h-5 text-champagne-gold" strokeWidth={1.6} />;
    if (name === "sun") return <Sun className="w-5 h-5 text-champagne-gold" strokeWidth={1.6} />;
    return <Sparkles className="w-5 h-5 text-champagne-gold" strokeWidth={1.6} />;
  };

  return (
    <div className="editorial-container py-10 md:py-16 pb-28 lg:pb-20">
      <DemoNotice
        className="mb-8"
        message="Official room, extra guest, extra bed, child (>5 yrs), boating, and kayaking rates are applied below. This frontend generates a booking request preview; advance payment is collected once a live gateway is connected."
      />

      {/* Step Indicator */}
      <nav aria-label="Booking progress" className="mb-10 overflow-x-auto no-scrollbar pb-2">
        <ol className="flex items-center justify-between min-w-[580px] gap-2">
          {STEPS.map((s, idx) => {
            const done = step > s.num;
            const current = step === s.num;
            return (
              <li key={s.num} className="flex items-center flex-1 last:flex-none">
                <button
                  type="button"
                  disabled={s.num > step}
                  onClick={() => s.num < step && goToStep(s.num)}
                  className={cn(
                    "flex items-center gap-2.5 text-left shrink-0",
                    s.num < step ? "cursor-pointer" : "cursor-default"
                  )}
                >
                  <span
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-[0.82rem] font-semibold border transition-colors",
                      current
                        ? "bg-midnight-navy border-midnight-navy text-warm-ivory"
                        : done
                          ? "bg-champagne-gold border-champagne-gold text-midnight-navy"
                          : "border-soft-beige text-muted-grey bg-pure-white"
                    )}
                  >
                    {done ? <Check className="w-4 h-4" strokeWidth={2.2} /> : s.num}
                  </span>
                  <span
                    className={cn(
                      "text-[0.78rem] uppercase tracking-[0.12em] whitespace-nowrap",
                      current
                        ? "text-midnight-navy font-bold"
                        : done
                          ? "text-midnight-navy/85 font-semibold"
                          : "text-muted-grey"
                    )}
                  >
                    {s.label}
                  </span>
                </button>
                {idx < STEPS.length - 1 && (
                  <span
                    className={cn(
                      "h-px flex-1 mx-3",
                      done ? "bg-champagne-gold" : "bg-soft-beige"
                    )}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {/* STEP 1: Choose Booking Type */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div>
                  <p className="type-eyebrow text-gold-muted mb-2">Step 01 of 05</p>
                  <h2 className="type-subheading text-midnight-navy">
                    What would you like to book?
                  </h2>
                  <p className="mt-2 text-[0.98rem] text-muted-grey">
                    Cat&apos;s Claw Home Stay offers <strong>3 well-maintained King Size AC rooms</strong> (12 × 12 ft) with Wi-Fi, restaurant, boating, and kayaking.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {BOOKING_TYPES.filter((t) => t.enabled).map((option) => {
                    const active = selection.bookingType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          updateSelection({
                            bookingType: option.id,
                            rooms: option.id === "entire-resort" ? 3 : Math.min(selection.rooms, 3),
                            includeBoating: option.id === "day-visit" ? true : selection.includeBoating,
                          });
                        }}
                        className={cn(
                          "text-left p-6 sm:p-7 border transition-all cursor-pointer flex flex-col justify-between gap-4",
                          active
                            ? "bg-midnight-navy text-warm-ivory border-midnight-navy shadow-[0_18px_40px_-24px_rgba(6,23,46,0.45)]"
                            : "bg-pure-white text-midnight-navy border-soft-beige hover:border-champagne-gold"
                        )}
                      >
                        <div className="flex items-start justify-between gap-4">
                          {renderIcon(option.iconName)}
                          <span
                            className={cn(
                              "w-5 h-5 rounded-full border flex items-center justify-center",
                              active
                                ? "border-champagne-gold bg-champagne-gold text-midnight-navy"
                                : "border-soft-beige"
                            )}
                          >
                            {active && <Check className="w-3 h-3" strokeWidth={2.4} />}
                          </span>
                        </div>
                        <div>
                          <p
                            className={cn(
                              "text-[0.74rem] uppercase tracking-[0.15em] font-semibold",
                              active ? "text-champagne-gold" : "text-gold-muted"
                            )}
                          >
                            {option.subtitle}
                          </p>
                          <h3 className="mt-1.5 font-serif text-[1.5rem] font-medium leading-snug">
                            {option.title}
                          </h3>
                          <p
                            className={cn(
                              "mt-2 text-[0.94rem] leading-[1.68]",
                              active ? "text-warm-ivory/85" : "text-muted-grey"
                            )}
                          >
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Included Amenities Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-pure-white border border-soft-beige p-4 text-[0.9rem] text-charcoal">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Wind className="w-4 h-4 text-champagne-gold shrink-0" /> AC Rooms
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Wifi className="w-4 h-4 text-champagne-gold shrink-0" /> Free Wi-Fi
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Utensils className="w-4 h-4 text-champagne-gold shrink-0" /> Restaurant
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Waves className="w-4 h-4 text-champagne-gold shrink-0" /> Boating &amp; Kayak
                  </span>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className={BTN_PRIMARY}
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4 text-champagne-gold shrink-0" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Dates, Rooms & Exact Guest Charges */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                <div>
                  <p className="type-eyebrow text-gold-muted mb-2">Step 02 of 05</p>
                  <h2 className="type-subheading text-midnight-navy">
                    Dates, Rooms &amp; Guest Details
                  </h2>
                  <p className="mt-2 text-[0.98rem] text-muted-grey">
                    No minimum or maximum stay duration. Check-in is <strong>2:00 PM</strong> and check-out is <strong>12:00 PM</strong>.
                  </p>
                </div>

                <div className="bg-pure-white border border-soft-beige p-6 sm:p-7 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <CustomDatePicker
                      variant="panel"
                      label={bookingTypeMeta?.multiNight ? "Check-in Date (2:00 PM)" : "Preferred Date"}
                      value={selection.checkIn}
                      minDate={todayIso}
                      onChange={(date) =>
                        updateSelection({
                          checkIn: date,
                          checkOut:
                            selection.checkOut <= date ? addDays(date, 1) : selection.checkOut,
                        })
                      }
                    />
                    {bookingTypeMeta?.multiNight && (
                      <CustomDatePicker
                        variant="panel"
                        label="Check-out Date (12:00 PM)"
                        value={selection.checkOut}
                        minDate={addDays(selection.checkIn, 1)}
                        onChange={(date) => updateSelection({ checkOut: date })}
                      />
                    )}
                  </div>

                  {isStay && (
                    <div className="space-y-4">
                      {selection.bookingType === "overnight" && (
                        <div>
                          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-midnight-navy mb-2.5">
                            Number of Rooms (3 Rooms Total at Cat&apos;s Claw Home Stay)
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {[1, 2, 3].map((count) => (
                              <button
                                key={count}
                                type="button"
                                onClick={() => updateSelection({ rooms: count })}
                                className={cn(
                                  "flex items-center justify-between gap-3 sm:flex-col sm:items-start sm:justify-center min-h-[60px] sm:min-h-[88px] px-5 py-3.5 border text-left transition-colors cursor-pointer whitespace-nowrap",
                                  selection.rooms === count
                                    ? "bg-midnight-navy text-warm-ivory border-midnight-navy"
                                    : "bg-warm-ivory/60 text-midnight-navy border-soft-beige hover:border-champagne-gold"
                                )}
                              >
                                <span className="font-serif text-[1.25rem] font-medium leading-none">
                                  {count} {count === 1 ? "Room" : "Rooms"}
                                </span>
                                <span
                                  className={cn(
                                    "text-[0.84rem] leading-none type-price sm:mt-2",
                                    selection.rooms === count
                                      ? "text-champagne-gold"
                                      : "text-muted-grey"
                                  )}
                                >
                                  {formatInr(count * HOME_STAY_RATES.roomPricePerNight)} / nt + GST
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                        <MiniCounter
                          label="Adults"
                          hint={`${breakdown.standardIncludedAdults} included · Extra adult: ₹600/night`}
                          value={selection.adults}
                          min={1}
                          max={12}
                          onChange={(v) => updateSelection({ adults: v })}
                        />
                        <MiniCounter
                          label="Extra Beds"
                          hint="₹600 per bed / night"
                          value={selection.extraBeds}
                          min={0}
                          max={breakdown.rooms}
                          onChange={(v) => updateSelection({ extraBeds: v })}
                        />
                        <MiniCounter
                          label="Children Above 5 Years"
                          hint="₹600 per child / night"
                          value={selection.childrenAbove5}
                          min={0}
                          max={6}
                          onChange={(v) => updateSelection({ childrenAbove5: v })}
                        />
                        <MiniCounter
                          label="Children 5 Years & Under"
                          hint="Complimentary (Free)"
                          value={selection.children}
                          min={0}
                          max={6}
                          onChange={(v) => updateSelection({ children: v })}
                        />
                      </div>
                    </div>
                  )}

                  {/* Room Snapshot Card */}
                  {isStay && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 bg-warm-ivory/80 border border-soft-beige overflow-hidden">
                      <div className="sm:col-span-4">
                        <EditorialImage
                          src="/images/rooms/room-blue-king-ac.jpg"
                          alt="Cat's Claw Home Stay King Size 12x12 ft AC room"
                          aspectClass="aspect-[3/4] sm:aspect-auto sm:h-full"
                        />
                      </div>
                      <div className="sm:col-span-8 p-5 text-[0.92rem] space-y-2">
                        <p className="font-serif text-[1.25rem] font-medium text-midnight-navy">
                          Cat&apos;s Claw Home Stay — King Size Room
                        </p>
                        <p className="text-muted-grey">
                          Room size: <strong className="text-charcoal">12 × 12 ft (144 sq ft)</strong> · Well-maintained AC room with Wi-Fi and on-site restaurant access.
                        </p>
                        <p className="text-muted-grey">
                          Standard capacity: <strong className="text-charcoal">2 people per room</strong>. Extra person or bed charged clearly at <strong className="text-charcoal">₹600 / night</strong>.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className={STEP_NAV_ROW}>
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className={BTN_BACK}
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className={BTN_PRIMARY}
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4 text-champagne-gold shrink-0" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Boating & Kayaking */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                <div>
                  <p className="type-eyebrow text-gold-muted mb-2">Step 03 of 05 · Optional Activities</p>
                  <h2 className="type-subheading text-midnight-navy">
                    Add Boating &amp; Kayaking
                  </h2>
                  <p className="mt-2 text-[0.98rem] text-muted-grey">
                    Include backwater water activities directly in your booking estimate, or skip ahead if you prefer to decide on arrival.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Boating Card */}
                  <div
                    className={cn(
                      "grid grid-cols-1 md:grid-cols-12 bg-pure-white border overflow-hidden transition-colors",
                      selection.includeBoating
                        ? "border-champagne-gold ring-1 ring-champagne-gold/35"
                        : "border-soft-beige"
                    )}
                  >
                    <div className="md:col-span-5">
                      <EditorialImage
                        src="/images/property/fishing-net-dusk.jpg"
                        alt="Traditional fishing net and calm backwater boating at Cascade Island"
                        aspectClass="aspect-[16/10] md:aspect-auto md:h-full"
                      />
                    </div>
                    <div className="md:col-span-7 p-6 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="type-eyebrow text-gold-muted">Water Activity</p>
                          <h3 className="mt-1 font-serif text-[1.5rem] font-medium text-midnight-navy">
                            Backwater Boating
                          </h3>
                          <p className="mt-1.5 text-[0.94rem] text-muted-grey">
                            Minimum charge <strong className="text-midnight-navy">₹500 + GST</strong>. Additional guests are <strong className="text-midnight-navy">₹100 + GST</strong> per extra person.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelection({
                              includeBoating: !selection.includeBoating,
                              boatingExtraPeople: !selection.includeBoating
                                ? selection.boatingExtraPeople
                                : 0,
                            })
                          }
                          className={cn(
                            "inline-flex items-center justify-center min-h-[42px] px-5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] leading-none whitespace-nowrap border shrink-0 cursor-pointer transition-colors",
                            selection.includeBoating
                              ? "bg-forest-green text-warm-ivory border-forest-green"
                              : "border-midnight-navy text-midnight-navy hover:bg-midnight-navy hover:text-warm-ivory"
                          )}
                        >
                          {selection.includeBoating ? "Added" : "Add"}
                        </button>
                      </div>

                      {selection.includeBoating && (
                        <div className="pt-3 border-t border-soft-beige">
                          <MiniCounter
                            label="Extra Persons for Boating"
                            hint="₹100 + GST per extra person"
                            value={selection.boatingExtraPeople}
                            min={0}
                            max={12}
                            onChange={(v) => updateSelection({ boatingExtraPeople: v })}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Kayaking Card */}
                  <div
                    className={cn(
                      "grid grid-cols-1 md:grid-cols-12 bg-pure-white border overflow-hidden transition-colors",
                      selection.kayakingGuests > 0
                        ? "border-champagne-gold ring-1 ring-champagne-gold/35"
                        : "border-soft-beige"
                    )}
                  >
                    <div className="md:col-span-5">
                      <EditorialImage
                        src="/images/property/kayaks-shore.jpg"
                        alt="Kayaks beside shaded mangroves at Cascade Island"
                        aspectClass="aspect-[16/10] md:aspect-auto md:h-full"
                      />
                    </div>
                    <div className="md:col-span-7 p-6 space-y-4">
                      <div>
                        <p className="type-eyebrow text-gold-muted">Water Activity</p>
                        <h3 className="mt-1 font-serif text-[1.5rem] font-medium text-midnight-navy">
                          Kayaking
                        </h3>
                        <p className="mt-1.5 text-[0.94rem] text-muted-grey">
                          Flat rate of <strong className="text-midnight-navy">₹200 per person</strong>. Choose how many guests would like to kayak.
                        </p>
                      </div>
                      <MiniCounter
                        label="Number of Kayaking Guests"
                        hint="₹200 per person"
                        value={selection.kayakingGuests}
                        min={0}
                        max={12}
                        onChange={(v) => updateSelection({ kayakingGuests: v })}
                      />
                    </div>
                  </div>
                </div>

                <div className={STEP_NAV_ROW}>
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className={BTN_BACK}
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(4)}
                    className={BTN_PRIMARY}
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4 text-champagne-gold shrink-0" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Guest Details & Mandatory ID Type */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                <div>
                  <p className="type-eyebrow text-gold-muted mb-2">Step 04 of 05</p>
                  <h2 className="type-subheading text-midnight-navy">
                    Guest Contact &amp; ID Details
                  </h2>
                  <p className="mt-2 text-[0.98rem] text-muted-grey">
                    A valid <strong>Aadhaar Card</strong> or <strong>Passport</strong> is required at check-in. Information entered here is kept only in your browser session for the booking preview.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit(onGuestSubmit)}
                  noValidate
                  className="bg-pure-white border border-soft-beige p-6 sm:p-8 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="e.g. Arun Kumar"
                        {...register("fullName")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.98rem] focus:outline-none focus:border-champagne-gold"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-[0.82rem] text-[#9b3d2b]">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="mobile" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="mobile"
                        type="tel"
                        placeholder="+91 98000 00000"
                        {...register("mobile")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.98rem] focus:outline-none focus:border-champagne-gold"
                      />
                      {errors.mobile && (
                        <p role="alert" className="mt-1.5 text-[0.82rem] text-[#9b3d2b]">
                          {errors.mobile.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        {...register("email")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.98rem] focus:outline-none focus:border-champagne-gold"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-[0.82rem] text-[#9b3d2b]">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="idType" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        ID Proof to Carry at Check-in *
                      </label>
                      <select
                        id="idType"
                        {...register("idType")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.98rem] focus:outline-none focus:border-champagne-gold"
                      >
                        {GUEST_ID_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        City / State
                      </label>
                      <input
                        id="city"
                        type="text"
                        placeholder="e.g. Kochi, Kerala"
                        {...register("city")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.98rem] focus:outline-none focus:border-champagne-gold"
                      />
                    </div>

                    <div>
                      <label htmlFor="country" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        Country *
                      </label>
                      <select
                        id="country"
                        {...register("country")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.98rem] focus:outline-none focus:border-champagne-gold"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="arrivalWindow" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        Expected Arrival Time
                      </label>
                      <select
                        id="arrivalWindow"
                        {...register("arrivalWindow")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.95rem] focus:outline-none focus:border-champagne-gold"
                      >
                        {GUEST_PREFERENCE_OPTIONS.arrivalWindows.map((w) => (
                          <option key={w} value={w}>
                            {w}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="dietaryPreference" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                        Restaurant Preference
                      </label>
                      <select
                        id="dietaryPreference"
                        {...register("dietaryPreference")}
                        className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.95rem] focus:outline-none focus:border-champagne-gold"
                      >
                        {GUEST_PREFERENCE_OPTIONS.dietary.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="specialRequests" className="block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-midnight-navy mb-2">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="specialRequests"
                      rows={3}
                      placeholder="Boating time preference, restaurant requests, or arrival notes…"
                      {...register("specialRequests")}
                      className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.95rem] focus:outline-none focus:border-champagne-gold resize-none"
                    />
                  </div>

                  <div className={cn("pt-4 border-t border-soft-beige", STEP_NAV_ROW)}>
                    <button
                      type="button"
                      onClick={() => goToStep(3)}
                      className={BTN_BACK}
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className={BTN_PRIMARY}
                    >
                      <span>Review Booking</span>
                      <ArrowRight className="w-4 h-4 text-champagne-gold shrink-0" />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 5: Review Rules, Policies & Final Preview */}
            {step === 5 && guestDraft && (
              <motion.div
                key="step-5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                <div>
                  <p className="type-eyebrow text-gold-muted mb-2">Step 05 of 05</p>
                  <h2 className="type-subheading text-midnight-navy">
                    Review Booking &amp; Resort Rules
                  </h2>
                  <p className="mt-2 text-[0.98rem] text-muted-grey">
                    Confirm your stay summary and acknowledge our house rules to generate your booking request reference.
                  </p>
                </div>

                <div className="bg-pure-white border border-soft-beige p-6 sm:p-8 space-y-7">
                  {/* Summary header */}
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-soft-beige">
                    <div>
                      <p className="type-eyebrow text-gold-muted">Selected Booking</p>
                      <h3 className="mt-1 font-serif text-[1.6rem] font-medium text-midnight-navy">
                        {bookingTypeMeta?.title}
                      </h3>
                      <p className="mt-1 text-[0.95rem] text-muted-grey">
                        {formatDateLong(selection.checkIn)}
                        {bookingTypeMeta?.multiNight
                          ? ` — ${formatDateLong(selection.checkOut)} (${nights} night${nights === 1 ? "" : "s"})`
                          : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-gold-muted hover:text-midnight-navy underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  {/* Guest Summary */}
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-soft-beige">
                    <div className="space-y-1 text-[0.95rem]">
                      <p className="type-eyebrow text-gold-muted mb-2">Guest &amp; ID</p>
                      <p className="font-semibold text-midnight-navy">{guestDraft.fullName}</p>
                      <p className="text-muted-grey">
                        {guestDraft.email} · {guestDraft.mobile}
                      </p>
                      <p className="text-charcoal">
                        ID to carry: <strong>{guestDraft.idType}</strong> · Arrival:{" "}
                        {guestDraft.arrivalWindow}
                      </p>
                      {guestDraft.specialRequests && (
                        <p className="pt-1 italic text-muted-grey">
                          Note: “{guestDraft.specialRequests}”
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => goToStep(4)}
                      className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-gold-muted hover:text-midnight-navy underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  {/* Cancellation Timeline */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-champagne-gold" />
                      <p className="type-eyebrow text-midnight-navy">
                        Cancellation &amp; Refund Policy
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[0.86rem]">
                      {BOOKING_TIMELINE.map((t) => (
                        <div
                          key={t.stage}
                          className={cn(
                            "p-4 border",
                            t.tone === "good"
                              ? "border-forest-green/35 bg-forest-green/5"
                              : t.tone === "warn"
                                ? "border-champagne-gold/50 bg-champagne-gold/10"
                                : "border-soft-beige bg-warm-ivory"
                          )}
                        >
                          <p className="font-semibold text-midnight-navy">{t.stage}</p>
                          <p className="mt-1 text-muted-grey leading-relaxed">{t.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Resort Rules Box */}
                  <div className="p-5 bg-warm-ivory border border-soft-beige space-y-2.5">
                    <div className="flex items-center gap-2 text-midnight-navy font-semibold text-[0.95rem]">
                      <ShieldCheck className="w-4 h-4 text-forest-green" />
                      House Rules &amp; Payment Reminder
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[0.88rem] text-charcoal">
                      {RESORT_RULES.map((r) => (
                        <li key={r.title} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" />
                          <span>
                            <strong>{r.title}:</strong> {r.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={reviewAccepted}
                      onChange={(e) => {
                        setReviewAccepted(e.target.checked);
                        if (e.target.checked) setPolicyError(null);
                      }}
                      className="mt-1 h-4 w-4 accent-midnight-navy"
                    />
                    <span className="text-[0.92rem] leading-relaxed text-charcoal">
                      I agree to the house rules (no pets, no outside alcohol/food, valid Aadhaar/Passport required), 48-hour cancellation terms (no festival-season cancellation), and understand that advance payment is required to confirm a live booking.
                    </span>
                  </label>
                  {policyError && (
                    <p role="alert" className="text-[0.84rem] text-[#9b3d2b]">
                      {policyError}
                    </p>
                  )}

                  <div className={cn("pt-2", STEP_NAV_ROW)}>
                    <button
                      type="button"
                      onClick={() => goToStep(4)}
                      className={BTN_BACK}
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmPreview}
                      className={BTN_GOLD}
                    >
                      <span>Confirm Request</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Sidebar / Mobile Expandable Bar */}
        <div className="lg:col-span-4">
          <BookingSummary selection={selection} />
        </div>
      </div>
    </div>
  );
}
