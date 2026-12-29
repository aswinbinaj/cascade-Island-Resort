"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn, formatDateLong, toIsoDate } from "@/lib/utils";

interface CustomDatePickerProps {
  label: string;
  value: string;
  minDate?: string;
  onChange: (isoDate: string) => void;
  variant?: "light" | "panel";
  className?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function CustomDatePicker({
  label,
  value,
  minDate,
  onChange,
  variant = "light",
  className,
}: CustomDatePickerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const todayIso = useMemo(() => toIsoDate(new Date()), []);
  const effectiveMin = minDate && minDate > todayIso ? minDate : todayIso;

  const initialMonth = useMemo(() => {
    const base = value || effectiveMin;
    const [y, m] = base.split("-").map(Number);
    return { year: y || new Date().getFullYear(), month: (m || 1) - 1 };
  }, [value, effectiveMin]);

  const [view, setView] = useState(initialMonth);

  useEffect(() => {
    if (open) setView(initialMonth);
  }, [open, initialMonth]);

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

  const monthLabel = useMemo(() => {
    const d = new Date(view.year, view.month, 1);
    return new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(d);
  }, [view]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(view.year, view.month, 1).getDay();
    const totalDays = new Date(view.year, view.month + 1, 0).getDate();
    const cells: Array<{ iso: string; day: number } | null> = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ iso: toIsoDate(new Date(view.year, view.month, d)), day: d });
    }
    return cells;
  }, [view]);

  const prevMonth = () => {
    setView((v) =>
      v.month === 0 ? { year: v.year - 1, month: 11 } : { year: v.year, month: v.month - 1 }
    );
  };

  const nextMonth = () => {
    setView((v) =>
      v.month === 11 ? { year: v.year + 1, month: 0 } : { year: v.year, month: v.month + 1 }
    );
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
          <Calendar className="w-3 h-3 text-champagne-gold" strokeWidth={1.6} />
          {label}
        </span>
        <span className="mt-1 font-serif text-[1.22rem] leading-tight text-midnight-navy whitespace-nowrap">
          {formatDateLong(value)}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full mt-2 z-50 w-[290px] sm:w-[306px] bg-pure-white border border-soft-beige shadow-[0_22px_55px_-20px_rgba(7,28,53,0.22)] p-4 rounded-[2px]"
          >
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={prevMonth}
                aria-label="Previous month"
                className="p-1.5 text-midnight-navy hover:bg-ivory-deep rounded-[2px] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <span className="font-serif text-[1.15rem] text-midnight-navy">{monthLabel}</span>
              <button
                type="button"
                onClick={nextMonth}
                aria-label="Next month"
                className="p-1.5 text-midnight-navy hover:bg-ivory-deep rounded-[2px] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-1">
              {WEEKDAYS.map((wd) => (
                <div
                  key={wd}
                  className="text-center text-[0.65rem] uppercase tracking-[0.14em] text-muted-grey py-1"
                >
                  {wd}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((cell, idx) => {
                if (!cell) return <div key={`empty-${idx}`} />;
                const disabled = cell.iso < effectiveMin;
                const selected = cell.iso === value;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      onChange(cell.iso);
                      setOpen(false);
                    }}
                    className={cn(
                      "h-9 w-full text-[0.82rem] rounded-[2px] transition-colors cursor-pointer",
                      selected
                        ? "bg-midnight-navy text-warm-ivory font-medium"
                        : disabled
                          ? "text-muted-grey/35 cursor-not-allowed"
                          : "text-charcoal hover:bg-ivory-deep hover:text-midnight-navy"
                    )}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
