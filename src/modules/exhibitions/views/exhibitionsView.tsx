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
      <MotionReveal className="relative overflow-hidden border-b border-border pb-12 pt-4">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[16vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.045] sm:text-[11vw] lg:text-[8.5rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Salas" : "Halls"}
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold">
          TENEBRAE · {locale === "es" ? "PROGRAMA CURATORIAL" : "CURATORIAL PROGRAM"}
        </p>
        <h1 className="relative mt-4 font-display text-4xl font-light tracking-tight text-foreground sm:text-6xl">
          {dict.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </MotionReveal>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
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
