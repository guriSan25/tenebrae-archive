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

  const statueY = useTransform(scrollYProgress, [0, 1], [0, 86]);
  const statueScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.14]);

  const isEs = locale === "es";

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden border-b border-border bg-background"
    >
      {/* Atmospheric Mist + Subtle Architectural Vertical Axis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-14%] h-[460px] w-[680px] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px] dark:bg-white/[0.06]" />
        <div className="absolute inset-y-0 left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/15 to-transparent" />
        <div className="animate-mist absolute -bottom-24 left-1/2 h-[280px] w-[1040px] -translate-x-1/2 rounded-full bg-gradient-to-t from-foreground/[0.09] via-gold/[0.045] to-transparent blur-3xl dark:from-white/[0.08]" />
      </div>

      {/* Top Poetic Edition Strip */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-7 font-mono text-[10px] uppercase tracking-[0.3em] text-muted sm:px-8 lg:px-10"
      >
        <span>{dict.heroEdition}</span>
        <span className="hidden items-center gap-3 sm:inline-flex">
          <span className="h-[1px] w-8 bg-gold/45" />
          <span>{isEs ? "SALAS I — XXVI" : "GALLERIES I — XXVI"}</span>
        </span>
      </motion.div>

      {/* CENTER STAGE: Carved Cinzel Decorative Monument + Transparent PNG Winged Angel */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          style={
            prefersReducedMotion
              ? undefined
              : { y: titleY, opacity: titleOpacity }
          }
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-center"
        >
          <span className="font-gothic text-[clamp(3.3rem,13.5vw,12.2rem)] font-bold leading-none tracking-[0.12em] text-foreground/[0.12] dark:text-[#f3ede4]/[0.14]">
            TENEBRAE
          </span>
        </motion.div>

        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 34, scale: 0.95, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={
            prefersReducedMotion
              ? undefined
              : { y: statueY, scale: statueScale }
          }
          className="relative z-10 h-[55vh] min-h-[370px] max-h-[630px] w-full max-w-[510px]"
        >
          <Image
            src="/images/sculptures/angel-hero.png"
            alt="TENEBRAE Escultura Gótica Alada"
            fill
            unoptimized
            priority
            sizes="(max-width: 768px) 92vw, 510px"
            className="statue-mask-vertical object-contain drop-shadow-[0_28px_64px_rgba(0,0,0,0.9)]"
          />
        </motion.div>
      </div>

      {/* BOTTOM ASYMMETRIC EDITORIAL BAR */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 px-5 pb-10 sm:flex-row sm:items-end sm:px-8 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg"
        >
          <p className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.32em] text-gold">
            <span className="h-[1px] w-5 bg-crimson" />
            <span>
              {isEs ? "Arte nacido de la penumbra" : "Art Born from Shadow"}
            </span>
          </p>

          <h1 className="mt-3 font-display text-4xl font-normal leading-[1.06] tracking-tight text-foreground sm:text-5xl">
            {dict.heroTitleLine1}{" "}
            <span className="italic text-gold">{dict.heroTitleLine2}</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            {isEs
              ? "Claroscuro barroco, grabado gótico y surrealismo oscuro reunidos en una experiencia silenciosa de contemplación."
              : "Baroque chiaroscuro, gothic etching, and dark surrealism gathered in an unhurried sanctuary of contemplation."}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-8">
            <Link
              href={`/${locale}/archive`}
              className="group inline-flex items-center gap-2.5 border-b border-gold pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-foreground transition-colors hover:border-crimson hover:text-gold"
            >
              <span>{dict.exploreArchive}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={`/${locale}/masters`}
              className="group inline-flex items-center gap-2.5 border-b border-border pb-1.5 font-mono text-[11px] uppercase tracking-[0.24em] text-muted transition-colors hover:border-gold hover:text-foreground"
            >
              <span>{isEs ? "Linaje de Maestros" : "Lineage of Masters"}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>

        <motion.a
          href="#sanctuary"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="group hidden flex-col items-center gap-3 font-mono text-[9.5px] uppercase tracking-[0.34em] text-muted transition-colors hover:text-gold sm:inline-flex"
        >
          <span>{isEs ? "Descender" : "Descend"}</span>
          <span className="flex flex-col items-center">
            <span className="h-10 w-[1px] bg-gradient-to-b from-gold/70 to-transparent transition-all duration-500 group-hover:h-12" />
            <ArrowDown
              className="-mt-1 h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-y-1"
              aria-hidden="true"
            />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
