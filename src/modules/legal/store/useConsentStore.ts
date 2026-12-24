"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ConsentPreferences } from "../model/legalTypes";

interface ConsentStoreState {
  preferences: ConsentPreferences;
  modalOpen: boolean;
  acceptAll: () => void;
  acceptEssentialOnly: () => void;
  saveCustom: (editorialPreferences: boolean) => void;
  openPreferencesModal: () => void;
  closePreferencesModal: () => void;
}

export const useConsentStore = create<ConsentStoreState>()(
  persist(
    (set) => ({
      preferences: {
        necessary: true,
        editorialPreferences: true,
        decided: false,
        updatedAt: null,
      },
      modalOpen: false,
      acceptAll: () =>
        set({
          preferences: {
            necessary: true,
            editorialPreferences: true,
            decided: true,
            updatedAt: new Date().toISOString(),
          },
          modalOpen: false,
        }),
      acceptEssentialOnly: () =>
        set({
          preferences: {
            necessary: true,
            editorialPreferences: false,
            decided: true,
            updatedAt: new Date().toISOString(),
          },
          modalOpen: false,
        }),
      saveCustom: (editorialPreferences) =>
        set({
          preferences: {
            necessary: true,
            editorialPreferences,
            decided: true,
            updatedAt: new Date().toISOString(),
          },
          modalOpen: false,
        }),
      openPreferencesModal: () => set({ modalOpen: true }),
      closePreferencesModal: () => set({ modalOpen: false }),
    }),
    {
      name: "nocturne_privacy_consent_v1",
      partialize: (state) => ({ preferences: state.preferences }),
    },
  ),
);
