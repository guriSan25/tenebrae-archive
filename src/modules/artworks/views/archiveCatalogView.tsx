"use client";

import { RefreshCw } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { PaginationMeta } from "@/shared/services/apiEnvelope";
import { ArchiveGridSkeleton } from "@/shared/components/artworkSkeletons";
import { EditorialAlert } from "@/shared/components/editorialAlert";
import { EditorialButton } from "@/shared/components/editorialButton";
import { PaginationControls } from "@/shared/components/paginationControls";
import type {
  ArtworkDto,
  ArtworkFacets,
  ArtworkSort,
} from "../model/artworkTypes";
import { useArtworksCatalog } from "../hooks/useArtworksCatalog";
import { useArtworksFilterStore } from "../store/useArtworksFilterStore";
import { ArchiveFilterBar } from "../components/archiveFilterBar";
import { ArtworkCard } from "../components/artworkCard";

interface ArchiveCatalogViewProps {
  locale: Locale;
  dict: Dictionary["archive"];
  facets: ArtworkFacets;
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

export function ArchiveCatalogView({
  locale,
  dict,
  facets,
  initialItems,
  initialMeta,
  initialFilters,
}: ArchiveCatalogViewProps) {
  const setPage = useArtworksFilterStore((s) => s.setPage);
  const {
    items,
    meta,
    loading,
    error,
    hasActiveFilters,
    reload,
    resetFilters,
  } = useArtworksCatalog({
    locale,
    initialItems,
    initialMeta,
    initialFilters,
  });

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {dict.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </header>

      <div className="mt-8">
        <ArchiveFilterBar
          locale={locale}
          dict={dict}
          facets={facets}
          totalResults={meta.total}
          hasActiveFilters={hasActiveFilters}
          onReset={resetFilters}
        />
      </div>

      {error && (
        <div className="mt-6">
          <EditorialAlert variant="error" title={dict.errorTitle}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span>{dict.errorDescription}</span>
              <EditorialButton size="sm" onClick={() => void reload()}>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.retry}</span>
              </EditorialButton>
            </div>
          </EditorialAlert>
        </div>
      )}

      <div className="mt-8">
        {loading ? (
          <ArchiveGridSkeleton count={6} />
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {dict.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              {dict.emptyDescription}
            </p>
            <div className="mt-5">
              <EditorialButton variant="outline" onClick={resetFilters}>
                {dict.resetFilters}
              </EditorialButton>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((artwork, index) => (
              <ArtworkCard
                key={artwork.slug}
                artwork={artwork}
                locale={locale}
                dict={dict}
                index={index}
              />
            ))}
          </div>
        )}
      </div>

      <PaginationControls
        page={meta.page}
        totalPages={meta.totalPages}
        onPageChange={handlePageChange}
        prevLabel={dict.prevPage}
        nextLabel={dict.nextPage}
        pageOfLabel={dict.pageOf}
      />
    </div>
  );
}
