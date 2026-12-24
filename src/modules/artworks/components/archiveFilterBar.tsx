"use client";

import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { ArtworkFacets, ArtworkSort } from "../model/artworkTypes";
import { useArtworksFilterStore } from "../store/useArtworksFilterStore";
import { formatCenturyLabel } from "../utils/artworkFormatters";

interface ArchiveFilterBarProps {
  locale: Locale;
  dict: Dictionary["archive"];
  facets: ArtworkFacets;
  totalResults: number;
  hasActiveFilters: boolean;
  onReset: () => void;
}

export function ArchiveFilterBar({
  locale,
  dict,
  facets,
  totalResults,
  hasActiveFilters,
  onReset,
}: ArchiveFilterBarProps) {
  const {
    q,
    movement,
    century,
    mood,
    color,
    sort,
    setQuery,
    setMovement,
    setCentury,
    setMood,
    setColor,
    setSort,
  } = useArtworksFilterStore();

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs">
      {/* Row 1: Search + Selectors */}
      <div className="grid gap-3 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            aria-label={dict.searchPlaceholder}
            className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted focus:border-gold focus:outline-none"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={movement}
            onChange={(e) => setMovement(e.target.value)}
            aria-label={dict.movementLabel}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-gold focus:outline-none"
          >
            <option value="all">{dict.allMovements}</option>
            {facets.movements.map((mov) => (
              <option key={mov} value={mov}>
                {dict.movements[mov] ?? mov}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={century}
            onChange={(e) => setCentury(e.target.value)}
            aria-label={dict.dateLabel}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-gold focus:outline-none"
          >
            <option value="all">{dict.allCenturies}</option>
            {facets.centuries.map((c) => (
              <option key={c} value={c}>
                {formatCenturyLabel(c, locale)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as ArtworkSort)}
            aria-label={dict.sortLabel}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-gold focus:outline-none"
          >
            <option value="featured">{dict.sortOptions.featured}</option>
            <option value="oldest">{dict.sortOptions.oldest}</option>
            <option value="newest">{dict.sortOptions.newest}</option>
            <option value="title">{dict.sortOptions.title}</option>
          </select>
        </div>
      </div>

      {/* Row 2: Atmospheric Mood Pills + Dominant Pigment Swatches */}
      <div className="mt-4 flex flex-col justify-between gap-4 border-t border-border pt-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          <SlidersHorizontal
            className="mr-1 h-3.5 w-3.5 text-gold"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => setMood("all")}
            className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
              mood === "all"
                ? "bg-crimson text-[#faf6ee]"
                : "border border-border bg-background text-muted hover:border-gold hover:text-foreground"
            }`}
          >
            {dict.allMoods}
          </button>
          {facets.moods.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMood(m)}
              className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                mood === m
                  ? "bg-crimson text-[#faf6ee]"
                  : "border border-border bg-background text-muted hover:border-gold hover:text-foreground"
              }`}
            >
              {dict.moods[m] ?? m}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Pigment Swatches */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setColor("all")}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors ${
                color === "all"
                  ? "border border-gold bg-gold-soft text-gold"
                  : "border border-border text-muted hover:text-foreground"
              }`}
            >
              {dict.allColors}
            </button>
            {facets.colors.map((swatch) => {
              const active = color === swatch.key;
              return (
                <button
                  key={swatch.key}
                  type="button"
                  onClick={() => setColor(active ? "all" : swatch.key)}
                  title={dict.colors[swatch.key] ?? swatch.key}
                  aria-label={dict.colors[swatch.key] ?? swatch.key}
                  style={{ backgroundColor: swatch.hex }}
                  className={`h-6 w-6 rounded-full border transition-transform ${
                    active
                      ? "scale-125 border-foreground ring-2 ring-gold"
                      : "border-white/25 hover:scale-110"
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-xs text-muted">
            <strong className="text-foreground">{totalResults}</strong>{" "}
            {totalResults === 1 ? dict.resultsSingular : dict.resultsPlural}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-crimson hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{dict.resetFilters}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
