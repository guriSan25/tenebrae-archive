"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { SaveArtworkButton } from "@/modules/collections";
import type { ArtworkDto } from "../model/artworkTypes";

interface ArtworkCardProps {
  artwork: ArtworkDto;
  locale: Locale;
  dict: Dictionary["archive"];
  index?: number;
}

export function ArtworkCard({
  artwork,
  locale,
  dict,
  index = 0,
}: ArtworkCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 22, filter: "blur(3px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex flex-col"
    >
      {/* Clean Museum Canvas Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border/75 bg-[#080706] transition-colors duration-500 group-hover:border-gold/55">
        <Link
          href={`/${locale}/archive/${artwork.slug}`}
          className="relative block h-full w-full"
        >
          <Image
            src={artwork.imagePath}
            alt={`${artwork.title} — ${artwork.artist}`}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-45 transition-opacity duration-500 group-hover:opacity-65"
          />
        </Link>

        {/* Discreet Bookmark Revealed Quietly on Hover */}
        <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 focus-within:opacity-100 group-hover:opacity-100">
          <SaveArtworkButton
            slug={artwork.slug}
            artworkTitle={artwork.title}
            locale={locale}
            saveLabel={dict.saveToAtelier}
            savedLabel={dict.savedInAtelier}
            compact
          />
        </div>
      </div>

      {/* Sober Museum Wall Placard (Clean Hierarchy, Zero Clutter) */}
      <div className="mt-4 flex flex-col">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            href={`/${locale}/archive/${artwork.slug}`}
            className="font-display text-2xl font-normal leading-snug text-foreground transition-colors duration-300 group-hover:text-gold"
          >
            {artwork.title}
          </Link>
          <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-muted">
            {artwork.yearDisplay}
          </span>
        </div>

        <p className="mt-1 text-xs text-muted">
          {artwork.artist} · {dict.movements[artwork.movement] ?? artwork.movement}
        </p>
      </div>
    </motion.article>
  );
}
