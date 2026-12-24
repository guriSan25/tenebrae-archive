"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CuratedBoardDto } from "../model/collectionTypes";

interface CollectionsState {
  savedSlugs: string[];
  boards: CuratedBoardDto[];
  toggleSavedArtwork: (slug: string) => boolean;
  isSaved: (slug: string) => boolean;
  addBoard: (board: CuratedBoardDto) => void;
  removeBoard: (id: string) => void;
  assignArtworkToBoard: (boardId: string, slug: string) => void;
}

export const useCollectionsStore = create<CollectionsState>()(
  persist(
    (set, get) => ({
      savedSlugs: [],
      boards: [],
      toggleSavedArtwork: (slug) => {
        const exists = get().savedSlugs.includes(slug);
        set((state) => ({
          savedSlugs: exists
            ? state.savedSlugs.filter((item) => item !== slug)
            : [slug, ...state.savedSlugs],
        }));
        return !exists;
      },
      isSaved: (slug) => get().savedSlugs.includes(slug),
      addBoard: (board) =>
        set((state) => ({
          boards: [board, ...state.boards],
        })),
      removeBoard: (id) =>
        set((state) => ({
          boards: state.boards.filter((board) => board.id !== id),
        })),
      assignArtworkToBoard: (boardId, slug) =>
        set((state) => ({
          boards: state.boards.map((board) => {
            if (board.id !== boardId) return board;
            const hasSlug = board.artworkSlugs.includes(slug);
            return {
              ...board,
              artworkSlugs: hasSlug
                ? board.artworkSlugs.filter((s) => s !== slug)
                : [...board.artworkSlugs, slug],
            };
          }),
        })),
    }),
    {
      name: "nocturne_atelier_store_v1",
    },
  ),
);
