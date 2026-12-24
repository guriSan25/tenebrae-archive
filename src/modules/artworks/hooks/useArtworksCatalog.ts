"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/shared/i18n/config";
import type { PaginationMeta } from "@/shared/services/apiEnvelope";
import { useDebounce } from "@/shared/hooks/useDebounce";
import type { ArtworkDto, ArtworkSort } from "../model/artworkTypes";
import { fetchArtworksPage } from "../services/artworksApi";
import { useArtworksFilterStore } from "../store/useArtworksFilterStore";
import { buildArtworksQueryString } from "../utils/artworkFormatters";

interface UseArtworksCatalogOptions {
  locale: Locale;
  initialItems: ArtworkDto[];
  initialMeta: PaginationMeta;
  initialFilters?: {
    q?: string;
    movement?: string;
    century?: string;
    mood?: string;
    color?: string;
    sort?: ArtworkSort;
    page?: number;
  };
}

export function useArtworksCatalog({
  locale,
  initialItems,
  initialMeta,
  initialFilters,
}: UseArtworksCatalogOptions) {
  const {
    q,
    movement,
    century,
    mood,
    color,
    sort,
    page,
    hydrateFromUrl,
    resetAll,
  } = useArtworksFilterStore();

  const debouncedQuery = useDebounce(q, 280);
  const [items, setItems] = useState<ArtworkDto[]>(initialItems);
  const [meta, setMeta] = useState<PaginationMeta>(initialMeta);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<"postgresql" | "seed-fallback">(
    "postgresql",
  );
  const hydratedRef = useRef(false);
  const firstFetchSkipped = useRef(false);

  useEffect(() => {
    if (!hydratedRef.current) {
      hydrateFromUrl(initialFilters ?? {});
      hydratedRef.current = true;
    }
  }, [hydrateFromUrl, initialFilters]);

  const loadArtworks = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchArtworksPage({
        locale,
        page,
        limit: 6,
        q: debouncedQuery || undefined,
        movement: movement === "all" ? undefined : movement,
        century: century === "all" ? undefined : century,
        mood: mood === "all" ? undefined : mood,
        color: color === "all" ? undefined : color,
        sort,
      });

      setItems(result.items);
      setMeta(result.meta);
      setDataSource(result.source);

      // Keep browser URL cleanly synchronized for shareable filtered views
      const qs = buildArtworksQueryString({
        page,
        q: debouncedQuery,
        movement,
        century,
        mood,
        color,
        sort,
      });
      const nextUrl = qs
        ? `/${locale}/archive?${qs}`
        : `/${locale}/archive`;
      window.history.replaceState(null, "", nextUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Archive API error");
    } finally {
      setLoading(false);
    }
  }, [locale, page, debouncedQuery, movement, century, mood, color, sort]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    if (!firstFetchSkipped.current) {
      firstFetchSkipped.current = true;
      return;
    }
    void loadArtworks();
  }, [loadArtworks]);

  const hasActiveFilters = Boolean(
    q.trim() ||
      movement !== "all" ||
      century !== "all" ||
      mood !== "all" ||
      color !== "all" ||
      sort !== "featured",
  );

  return {
    items,
    meta,
    loading,
    error,
    dataSource,
    hasActiveFilters,
    reload: loadArtworks,
    resetFilters: resetAll,
  };
}
