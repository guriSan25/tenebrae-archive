"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";

interface ReelFrame {
  slug: string;
  image: string;
  titleEs: string;
  titleEn: string;
  captionEs: string;
  captionEn: string;
  panFrom: { x: string; scale: number };
  panTo: { x: string; scale: number };
}

const reelFrames: ReelFrame[] = [
  {
    slug: "nocturne-cathedral-ash",
    image: "/images/artworks/nocturne-cathedral-ash.jpg",
    titleEs: "Catedral de Ceniza",
    titleEn: "Cathedral of Ash",
    captionEs: "Arquitectura ósea · Estudio original",
    captionEn: "Ossuary architecture · Original study",
    panFrom: { x: "-2%", scale: 1.04 },
    panTo: { x: "2.5%", scale: 1.13 },
  },
  {
    slug: "nocturne-mist-sentinel",
    image: "/images/artworks/nocturne-mist-sentinel.jpg",
    titleEs: "Centinela en la Niebla",
    titleEn: "Sentinel in the Mist",
    captionEs: "Neo-gótico atmosférico · Estudio original",
    captionEn: "Atmospheric neo-gothic · Original study",
    panFrom: { x: "2.5%", scale: 1.05 },
    panTo: { x: "-2%", scale: 1.13 },
  },
  {
    slug: "piranesi-imaginary-prison",
    image: "/images/artworks/piranesi-imaginary-prison.jpg",
    titleEs: "Prisiones Imaginarias",
    titleEn: "Imaginary Prisons",
    captionEs: "Giovanni Battista Piranesi · c. 1761",
    captionEn: "Giovanni Battista Piranesi · c. 1761",
    panFrom: { x: "-2.5%", scale: 1.06 },
    panTo: { x: "2%", scale: 1.14 },
  },
  {
    slug: "nocturne-abyss-stairway",
    image: "/images/artworks/nocturne-abyss-stairway.jpg",
    titleEs: "Escalinata hacia el Abismo",
    titleEn: "Stairway to the Abyss",
    captionEs: "Surrealismo oscuro · Estudio original",
    captionEn: "Dark surrealism · Original study",
    panFrom: { x: "2%", scale: 1.04 },
    panTo: { x: "-2.5%", scale: 1.13 },
  },
  {
    slug: "nocturne-monolith-veil",
    image: "/images/artworks/nocturne-monolith-veil.jpg",
    titleEs: "El Velo del Monolito",
    titleEn: "Veil of the Monolith",
    captionEs: "Claroscuro mineral · Estudio original",
    captionEn: "Mineral chiaroscuro · Original study",
    panFrom: { x: "-2%", scale: 1.05 },
    panTo: { x: "2%", scale: 1.13 },
  },
  {
    slug: "nocturne-eclipse-marsh",
    image: "/images/artworks/nocturne-eclipse-marsh.jpg",
    titleEs: "Pantano bajo Eclipse",
    titleEn: "Marsh Beneath Eclipse",
    captionEs: "Nocturno abismal · Estudio original",
    captionEn: "Abyssal nocturne · Original study",
    panFrom: { x: "2.5%", scale: 1.04 },
    panTo: { x: "-2%", scale: 1.13 },
  },
];

const FRAME_DURATION_MS = 4600;

interface CinematicReelShowcaseProps {
  locale: Locale;
}

export function CinematicReelShowcase({ locale }: CinematicReelShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const isEs = locale === "es";
  const current = reelFrames[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reelFrames.length);
    }, FRAME_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full"
    >
      {/* MAIN HORIZONTAL CINEMATIC PROJECTION STAGE (Ken Burns Film Feel — Zero Borders) */}
      <Link
        href={`/${locale}/archive/${current.slug}`}
        className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#050505]"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={current.slug}
            initial={
              prefersReducedMotion
                ? false
                : {
                    opacity: 0,
                    scale: current.panFrom.scale,
                    x: current.panFrom.x,
                  }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: current.panTo.scale,
                    x: current.panTo.x,
                  }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: "easeInOut" },
              scale: { duration: FRAME_DURATION_MS / 1000 + 1.2, ease: "linear" },
              x: { duration: FRAME_DURATION_MS / 1000 + 1.2, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={isEs ? current.titleEs : current.titleEn}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Soft Perimeter Vignette So Film Stage Melts Organically Into Obsidian */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_36%,rgba(5,5,5,0.88)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/45 to-transparent"
        />

        {/* Quiet Floating Film Frame Caption */}
        <div className="absolute inset-x-5 bottom-4 z-10 flex items-end justify-between gap-4 sm:inset-x-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`caption-${current.slug}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-gold/90">
                0{activeIndex + 1} / 0{reelFrames.length} ·{" "}
                {isEs ? current.captionEs : current.captionEn}
              </p>
              <p className="mt-1 font-display text-xl font-normal text-[#f3ede4] transition-colors group-hover:text-gold sm:text-3xl">
                {isEs ? current.titleEs : current.titleEn}
              </p>
            </motion.div>
          </AnimatePresence>

          <span className="hidden items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#f3ede4]/70 transition-colors group-hover:text-gold sm:inline-flex">
            <span>{isEs ? "Contemplar" : "Inspect"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* HORIZONTAL FILMSTRIP SEQUENCE RIBBON BELOW (3x2 touch grid on mobile, 6-frame strip on tablet+) */}
      <div className="relative mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5">
        {reelFrames.map((frame, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={frame.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={isEs ? frame.titleEs : frame.titleEn}
              className="group/thumb relative cursor-pointer overflow-hidden bg-[#050505] text-left focus:outline-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={frame.image}
                  alt={isEs ? frame.titleEs : frame.titleEn}
                  fill
                  unoptimized
                  sizes="120px"
                  className={`object-cover transition-all duration-500 ${
                    isActive
                      ? "scale-105 grayscale-0 brightness-100"
                      : "grayscale brightness-50 opacity-60 group-hover/thumb:grayscale-0 group-hover/thumb:opacity-90 group-hover/thumb:brightness-85"
                  }`}
                />
              </div>

              {/* Animated Golden Film Progress Line Under Active Frame */}
              <div className="mt-1.5 h-[1.5px] w-full overflow-hidden bg-border/50">
                {isActive && (
                  <motion.div
                    key={`progress-${activeIndex}-${paused ? "p" : "r"}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0.35 : 1 }}
                    transition={{
                      duration: paused ? 0.25 : FRAME_DURATION_MS / 1000,
                      ease: "linear",
                    }}
                    className="h-full origin-left bg-gold"
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
