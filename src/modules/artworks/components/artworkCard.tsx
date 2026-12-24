"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col"
    >
      {/* Pure Architectural Museum Canvas (NO rounded SaaS wrapper box!) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border/80 bg-[#080706] transition-colors duration-500 group-hover:border-gold/60">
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
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-55 transition-opacity duration-500 group-hover:opacity-75"
          />
        </Link>

        {/* Discreet Save Bookmark revealed cleanly on top-right */}
        <div className="absolute right-3 top-3 z-10 opacity-85 transition-opacity group-hover:opacity-100">
          <SaveArtworkButton
            slug={artwork.slug}
            artworkTitle={artwork.title}
            locale={locale}
            saveLabel={dict.saveToAtelier}
            savedLabel={dict.savedInAtelier}
            compact
          />
        </div>

        {/* Minimalist Bottom Catalogue Stamp */}
        <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-parchment/85">
          <span>{artwork.catalogueCode}</span>
          <span className="text-gold">{artwork.yearDisplay}</span>
        </div>
      </div>

      {/* Minimalist Gallery Wall Placard Directly on Background */}
      <div className="mt-4 flex flex-1 flex-col justify-between border-t border-border/70 pt-3.5">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span
                style={{ backgroundColor: artwork.dominantColorHex }}
                className="h-2 w-2 rounded-full border border-white/30"
              />
              {dict.movements[artwork.movement] ?? artwork.movement}
            </span>
            <span>{dict.moods[artwork.mood] ?? artwork.mood}</span>
          </div>

          <Link
            href={`/${locale}/archive/${artwork.slug}`}
            className="mt-2 block font-display text-2xl font-medium leading-snug text-foreground transition-colors duration-300 group-hover:text-gold"
          >
            {artwork.title}
          </Link>

          <p className="mt-0.5 text-xs text-muted">
            {artwork.artist} · {artwork.originRegion}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <Link
            href={`/${locale}/archive/${artwork.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-crimson"
          >
            <span>{dict.inspectWork}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
