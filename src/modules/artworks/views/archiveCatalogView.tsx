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
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
      <header className="relative overflow-hidden border-b border-border pb-12 pt-4">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[16vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.045] sm:text-[11vw] lg:text-[8.5rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Colección" : "Collection"}
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold">
          TENEBRAE · {locale === "es" ? "CATÁLOGO PERMANENTE" : "PERMANENT CATALOGUE"}
        </p>
        <h1 className="relative mt-4 font-display text-4xl font-light tracking-tight text-foreground sm:text-6xl">
          {dict.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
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

      <div className="mt-12">
        {loading ? (
          <ArchiveGridSkeleton count={6} />
        ) : items.length === 0 ? (
          <div className="border border-border bg-surface/40 p-14 text-center">
            <h2 className="font-display text-3xl font-light text-foreground">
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
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
