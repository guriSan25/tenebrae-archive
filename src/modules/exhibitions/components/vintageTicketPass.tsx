"use client";

import { motion } from "framer-motion";
import { Printer } from "lucide-react";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { IssuedTicketDto } from "../model/exhibitionTypes";

interface VintageTicketPassProps {
  ticket: IssuedTicketDto;
  dict: Dictionary["exhibitions"];
  onClose: () => void;
}

export function VintageTicketPass({
  ticket,
  dict,
  onClose,
}: VintageTicketPassProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
    >
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
          TENEBRAE · ADMIT {String(ticket.guests).padStart(2, "0")}
        </p>
        <h3 className="mt-2 font-display text-3xl font-normal text-foreground sm:text-4xl">
          {dict.ticketIssuedTitle}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          {dict.ticketIssuedSubtitle}
        </p>
      </div>

      {/* Collector's Obsidian Velvet & Embossed Antique Gold Invitation Pass */}
      <div className="relative overflow-hidden border border-gold/40 bg-[#080706] p-1.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.95)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(210,176,104,0.13),transparent_62%)]"
        />

        {/* Inner Double-Hairline Embossed Frame */}
        <div className="relative border border-gold/20 px-6 py-7 sm:px-8 sm:py-8">
          {/* Quiet Side Ticket Notches */}
          <span
            aria-hidden="true"
            className="absolute -left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-r border-gold/35 bg-background"
          />
          <span
            aria-hidden="true"
            className="absolute -right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-l border-gold/35 bg-background"
          />

          {/* Top Wordmark + Guest Count */}
          <div className="flex items-baseline justify-between border-b border-border/70 pb-4">
            <span className="font-gothic text-lg font-bold tracking-[0.24em] text-[#f3ede4]">
              TENEBRAE
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-gold">
              ADMIT {String(ticket.guests).padStart(2, "0")}
            </span>
          </div>

          {/* Exhibition Title & Hall */}
          <div className="mt-6">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-gold/85">
              {ticket.galleryHall}
            </p>
            <p className="mt-2 font-display text-2xl font-normal leading-snug text-[#f3ede4] sm:text-[1.75rem]">
              {ticket.exhibitionTitle}
            </p>
          </div>

          {/* Visitor & Visit Slot */}
          <div className="mt-7 grid grid-cols-2 gap-5 border-t border-border/60 pt-5">
            <div>
              <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                {dict.visitorName}
              </span>
              <strong className="mt-1 block font-display text-base font-normal text-[#f3ede4]">
                {ticket.visitorName}
              </strong>
            </div>
            <div className="text-right">
              <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                {dict.visitDate}
              </span>
              <strong className="mt-1 block font-mono text-xs font-normal tracking-[0.14em] text-[#f3ede4]">
                {ticket.visitDate} · {ticket.timeSlot}
              </strong>
            </div>
          </div>

          {/* Luminous Pass Code Strip */}
          <div className="mt-7 flex items-center justify-between border-t border-gold/25 pt-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted">
              {dict.ticketCodeLabel}
            </span>
            <strong className="font-mono text-sm font-medium tracking-[0.24em] text-gold">
              {ticket.ticketCode}
            </strong>
          </div>
        </div>
      </div>

      {/* Cohesive Editorial Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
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
