"use client";

import Image from "next/image";
import { Calendar, MapPin, Ticket } from "lucide-react";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialBadge } from "@/shared/components/editorialBadge";
import { EditorialButton } from "@/shared/components/editorialButton";
import type { ExhibitionDto } from "../model/exhibitionTypes";

interface ExhibitionCardProps {
  exhibition: ExhibitionDto;
  dict: Dictionary["exhibitions"];
  onReserve: (exhibition: ExhibitionDto) => void;
}

export function ExhibitionCard({
  exhibition,
  dict,
  onReserve,
}: ExhibitionCardProps) {
  const soldOut = exhibition.availableSeats <= 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-gold/55 hover:shadow-2xl">
      <div className="relative h-60 w-full overflow-hidden bg-[#0b0908]">
        <Image
          src={exhibition.coverImagePath}
          alt={exhibition.title}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent"
        />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <EditorialBadge variant="gold">{exhibition.code}</EditorialBadge>
        </div>
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-parchment">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            {exhibition.dateRange}
          </span>
          <span className="text-gold">
            {soldOut
              ? dict.soldOut
              : `${exhibition.availableSeats} ${dict.seatsLeft}`}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <MapPin className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            {exhibition.galleryHall}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-foreground">
            {exhibition.title}
          </h2>
          <p className="mt-1.5 font-display text-base italic text-gold">
            {exhibition.subtitle}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
            {exhibition.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {exhibition.curator}
          </span>
          <EditorialButton
            size="sm"
            disabled={soldOut}
            onClick={() => onReserve(exhibition)}
          >
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{soldOut ? dict.soldOut : dict.reservePass}</span>
          </EditorialButton>
        </div>
      </div>
    </article>
  );
}
