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
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <MotionReveal className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {dict.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </MotionReveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {items.map((exhibition, idx) => (
          <MotionReveal key={exhibition.slug} delay={idx * 0.08}>
            <ExhibitionCard
              exhibition={exhibition}
              dict={dict}
              onReserve={openForExhibition}
            />
          </MotionReveal>
        ))}
      </div>

      <ReservationModal locale={locale} dict={dict} onBooked={handleBooked} />
    </div>
  );
}
