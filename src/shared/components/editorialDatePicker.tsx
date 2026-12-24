"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";

interface EditorialDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (nextDate: string) => void;
  locale: Locale;
  ariaLabel: string;
}

const monthNames: Record<Locale, string[]> = {
  es: [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

const weekdayLabels: Record<Locale, string[]> = {
  es: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"],
  en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
};

function parseIsoDate(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return { year: 2027, month: 1, day: 14 };
  return { year: y, month: m - 1, day: d };
}

function toIsoDate(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

export function EditorialDatePicker({
  value,
  onChange,
  locale,
  ariaLabel,
}: EditorialDatePickerProps) {
  const parsed = parseIsoDate(value);
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(parsed.year);
  const [viewMonth, setViewMonth] = useState(parsed.month);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const next = parseIsoDate(value);
    setViewYear(next.year);
    setViewMonth(next.month);
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: Array<number | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const displayLabel =
    locale === "es"
      ? `${String(parsed.day).padStart(2, "0")} ${monthNames.es[parsed.month].slice(0, 3)} ${parsed.year}`
      : `${monthNames.en[parsed.month].slice(0, 3)} ${String(parsed.day).padStart(2, "0")}, ${parsed.year}`;

  return (
    <div ref={containerRef} className="relative mt-2.5">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-11 w-full cursor-pointer items-center justify-between border-b border-border/80 bg-transparent text-left font-mono text-xs tracking-[0.14em] text-foreground transition-colors hover:border-gold focus:border-gold focus:outline-none"
      >
        <span>{displayLabel}</span>
        <Calendar
          className={`h-3.5 w-3.5 transition-colors ${
            open ? "text-gold" : "text-muted"
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[calc(100%+10px)] left-0 z-50 w-[290px] max-w-[calc(100vw-3rem)] border border-gold/35 bg-[#090807]/98 p-4 shadow-[0_24px_65px_rgba(0,0,0,0.95)] backdrop-blur-xl"
          >
            {/* Month / Year Navigation */}
            <div className="flex items-center justify-between pb-3">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Previous month"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-muted transition-colors hover:text-gold"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="font-display text-lg font-normal text-foreground">
                {monthNames[locale][viewMonth]}{" "}
                <span className="italic text-gold">{viewYear}</span>
              </span>

              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next month"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-muted transition-colors hover:text-gold"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-1 border-b border-border/60 pb-2 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-muted/80">
              {weekdayLabels[locale].map((wd) => (
                <span key={wd}>{wd}</span>
              ))}
            </div>

            {/* Day Grid */}
            <div className="mt-2.5 grid grid-cols-7 gap-1 text-center">
              {cells.map((day, idx) => {
                if (day === null) {
                  return <span key={`empty-${idx}`} className="h-8 w-8" />;
                }
                const iso = toIsoDate(viewYear, viewMonth, day);
                const selected = iso === value;
                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => {
                      onChange(iso);
                      setOpen(false);
                    }}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center font-mono text-[11px] transition-all ${
                      selected
                        ? "border border-gold bg-gold/20 text-gold"
                        : "text-foreground/85 hover:bg-surface-elevated hover:text-gold"
                    }`}
                  >
                    {day}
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
