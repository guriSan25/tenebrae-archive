"use client";

import { Printer } from "lucide-react";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialButton } from "@/shared/components/editorialButton";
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
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-2xl font-semibold text-foreground">
          {dict.ticketIssuedTitle}
        </h3>
        <p className="mt-1 text-xs text-muted">{dict.ticketIssuedSubtitle}</p>
      </div>

      {/* Vintage Letterpress Ticket Card */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-gold/60 bg-[#f4ece0] p-6 text-[#181412] shadow-xl">
        <div
          aria-hidden="true"
          className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-surface"
        />
        <div
          aria-hidden="true"
          className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-surface"
        />

        <div className="flex items-center justify-between border-b border-[#181412]/20 pb-3">
          <span className="font-display text-lg font-bold tracking-[0.22em]">
            NOCTURNE
          </span>
          <span className="rounded-full bg-[#7f1f22] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#faf6ee]">
            ADMIT {ticket.guests}
          </span>
        </div>

        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#7f1f22]">
            {ticket.galleryHall}
          </p>
          <p className="mt-1 font-display text-2xl font-bold leading-tight">
            {ticket.exhibitionTitle}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-dashed border-[#181412]/25 pt-4 font-mono text-xs">
          <div>
            <span className="block text-[10px] uppercase text-[#5c5147]">
              {dict.visitorName}
            </span>
            <strong>{ticket.visitorName}</strong>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-[#5c5147]">
              {dict.visitDate}
            </span>
            <strong>
              {ticket.visitDate} · {ticket.timeSlot}
            </strong>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl bg-[#181412] px-4 py-2.5 font-mono text-xs text-[#f4ece0]">
          <span className="text-[10px] tracking-widest text-[#c8a45d]">
            {dict.ticketCodeLabel}
          </span>
          <strong className="tracking-[0.18em]">{ticket.ticketCode}</strong>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5">
        <EditorialButton
          variant="outline"
          size="sm"
          onClick={() => window.print()}
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{dict.printTicket}</span>
        </EditorialButton>
        <EditorialButton size="sm" onClick={onClose}>
          {dict.closeModal}
        </EditorialButton>
      </div>
    </div>
  );
}
