"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";

interface HeroGalleryShowcaseProps {
  locale: Locale;
  dict: Dictionary["home"];
}

export function HeroGalleryShowcase({
  locale,
  dict,
}: HeroGalleryShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const statueY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const statueScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const gothicWordY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const gothicWordOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const isEs = locale === "es";

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-border bg-background"
    >
      {/* Subtle atmospheric mist + chiaroscuro top rim light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-12%] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gold/10 blur-[130px] dark:bg-white/[0.06]" />
        <div className="animate-mist absolute -bottom-24 left-1/2 h-[260px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-t from-foreground/[0.09] via-gold/[0.04] to-transparent blur-3xl dark:from-white/[0.08]" />
      </div>

      {/* Top Subtle Editorial Coordinate Strip */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-7 font-mono text-[10px] uppercase tracking-[0.26em] text-muted sm:px-8 lg:px-10">
        <span>{dict.heroEdition}</span>
        <span className="hidden sm:inline">
          {isEs ? "COLECCIÓN GLOBAL · XXVI OBRAS" : "GLOBAL COLLECTION · XXVI WORKS"}
        </span>
      </div>

      {/* CENTER STAGE: Monumental Gothic Blackletter Backdrop + Transparent PNG Angel Sculpture */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-6">
        {/* Giant Gothic Blackletter Wordmark BEHIND the transparent PNG sculpture */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: gothicWordY, opacity: gothicWordOpacity }
          }
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
        >
          <span className="font-gothic text-[clamp(5.2rem,19.5vw,17.5rem)] leading-none tracking-tight text-foreground/[0.11] dark:text-white/[0.12]">
            Nocturne
          </span>
        </motion.div>

        {/* Transparent PNG Winged Gothic Angel Cutout */}
        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 28, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          style={
            prefersReducedMotion
              ? undefined
              : { y: statueY, scale: statueScale }
          }
          className="relative z-10 h-[56vh] min-h-[380px] max-h-[640px] w-full max-w-[520px]"
        >
          <Image
            src="/images/sculptures/angel-hero.png"
            alt="Nocturne Gothic Winged Sculpture"
            fill
            unoptimized
            priority
            sizes="(max-width: 768px) 92vw, 520px"
            className="statue-mask-vertical object-contain drop-shadow-[0_24px_55px_rgba(0,0,0,0.85)]"
          />
        </motion.div>
      </div>

      {/* BOTTOM ASYMMETRIC EDITORIAL BAR (Matches Video Composition) */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-5 pb-9 sm:flex-row sm:items-end sm:px-8 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
            {isEs ? "Arte nacido de la penumbra" : "Art Born from Darkness"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-4xl">
            {dict.heroTitleLine1}{" "}
            <span className="italic text-gold">{dict.heroTitleLine2}</span>
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
            {isEs
              ? "Claroscuro barroco, surrealismo oscuro y pintura gótica universal en un archivo digital sin ruido."
              : "Baroque chiaroscuro, dark surrealism, and timeless gothic painting curated in quiet darkness."}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-6">
            <Link
              href={`/${locale}/archive`}
              className="group inline-flex items-center gap-2 border-b border-gold pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:border-crimson hover:text-gold"
            >
              <span>{dict.exploreArchive}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={`/${locale}/masters`}
              className="group inline-flex items-center gap-2 border-b border-border pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors hover:border-gold hover:text-foreground"
            >
              <span>{isEs ? "Maestros & Linaje" : "Masters & Lineage"}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>

        <a
          href="#sanctuary"
          className="group hidden items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted transition-colors hover:text-gold sm:inline-flex"
        >
          <span>{isEs ? "Descender" : "Scroll"}</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
