"use client";

import { useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialSelect } from "@/shared/components/editorialSelect";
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

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const movementOptions = [
    { value: "all", label: dict.allMovements },
    ...facets.movements.map((mov) => ({
      value: mov,
      label: dict.movements[mov] ?? mov,
    })),
  ];

  const centuryOptions = [
    { value: "all", label: dict.allCenturies },
    ...facets.centuries.map((c) => ({
      value: c,
      label: formatCenturyLabel(c, locale),
    })),
  ];

  const sortOptions = [
    { value: "featured", label: dict.sortOptions.featured },
    { value: "oldest", label: dict.sortOptions.oldest },
    { value: "newest", label: dict.sortOptions.newest },
    { value: "title", label: dict.sortOptions.title },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Unified Floating Editorial Bar — Collapsible Filters on Mobile */}
      <div className="grid items-center gap-3 bg-surface/80 p-2.5 sm:p-3.5 lg:grid-cols-12 lg:gap-0">
        {/* Search Input + Mobile Filter Toggle */}
        <div className="flex items-center gap-2 lg:col-span-5 lg:pr-4">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold/80"
              aria-hidden="true"
            />
            <input
              type="search"
              value={q}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.searchPlaceholder}
              aria-label={dict.searchPlaceholder}
              className="h-10 w-full bg-transparent pl-9 pr-3 text-sm text-foreground placeholder:text-muted/75 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 border px-3 font-mono text-[9.5px] uppercase tracking-[0.2em] transition-colors lg:hidden ${
              mobileFiltersOpen || hasActiveFilters
                ? "border-gold/70 text-gold"
                : "border-border/70 text-muted"
            }`}
          >
            <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
            <span>{locale === "es" ? "Filtros" : "Filters"}</span>
          </button>
        </div>

        {/* Bespoke Animated Dropdowns (Hidden until toggled on Mobile, always visible on Desktop) */}
        <div
          className={`${
            mobileFiltersOpen ? "grid" : "hidden"
          } grid-cols-1 gap-2 border-t border-border/50 pt-2 sm:grid-cols-3 lg:col-span-7 lg:grid lg:divide-x lg:divide-border/50 lg:border-t-0 lg:pt-0`}
        >
          <div className="lg:px-2">
            <EditorialSelect
              value={movement}
              onChange={setMovement}
              options={movementOptions}
              ariaLabel={dict.movementLabel}
            />
          </div>

          <div className="lg:px-2">
            <EditorialSelect
              value={century}
              onChange={setCentury}
              options={centuryOptions}
              ariaLabel={dict.dateLabel}
            />
          </div>

          <div className="lg:pl-2">
            <EditorialSelect
              value={sort}
              onChange={(val) => setSort(val as ArtworkSort)}
              options={sortOptions}
              ariaLabel={dict.sortLabel}
              align="right"
            />
          </div>
        </div>
      </div>

      {/* Quiet Second Row: Horizontal Swipeable Atmospheres on Mobile + Pigments */}
      <div
        className={`${
          mobileFiltersOpen ? "flex" : "hidden"
        } flex-col justify-between gap-4 lg:flex lg:flex-row lg:items-center`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMood("all")}
            className={`relative cursor-pointer px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
              mood === "all"
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {mood === "all" && (
              <motion.span
                layoutId="archive-mood-active"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="absolute inset-0 bg-surface-elevated"
              />
            )}
            <span className="relative z-10">{dict.allMoods}</span>
          </button>
          {facets.moods.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMood(m)}
              className={`relative cursor-pointer px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                mood === m ? "text-gold" : "text-muted hover:text-foreground"
              }`}
            >
              {mood === m && (
                <motion.span
                  layoutId="archive-mood-active"
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  className="absolute inset-0 bg-surface-elevated"
                />
              )}
              <span className="relative z-10">{dict.moods[m] ?? m}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2.5">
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
                  className={`h-3.5 w-3.5 cursor-pointer rounded-full transition-all duration-300 ${
                    active
                      ? "scale-125 ring-2 ring-gold ring-offset-2 ring-offset-background"
                      : "opacity-75 ring-1 ring-white/20 hover:scale-115 hover:opacity-100"
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
            <strong className="font-semibold text-foreground">
              {totalResults}
            </strong>{" "}
            {totalResults === 1 ? dict.resultsSingular : dict.resultsPlural}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold transition-colors hover:text-foreground"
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
