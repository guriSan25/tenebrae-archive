"use client";

import { create } from "zustand";
import type { ArtworkSort } from "../model/artworkTypes";

interface ArtworksFilterState {
  q: string;
  movement: string;
  century: string;
  mood: string;
  color: string;
  sort: ArtworkSort;
  page: number;
  setQuery: (q: string) => void;
  setMovement: (movement: string) => void;
  setCentury: (century: string) => void;
  setMood: (mood: string) => void;
  setColor: (color: string) => void;
  setSort: (sort: ArtworkSort) => void;
  setPage: (page: number) => void;
  hydrateFromUrl: (initial: {
    q?: string;
    movement?: string;
    century?: string;
    mood?: string;
    color?: string;
    sort?: ArtworkSort;
    page?: number;
  }) => void;
  resetAll: () => void;
}

const initialState = {
  q: "",
  movement: "all",
  century: "all",
  mood: "all",
  color: "all",
  sort: "featured" as ArtworkSort,
  page: 1,
};

export const useArtworksFilterStore = create<ArtworksFilterState>((set) => ({
  ...initialState,
  setQuery: (q) => set({ q, page: 1 }),
  setMovement: (movement) => set({ movement, page: 1 }),
  setCentury: (century) => set({ century, page: 1 }),
  setMood: (mood) => set({ mood, page: 1 }),
  setColor: (color) => set({ color, page: 1 }),
  setSort: (sort) => set({ sort, page: 1 }),
  setPage: (page) => set({ page }),
  hydrateFromUrl: (initial) =>
    set({
      q: initial.q ?? "",
      movement: initial.movement ?? "all",
      century: initial.century ?? "all",
      mood: initial.mood ?? "all",
      color: initial.color ?? "all",
      sort: initial.sort ?? "featured",
      page: initial.page ?? 1,
    }),
  resetAll: () => set({ ...initialState }),
}));
