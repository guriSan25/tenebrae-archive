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
          : { opacity: 0, y: 28, filter: "blur(4px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.78,
        delay: Math.min(index * 0.07, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex flex-col transition-transform duration-500 ease-out hover:-translate-y-1.5"
    >
      {/* Borderless Flowing Museum Canvas */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.04 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#080706]"
      >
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
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-45"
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
      </motion.div>

      {/* Sober Museum Wall Placard (Compact & Crisp on 2-Column Mobile) */}
      <div className="mt-3 flex flex-col sm:mt-4">
        <div className="flex items-baseline justify-between gap-2">
          <Link
            href={`/${locale}/archive/${artwork.slug}`}
            className="line-clamp-2 font-display text-lg font-normal leading-snug text-foreground transition-colors duration-300 group-hover:text-gold sm:text-2xl"
          >
            {artwork.title}
          </Link>
          <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.18em] text-muted sm:inline">
            {artwork.yearDisplay}
          </span>
        </div>

        <p className="mt-0.5 line-clamp-1 text-[11px] text-muted sm:mt-1 sm:text-xs">
          {artwork.artist}
          <span className="hidden sm:inline">
            {" "}
            · {dict.movements[artwork.movement] ?? artwork.movement}
          </span>
        </p>
      </div>
    </motion.article>
  );
}
