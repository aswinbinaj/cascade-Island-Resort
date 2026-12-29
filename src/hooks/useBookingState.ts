"use client";

import { useState, useEffect, useCallback } from "react";
import { BookingSelectionState, BookingTypeId } from "@/types";
import { addDays, toIsoDate } from "@/lib/utils";

const STORAGE_KEY = "cascade_island_booking_selection_v2";

export function getDefaultBookingSelection(): BookingSelectionState {
  const today = toIsoDate(new Date());
  return {
    bookingType: "overnight",
    checkIn: addDays(today, 7),
    checkOut: addDays(today, 8), // No minimum stay — default 1 night
    adults: 2,
    children: 0,
    childrenAbove5: 0,
    rooms: 1,
    extraBeds: 0,
    includeBoating: false,
    boatingExtraPeople: 0,
    kayakingGuests: 0,
    selectedOptionId: "acc-cats-claw-room",
    selectedOptionKind: "accommodation",
  };
}

/**
 * Persists only non-sensitive booking selections (dates, rooms, guest counts, activity toggles).
 * Personal guest information is never stored in localStorage.
 */
export function useBookingSelection() {
  const [selection, setSelection] = useState<BookingSelectionState>(getDefaultBookingSelection);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<BookingSelectionState>;
        const today = toIsoDate(new Date());
        const validCheckIn =
          parsed.checkIn && parsed.checkIn >= today ? parsed.checkIn : addDays(today, 7);
        const validCheckOut =
          parsed.checkOut && parsed.checkOut > validCheckIn
            ? parsed.checkOut
            : addDays(validCheckIn, 1);

        setSelection({
          bookingType: (parsed.bookingType as BookingTypeId) ?? "overnight",
          checkIn: validCheckIn,
          checkOut: validCheckOut,
          adults: typeof parsed.adults === "number" ? Math.max(1, Math.min(12, parsed.adults)) : 2,
          children: typeof parsed.children === "number" ? Math.max(0, Math.min(6, parsed.children)) : 0,
          childrenAbove5:
            typeof parsed.childrenAbove5 === "number"
              ? Math.max(0, Math.min(6, parsed.childrenAbove5))
              : 0,
          rooms: typeof parsed.rooms === "number" ? Math.max(1, Math.min(3, parsed.rooms)) : 1,
          extraBeds:
            typeof parsed.extraBeds === "number" ? Math.max(0, Math.min(3, parsed.extraBeds)) : 0,
          includeBoating: Boolean(parsed.includeBoating),
          boatingExtraPeople:
            typeof parsed.boatingExtraPeople === "number"
              ? Math.max(0, Math.min(12, parsed.boatingExtraPeople))
              : 0,
          kayakingGuests:
            typeof parsed.kayakingGuests === "number"
              ? Math.max(0, Math.min(12, parsed.kayakingGuests))
              : 0,
          selectedOptionId: parsed.selectedOptionId ?? "acc-cats-claw-room",
          selectedOptionKind: parsed.selectedOptionKind ?? "accommodation",
        });
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const updateSelection = useCallback((patch: Partial<BookingSelectionState>) => {
    setSelection((prev) => {
      const next: BookingSelectionState = { ...prev, ...patch };
      if (next.checkOut <= next.checkIn) {
        next.checkOut = addDays(next.checkIn, 1);
      }
      if (next.rooms > 3) next.rooms = 3;
      if (next.rooms < 1) next.rooms = 1;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const resetSelection = useCallback(() => {
    const defaults = getDefaultBookingSelection();
    setSelection(defaults);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return { selection, updateSelection, resetSelection, hydrated };
}
