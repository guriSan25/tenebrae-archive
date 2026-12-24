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
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-16 lg:px-12">
      <header className="relative overflow-hidden pb-6 pt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[15vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.04] sm:text-[10vw] lg:text-[8rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Colección" : "Collection"}
        </span>
        <h1 className="relative font-display text-4xl font-normal tracking-tight text-foreground sm:text-6xl">
          {dict.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </header>

      <div className="mt-6">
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
        <div className="mt-8">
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

      <div className="mt-8 sm:mt-12">
        {loading ? (
          <ArchiveGridSkeleton count={6} />
        ) : items.length === 0 ? (
          <div className="border border-border bg-surface/40 p-10 text-center sm:p-14">
            <h2 className="font-display text-2xl font-light text-foreground sm:text-3xl">
              {dict.emptyTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              {dict.emptyDescription}
            </p>
            <div className="mt-6">
              <EditorialButton variant="outline" onClick={resetFilters}>
                {dict.resetFilters}
              </EditorialButton>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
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
