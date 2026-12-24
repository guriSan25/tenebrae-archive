"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Compass, Ticket } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { ArtworkDto } from "@/modules/artworks/model/artworkTypes";
import { EditorialButton } from "@/shared/components/editorialButton";

interface HeroGalleryShowcaseProps {
  locale: Locale;
  dict: Dictionary["home"];
  heroWorks: ArtworkDto[];
}

export function HeroGalleryShowcase({
  locale,
  dict,
  heroWorks,
}: HeroGalleryShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const works = heroWorks.slice(0, 3);
  const current = works[activeIndex] ?? heroWorks[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-parchment-grain">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-crimson/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Typographic Stage */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rotate-45 bg-crimson"
              />
              <span>{dict.heroEdition}</span>
            </p>

            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-[4.4rem]">
              {dict.heroTitleLine1}
              <span className="mt-1 block italic text-gold">
                {dict.heroTitleLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {dict.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href={`/${locale}/archive`}>
                <EditorialButton size="lg">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.exploreArchive}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </EditorialButton>
              </Link>
              <Link href={`/${locale}/exhibitions`}>
                <EditorialButton variant="outline" size="lg">
                  <Ticket className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>{dict.bookExhibition}</span>
                </EditorialButton>
              </Link>
            </div>

            {/* Interactive Masterpiece Selector Dots */}
            {works.length > 1 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
                {works.map((work, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={work.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                        active
                          ? "border-gold bg-gold-soft text-gold"
                          : "border-border bg-surface/80 text-muted hover:border-gold/60 hover:text-foreground"
                      }`}
                    >
                      0{idx + 1} · {work.artist.split(" ").slice(-1)[0]}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Right Ornate Museum Frame Stage */}
          {current && (
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="museum-frame relative mx-auto max-w-md overflow-hidden rounded-2xl border border-gold/40 bg-surface p-3.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0a0807]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.slug}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 1.04 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }
                      }
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={current.imagePath}
                        alt={`${current.title} — ${current.artist}`}
                        fill
                        unoptimized
                        priority
                        sizes="(max-width: 1024px) 100vw, 440px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Museum Brass Placard */}
                <Link
                  href={`/${locale}/archive/${current.slug}`}
                  className="group mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-border bg-background/85 px-4 py-3 transition-colors hover:border-gold"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-gold">
                      {current.catalogueCode} · {current.yearDisplay}
                    </p>
                    <p className="truncate font-display text-lg font-semibold text-foreground group-hover:text-gold">
                      {current.title}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {current.artist}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
