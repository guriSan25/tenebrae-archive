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
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-3.5 transition-[border-color,box-shadow] duration-300 hover:border-gold/55 hover:shadow-2xl"
    >
      {/* Framed Painting Viewport */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border/80 bg-[#0b0908]">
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
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
          />
        </Link>

        {/* Top-left Catalogue Stamp */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-gold/35 bg-obsidian/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-parchment backdrop-blur-sm">
          {artwork.catalogueCode}
        </span>

        {/* Top-right Save to Atelier */}
        <div className="absolute right-3 top-3 z-10">
          <SaveArtworkButton
            slug={artwork.slug}
            artworkTitle={artwork.title}
            locale={locale}
            saveLabel={dict.saveToAtelier}
            savedLabel={dict.savedInAtelier}
            compact
          />
        </div>

        {/* Bottom palette swatch + year */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-parchment/90">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/75 px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-sm">
            <span
              style={{ backgroundColor: artwork.dominantColorHex }}
              className="h-2.5 w-2.5 rounded-full border border-white/40"
            />
            {dict.movements[artwork.movement] ?? artwork.movement}
          </span>
          <span className="font-mono text-[10px] font-semibold text-gold">
            {artwork.yearDisplay}
          </span>
        </div>
      </div>

      {/* Museum Placard Footer */}
      <div className="mt-4 flex flex-1 flex-col justify-between px-1">
        <div>
          <Link
            href={`/${locale}/archive/${artwork.slug}`}
            className="block font-display text-2xl font-semibold leading-snug text-foreground transition-colors group-hover:text-gold"
          >
            {artwork.title}
          </Link>
          <p className="mt-1 text-xs font-medium text-muted">
            {artwork.artist} · {artwork.originRegion}
          </p>
          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted/90">
            {artwork.summary}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {dict.moods[artwork.mood] ?? artwork.mood}
          </span>
          <Link
            href={`/${locale}/archive/${artwork.slug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-gold transition-colors hover:text-crimson"
          >
            <span>{dict.inspectWork}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
