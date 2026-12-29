"use client";

import { useState, useRef, useEffect } from "react";
import { Users, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GuestSelectorProps {
  adults: number;
  childrenCount: number;
  rooms: number;
  showRooms?: boolean;
  onChange: (next: { adults: number; children: number; rooms: number }) => void;
  variant?: "light" | "panel";
  className?: string;
}

export function GuestSelector({
  adults,
  childrenCount,
  rooms,
  showRooms = true,
  onChange,
  variant = "light",
  className,
}: GuestSelectorProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("mousedown", onOutside);
      document.addEventListener("keydown", onKey);
    }
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const summary = `${adults} ${adults === 1 ? "Adult" : "Adults"}${
    childrenCount > 0 ? `, ${childrenCount} ${childrenCount === 1 ? "Child" : "Children"}` : ""
  }${showRooms ? ` · ${rooms} ${rooms === 1 ? "Room" : "Rooms"}` : ""}`;

  const update = (field: "adults" | "children" | "rooms", delta: number) => {
    const next = { adults, children: childrenCount, rooms };
    if (field === "adults") next.adults = Math.max(1, Math.min(12, adults + delta));
    if (field === "children") next.children = Math.max(0, Math.min(6, childrenCount + delta));
    if (field === "rooms") next.rooms = Math.max(1, Math.min(3, rooms + delta));
    onChange(next);
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          "w-full text-left flex flex-col justify-center cursor-pointer transition-colors",
          variant === "panel"
            ? "px-4 py-3 border border-soft-beige bg-pure-white hover:border-champagne-gold rounded-[2px]"
            : "px-3 py-1.5 hover:bg-ivory-deep/50 rounded-[2px]"
        )}
      >
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-grey flex items-center gap-1.5">
          <Users className="w-3 h-3 text-champagne-gold" strokeWidth={1.6} />
          Guests {showRooms ? "& Rooms" : ""}
        </span>
        <span className="mt-1 font-serif text-[1.2rem] leading-tight text-midnight-navy truncate">
          {summary}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 z-50 w-[290px] bg-pure-white border border-soft-beige shadow-[0_22px_55px_-20px_rgba(7,28,53,0.22)] p-5 rounded-[2px] space-y-4"
          >
            <CounterRow
              title="Adults"
              subtitle="2 guests included per room"
              value={adults}
              onDec={() => update("adults", -1)}
              onInc={() => update("adults", 1)}
              min={1}
              max={12}
            />
            <div className="hairline" />
            <CounterRow
              title="Children"
              subtitle="Above 5 yrs: ₹600 · ≤5 yrs: Free"
              value={childrenCount}
              onDec={() => update("children", -1)}
              onInc={() => update("children", 1)}
              min={0}
              max={6}
            />
            {showRooms && (
              <>
                <div className="hairline" />
                <CounterRow
                  title="Rooms (Max 3)"
                  subtitle="Cat's Claw Home Stay"
                  value={rooms}
                  onDec={() => update("rooms", -1)}
                  onInc={() => update("rooms", 1)}
                  min={1}
                  max={3}
                />
              </>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full mt-2 py-2.5 text-[0.72rem] uppercase tracking-[0.18em] bg-midnight-navy text-warm-ivory hover:bg-navy-soft transition-colors rounded-[2px] cursor-pointer"
            >
              Apply Selection
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CounterRow({
  title,
  subtitle,
  value,
  onDec,
  onInc,
  min,
  max,
}: {
  title: string;
  subtitle: string;
  value: number;
  onDec: () => void;
  onInc: () => void;
  min: number;
  max: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-[0.88rem] font-medium text-midnight-navy">{title}</p>
        <p className="text-[0.72rem] text-muted-grey">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDec}
          disabled={value <= min}
          aria-label={`Decrease ${title}`}
          className="w-8 h-8 flex items-center justify-center border border-soft-beige text-midnight-navy hover:border-champagne-gold disabled:opacity-35 rounded-[2px] cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" strokeWidth={1.6} />
        </button>
        <span className="w-5 text-center font-serif text-[1.15rem] text-midnight-navy">
          {value}
        </span>
        <button
          type="button"
          onClick={onInc}
          disabled={value >= max}
          aria-label={`Increase ${title}`}
          className="w-8 h-8 flex items-center justify-center border border-soft-beige text-midnight-navy hover:border-champagne-gold disabled:opacity-35 rounded-[2px] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
