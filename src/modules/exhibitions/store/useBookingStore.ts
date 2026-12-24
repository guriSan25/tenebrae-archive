"use client";

import { create } from "zustand";
import type {
  ExhibitionDto,
  IssuedTicketDto,
} from "../model/exhibitionTypes";

interface BookingState {
  activeExhibition: ExhibitionDto | null;
  issuedTicket: IssuedTicketDto | null;
  openForExhibition: (exhibition: ExhibitionDto) => void;
  setIssuedTicket: (ticket: IssuedTicketDto) => void;
  closeModal: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  activeExhibition: null,
  issuedTicket: null,
  openForExhibition: (exhibition) =>
    set({ activeExhibition: exhibition, issuedTicket: null }),
  setIssuedTicket: (ticket) => set({ issuedTicket: ticket }),
  closeModal: () => set({ activeExhibition: null, issuedTicket: null }),
}));
