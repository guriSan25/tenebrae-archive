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
          ? "Guardada en tu Atelier"
          : "Saved to your Atelier"
        : locale === "es"
          ? "Retirada de tu Atelier"
          : "Removed from your Atelier",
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
        className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center border backdrop-blur-md transition-all active:scale-95 ${
          saved
            ? "border-crimson bg-crimson text-[#faf6ee]"
            : "border-gold/35 bg-obsidian/75 text-[#f3ede4] hover:border-gold hover:text-gold"
        }`}
      >
        <Bookmark
          className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`}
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
      className={`inline-flex h-11 cursor-pointer items-center gap-2.5 border px-5 font-mono text-[10.5px] uppercase tracking-[0.2em] transition-all active:scale-[0.98] ${
        saved
          ? "border-crimson bg-crimson text-[#faf6ee]"
          : "border-border bg-transparent text-foreground hover:border-gold hover:text-gold"
      }`}
    >
      <Bookmark
        className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`}
        aria-hidden="true"
      />
      <span>{saved ? savedLabel : saveLabel}</span>
    </button>
  );
}
