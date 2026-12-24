"use client";

import { Bookmark } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import { useToastStore } from "@/shared/store/useToastStore";
import { useCollectionsStore } from "../store/useCollectionsStore";

interface SaveArtworkButtonProps {
  slug: string;
  artworkTitle: string;
  locale: Locale;
  saveLabel: string;
  savedLabel: string;
  compact?: boolean;
}

export function SaveArtworkButton({
  slug,
  artworkTitle,
  locale,
  saveLabel,
  savedLabel,
  compact = false,
}: SaveArtworkButtonProps) {
  const saved = useCollectionsStore((s) => s.savedSlugs.includes(slug));
  const toggleSavedArtwork = useCollectionsStore((s) => s.toggleSavedArtwork);
  const pushToast = useToastStore((s) => s.pushToast);

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const nowSaved = toggleSavedArtwork(slug);
    pushToast({
      variant: nowSaved ? "success" : "info",
      title: nowSaved
        ? locale === "es"
          ? "Guardada en Mi Atelier"
          : "Saved to My Atelier"
        : locale === "es"
          ? "Quitada de Mi Atelier"
          : "Removed from My Atelier",
      description: artworkTitle,
    });
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={saved ? savedLabel : saveLabel}
        aria-pressed={saved}
        className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all active:scale-95 ${
          saved
            ? "border-crimson bg-crimson text-[#faf6ee] shadow-md"
            : "border-gold/35 bg-obsidian/75 text-[#f1e9dc] hover:border-gold hover:text-gold"
        }`}
      >
        <Bookmark
          className={`h-4 w-4 ${saved ? "fill-current" : ""}`}
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-xs font-semibold transition-all active:scale-[0.98] ${
        saved
          ? "border-crimson bg-crimson text-[#faf6ee] shadow-sm"
          : "border-border bg-surface text-foreground hover:border-gold hover:text-gold"
      }`}
    >
      <Bookmark
        className={`h-4 w-4 ${saved ? "fill-current" : ""}`}
        aria-hidden="true"
      />
      <span>{saved ? savedLabel : saveLabel}</span>
    </button>
  );
}
