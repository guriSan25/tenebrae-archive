"use client";

import { motion } from "framer-motion";
import { ChevronDown, RotateCcw, Search } from "lucide-react";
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
    <div className="space-y-5">
      {/* Unified Floating Editorial Bar — Zero Stacked Lines */}
      <div className="grid items-center gap-3 bg-surface/80 p-3 sm:p-3.5 lg:grid-cols-12 lg:gap-0">
        {/* Search Input */}
        <div className="relative lg:col-span-5 lg:pr-4">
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

        {/* Clean Borderless Custom-Chevron Selectors */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:col-span-7 lg:divide-x lg:divide-border/50">
          <div className="relative lg:px-3">
            <select
              value={movement}
              onChange={(e) => setMovement(e.target.value)}
              aria-label={dict.movementLabel}
              className="h-10 w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-7 font-mono text-[10.5px] uppercase tracking-[0.16em] text-foreground/90 transition-colors hover:text-gold focus:outline-none [&>option]:bg-background [&>option]:text-foreground"
            >
              <option value="all">{dict.allMovements}</option>
              {facets.movements.map((mov) => (
                <option key={mov} value={mov}>
                  {dict.movements[mov] ?? mov}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted lg:right-4"
              aria-hidden="true"
            />
          </div>

          <div className="relative lg:px-3">
            <select
              value={century}
              onChange={(e) => setCentury(e.target.value)}
              aria-label={dict.dateLabel}
              className="h-10 w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-7 font-mono text-[10.5px] uppercase tracking-[0.16em] text-foreground/90 transition-colors hover:text-gold focus:outline-none [&>option]:bg-background [&>option]:text-foreground"
            >
              <option value="all">{dict.allCenturies}</option>
              {facets.centuries.map((c) => (
                <option key={c} value={c}>
                  {formatCenturyLabel(c, locale)}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted lg:right-4"
              aria-hidden="true"
            />
          </div>

          <div className="relative lg:pl-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as ArtworkSort)}
              aria-label={dict.sortLabel}
              className="h-10 w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-7 font-mono text-[10.5px] uppercase tracking-[0.16em] text-foreground/90 transition-colors hover:text-gold focus:outline-none [&>option]:bg-background [&>option]:text-foreground"
            >
              <option value="featured">{dict.sortOptions.featured}</option>
              <option value="oldest">{dict.sortOptions.oldest}</option>
              <option value="newest">{dict.sortOptions.newest}</option>
              <option value="title">{dict.sortOptions.title}</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Quiet Second Row: Gliding Atmosphere Chips + Pigment Jewels + Count */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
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
          {/* Pigment Swatches */}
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
