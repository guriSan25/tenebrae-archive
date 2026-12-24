"use client";

import Image from "next/image";
import type { Dictionary } from "@/shared/i18n/dictionaries";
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
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-border/80 bg-[#050505] transition-colors duration-500 group-hover:border-gold/55">
        <Image
          src={exhibition.coverImagePath}
          alt={exhibition.title}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-transparent"
        />
        <span className="absolute bottom-3.5 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f3ede4]/90">
          {exhibition.dateRange}
        </span>
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
            {exhibition.galleryHall}
          </p>
          <h2 className="mt-2 font-display text-3xl font-normal leading-snug text-foreground">
            {exhibition.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {exhibition.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {soldOut
              ? dict.soldOut
              : `${exhibition.availableSeats} ${dict.seatsLeft}`}
          </span>
          <EditorialButton
            size="sm"
            variant="outline"
            disabled={soldOut}
            onClick={() => onReserve(exhibition)}
          >
            {soldOut ? dict.soldOut : dict.reservePass}
          </EditorialButton>
        </div>
      </div>
    </article>
  );
}
