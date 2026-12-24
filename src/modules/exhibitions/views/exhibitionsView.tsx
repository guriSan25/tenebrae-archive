"use client";

import { useState } from "react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { MotionReveal } from "@/shared/components/motionReveal";
import type { ExhibitionDto } from "../model/exhibitionTypes";
import { useBookingStore } from "../store/useBookingStore";
import { ExhibitionCard } from "../components/exhibitionCard";
import { ReservationModal } from "../components/reservationModal";

interface ExhibitionsViewProps {
  locale: Locale;
  dict: Dictionary["exhibitions"];
  initialExhibitions: ExhibitionDto[];
}

export function ExhibitionsView({
  locale,
  dict,
  initialExhibitions,
}: ExhibitionsViewProps) {
  const [items, setItems] = useState<ExhibitionDto[]>(initialExhibitions);
  const openForExhibition = useBookingStore((s) => s.openForExhibition);

  const handleBooked = (slug: string, guests: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.slug === slug
          ? {
              ...item,
              reservedSeats: item.reservedSeats + guests,
              availableSeats: Math.max(0, item.availableSeats - guests),
            }
          : item,
      ),
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
      <MotionReveal className="relative overflow-hidden pb-6 pt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[15vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.04] sm:text-[10vw] lg:text-[8rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Salas" : "Halls"}
        </span>
        <h1 className="relative font-display text-4xl font-normal tracking-tight text-foreground sm:text-6xl">
          {dict.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </MotionReveal>

      {/* Borderless Flowing Asymmetric Exhibition Rhythm */}
      <div className="mt-10 grid gap-x-14 gap-y-12 pb-6 sm:mt-14 sm:gap-y-20 sm:pb-10 md:grid-cols-2">
        {items.map((exhibition, idx) => (
          <div
            key={exhibition.slug}
            className={idx % 2 === 1 ? "md:translate-y-12" : ""}
          >
            <ExhibitionCard
              exhibition={exhibition}
              dict={dict}
              index={idx}
              onReserve={openForExhibition}
            />
          </div>
        ))}
      </div>

      <ReservationModal locale={locale} dict={dict} onBooked={handleBooked} />
    </div>
  );
}
