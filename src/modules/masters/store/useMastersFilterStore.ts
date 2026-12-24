"use client";

import { create } from "zustand";
import type { LineageEra, MasterArtistDto } from "../model/masterTypes";

interface MastersFilterState {
  era: LineageEra;
  selectedMaster: MasterArtistDto | null;
  setEra: (era: LineageEra) => void;
  openMaster: (master: MasterArtistDto) => void;
  closeMaster: () => void;
}

export const useMastersFilterStore = create<MastersFilterState>((set) => ({
  era: "all",
  selectedMaster: null,
  setEra: (era) => set({ era }),
  openMaster: (master) => set({ selectedMaster: master }),
  closeMaster: () => set({ selectedMaster: null }),
}));
