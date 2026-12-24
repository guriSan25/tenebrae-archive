"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Printer } from "lucide-react";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { IssuedTicketDto } from "../model/exhibitionTypes";

interface VintageTicketPassProps {
  ticket: IssuedTicketDto;
  coverImagePath?: string;
  dict: Dictionary["exhibitions"];
  onClose: () => void;
}

/** Deterministic SVG barcode bars derived from ticketCode so every pass has a unique scannable-style pattern */
function buildBarcodeBars(code: string): Array<{ x: number; w: number }> {
  const bars: Array<{ x: number; w: number }> = [];
  let cursor = 0;
  const seed = `${code}-TENEBRAE-MMXXVII`;

  for (let i = 0; i < seed.length; i++) {
    const val = seed.charCodeAt(i);
    const barW = (val % 3) + 1.2;
    const gap = ((val >> 2) % 2) + 1.6;
    bars.push({ x: cursor, w: barW });
    cursor += barW + gap;
    if (cursor > 195) break;
  }
  return bars;
}

export function VintageTicketPass({
  ticket,
  coverImagePath,
  dict,
  onClose,
}: VintageTicketPassProps) {
  const bars = buildBarcodeBars(ticket.ticketCode);
  const formattedVisitor = ticket.visitorName
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-7"
    >
      <div>
        <h3 className="font-display text-3xl font-normal text-foreground sm:text-4xl">
          {dict.ticketIssuedTitle}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          {dict.ticketIssuedSubtitle}
        </p>
      </div>

      {/* PHYSICAL TWO-PART COLLECTOR'S MUSEUM ADMISSION TICKET */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="group relative overflow-hidden border border-gold/45 bg-[#0c0a09] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]"
      >
        {/* Subtle Foil Sheen Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-gold/[0.09] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        />

        {/* ===== TOP MAIN TICKET BODY ===== */}
        <div className="relative overflow-hidden px-6 pb-7 pt-6 sm:px-7">
          {/* Subtle Exhibition Artwork Echo in Top Strip */}
          {coverImagePath && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden"
            >
              <Image
                src={coverImagePath}
                alt=""
                fill
                unoptimized
                sizes="480px"
                className="object-cover opacity-22 grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a09]/55 via-[#0c0a09]/85 to-[#0c0a09]" />
            </div>
          )}

          {/* Top Ticket Header: TENEBRAE + Circular Museum Seal */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <p className="font-gothic text-xl font-bold tracking-[0.24em] text-[#f3ede4]">
                TENEBRAE
              </p>
              <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.32em] text-gold">
                PASE DE SALA · ADMIT {String(ticket.guests).padStart(2, "0")}
              </p>
            </div>

            {/* Embossed Museum Wax / Foil Validation Seal */}
            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full border border-gold/60 bg-crimson/20 text-center ring-1 ring-inset ring-gold/25">
              <span className="font-gothic text-xs leading-none text-gold">
                T
              </span>
              <span className="mt-0.5 font-mono text-[6.5px] uppercase tracking-[0.18em] text-[#f3ede4]/85">
                VALID
              </span>
            </div>
          </div>

          {/* Exhibition Title & Pavilion */}
          <div className="relative z-10 mt-6 border-l border-gold/55 pl-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-gold/90">
              {ticket.galleryHall}
            </p>
            <p className="mt-1.5 font-display text-2xl font-normal leading-[1.15] text-[#f3ede4] sm:text-[1.7rem]">
              {ticket.exhibitionTitle}
            </p>
          </div>

          {/* Structured Ticket Grid: Guest / Date / Time / Seats */}
          <div className="relative z-10 mt-6 grid grid-cols-3 gap-4 border-t border-border/60 pt-5">
            <div className="col-span-2 min-w-0">
              <span className="block font-mono text-[8.5px] uppercase tracking-[0.24em] text-muted">
                {dict.visitorName}
              </span>
              <strong className="mt-1 block break-words font-display text-lg font-normal text-[#f3ede4]">
                {formattedVisitor}
              </strong>
            </div>

            <div className="text-right">
              <span className="block font-mono text-[8.5px] uppercase tracking-[0.24em] text-muted">
                {dict.guests}
              </span>
              <strong className="mt-1 block font-display text-lg font-normal text-gold">
                0{ticket.guests}
              </strong>
            </div>

            <div className="col-span-2">
              <span className="block font-mono text-[8.5px] uppercase tracking-[0.24em] text-muted">
                {dict.visitDate}
              </span>
              <strong className="mt-1 block font-mono text-xs font-normal tracking-[0.16em] text-[#f3ede4]">
                {ticket.visitDate}
              </strong>
            </div>

            <div className="text-right">
              <span className="block font-mono text-[8.5px] uppercase tracking-[0.24em] text-muted">
                {dict.timeSlot}
              </span>
              <strong className="mt-1 block font-mono text-xs font-normal tracking-[0.16em] text-[#f3ede4]">
                {ticket.timeSlot} HRS
              </strong>
            </div>
          </div>
        </div>

        {/* ===== PHYSICAL PERFORATED TEAR LINE WITH DEEP SIDE PUNCH NOTCHES ===== */}
        <div className="relative flex items-center">
          {/* Left Deep Semicircular Ticket Punch */}
          <span
            aria-hidden="true"
            className="h-7 w-3.5 shrink-0 rounded-r-full border-y border-r border-gold/45 bg-background"
          />
          <div
            aria-hidden="true"
            className="mx-2 flex-1 border-t-2 border-dashed border-gold/35"
          />
          {/* Right Deep Semicircular Ticket Punch */}
          <span
            aria-hidden="true"
            className="h-7 w-3.5 shrink-0 rounded-l-full border-y border-l border-gold/45 bg-background"
          />
        </div>

        {/* ===== BOTTOM DETACHABLE STUB (TALÓN CON CÓDIGO DE BARRAS) ===== */}
        <div className="bg-[#070605] px-6 py-5 sm:px-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            {/* Deterministic Architectural Gold Barcode */}
            <div className="flex flex-col">
              <svg
                viewBox="0 0 200 34"
                aria-hidden="true"
                className="h-8 w-44 text-gold/85"
              >
                {bars.map((bar, idx) => (
                  <rect
                    key={idx}
                    x={bar.x}
                    y={0}
                    width={bar.w}
                    height={idx % 5 === 0 ? 34 : 28}
                    fill="currentColor"
                    opacity={idx % 3 === 0 ? 0.95 : 0.72}
                  />
                ))}
              </svg>
              <span className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.34em] text-muted/80">
                {dict.ticketCodeLabel} · SERIE MMXXVII
              </span>
            </div>

            <div className="sm:text-right">
              <strong className="block font-mono text-sm font-semibold tracking-[0.24em] text-gold">
                {ticket.ticketCode}
              </strong>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.26em] text-muted">
                ENTRADA CORTESÍA · NO TRANSFERIBLE
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Cohesive Editorial Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-gold"
        >
          <Printer className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <span>{dict.printTicket}</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer border border-gold/60 px-6 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold"
        >
          {dict.closeModal}
        </button>
      </div>
    </motion.div>
  );
}
