"use client";

import { useState } from "react";
import { useToastStore } from "@/shared/store/useToastStore";
import {
  createCollectionBoardApi,
  deleteCollectionBoardApi,
} from "../services/collectionsApi";
import { useCollectionsStore } from "../store/useCollectionsStore";
import { getOrCreateSessionToken } from "../utils/sessionToken";

export function useCuratorSession() {
  const {
    savedSlugs,
    boards,
    addBoard,
    removeBoard,
    toggleSavedArtwork,
    assignArtworkToBoard,
  } = useCollectionsStore();
  const pushToast = useToastStore((s) => s.pushToast);
  const [creating, setCreating] = useState(false);

  const createBoard = async (
    name: string,
    description: string,
    accentColor: string,
    locale: "es" | "en",
  ) => {
    setCreating(true);
    try {
      const sessionToken = getOrCreateSessionToken();
      const res = await createCollectionBoardApi({
        sessionToken,
        name,
        description: description.trim() || undefined,
        accentColor,
      });
      addBoard(res.data.board);
      pushToast({
        variant: "success",
        title: locale === "es" ? "Sala curatorial creada" : "Curatorial room created",
        description: name,
      });
      return true;
    } catch {
      pushToast({
        variant: "error",
        title: locale === "es" ? "No pudimos crear la sala" : "Could not create room",
      });
      return false;
    } finally {
      setCreating(false);
    }
  };

  const deleteBoard = async (id: string, locale: "es" | "en") => {
    const sessionToken = getOrCreateSessionToken();
    removeBoard(id);
    try {
      await deleteCollectionBoardApi(id, sessionToken);
    } catch {
      // Local optimistic state already cleaned
    }
    pushToast({
      variant: "info",
      title: locale === "es" ? "Sala eliminada" : "Room removed",
    });
  };

  return {
    savedSlugs,
    boards,
    creating,
    createBoard,
    deleteBoard,
    toggleSavedArtwork,
    assignArtworkToBoard,
  };
}
