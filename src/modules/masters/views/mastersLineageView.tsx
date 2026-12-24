"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import { MotionReveal } from "@/shared/components/motionReveal";
import type { LineageEra, MasterArtistDto } from "../model/masterTypes";
import { useMastersFilterStore } from "../store/useMastersFilterStore";
import { MasterDossierModal } from "../components/masterDossierModal";

interface MastersLineageViewProps {
  locale: Locale;
  masters: MasterArtistDto[];
}

const veiledAtmosphereBySlug: Record<string, string> = {
  "zdzislaw-beksinski": "/images/artworks/nocturne-cathedral-ash.jpg",
  "suguru-tanaka": "/images/artworks/nocturne-mist-sentinel.jpg",
};

const labels = {
  es: {
    title: "Maestros de la Penumbra",
    subtitle:
      "Conoce las mentes detrás de la sombra: su historia, su técnica y el hilo que une a los tenebristas barrocos con los mundos oníricos de Zdzisław Beksiński y Suguru Tanaka.",
    eras: {
      all: "Todos",
      contemporaryDark: "Surrealismo Oscuro",
      baroque: "Claroscuro Barroco",
      gothic: "Gótico & Ruina",
      symbolism: "Simbolismo",
    } as Record<LineageEra, string>,
    openDossier: "Leer monografía",
    officialSource: "Archivo oficial",
  },
  en: {
    title: "Masters of Shadow",
    subtitle:
      "Meet the minds behind the dark: their lives, their craft, and the thread linking baroque tenebrists to the haunted visions of Zdzisław Beksiński and Suguru Tanaka.",
    eras: {
      all: "All",
      contemporaryDark: "Dark Surrealism",
      baroque: "Baroque Chiaroscuro",
      gothic: "Gothic & Ruin",
      symbolism: "Symbolism",
    } as Record<LineageEra, string>,
    openDossier: "Read monograph",
    officialSource: "Official archive",
  },
} as const;

const eraOrder: LineageEra[] = [
  "all",
  "contemporaryDark",
  "gothic",
  "baroque",
  "symbolism",
];

export function MastersLineageView({
  locale,
  masters,
}: MastersLineageViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const { era, setEra, openMaster } = useMastersFilterStore();
  const t = labels[locale];

  const visibleMasters =
    era === "all" ? masters : masters.filter((m) => m.era === era);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
      <MotionReveal className="relative overflow-hidden pb-6 pt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[15vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.04] sm:text-[10vw] lg:text-[8rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Maestros" : "Masters"}
        </span>
        <h1 className="relative font-display text-4xl font-normal tracking-tight text-foreground sm:text-6xl">
          {t.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {t.subtitle}
        </p>
      </MotionReveal>

      {/* Quiet Tactile Era Filter with Gliding Selection Highlight */}
      <div
        role="tablist"
        aria-label={t.title}
        className="mt-4 flex flex-wrap items-center gap-2"
      >
        {eraOrder.map((key) => {
          const active = era === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setEra(key)}
              className={`relative cursor-pointer px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                active ? "text-gold" : "text-muted hover:text-foreground"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="masters-era-active"
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  className="absolute inset-0 bg-surface-elevated"
                />
              )}
              <span className="relative z-10">{t.eras[key]}</span>
            </button>
          );
        })}
      </div>

      {/* Borderless Flowing Editorial Grid with Fluid Layout Transitions */}
      <motion.div
        layout
        className="mt-10 grid gap-x-14 gap-y-12 pb-6 sm:mt-16 sm:gap-y-20 sm:pb-10 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {visibleMasters.map((master, idx) => {
            const veiledImage =
              veiledAtmosphereBySlug[master.slug] ??
              "/images/artworks/nocturne-monolith-veil.jpg";

            return (
              <motion.article
                layout
                key={master.slug}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 28, filter: "blur(5px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: -14, filter: "blur(4px)" }
                }
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col transition-transform duration-500 hover:-translate-y-1 ${
                  idx % 2 === 1 ? "md:translate-y-12" : ""
                }`}
              >
              {/* Completely Unframed Flowing Visual Plate */}
              <button
                type="button"
                onClick={() => openMaster(master)}
                className="relative block w-full cursor-pointer text-left"
              >
                {master.previewImagePath ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={master.previewImagePath}
                      alt={master.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover grayscale-[40%] transition-all duration-700 ease-out group-hover:scale-[1.035] group-hover:grayscale-0"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent"
                    />
                  </div>
                ) : (
                  /* Veiled Atmospheric Canvas Dissolving Organically into Obsidian */
                  <div className="relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden p-6 sm:p-8">
                    <Image
                      src={veiledImage}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="scale-110 object-cover opacity-55 blur-[12px] brightness-75 saturate-75 transition-all duration-700 ease-out group-hover:scale-115 group-hover:opacity-75 group-hover:blur-[9px]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.12)_0%,rgba(5,5,5,0.78)_78%,var(--bg)_100%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent"
                    />
                    <p className="relative z-10 font-display text-2xl italic leading-snug text-[#f3ede4]/92 transition-colors duration-300 group-hover:text-gold sm:text-[1.75rem]">
                      {master.epithet}
                    </p>
                  </div>
                )}
              </button>

              {/* Fluid Unboxed Typography Directly on Canvas */}
              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-3xl font-normal text-foreground transition-colors duration-300 group-hover:text-gold">
                      <button
                        type="button"
                        onClick={() => openMaster(master)}
                        className="cursor-pointer text-left"
                      >
                        {master.name}
                      </button>
                    </h2>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {master.lifespan}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold/85">
                    {master.country} · {master.movementLabel}
                  </p>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                    {master.biography}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => openMaster(master)}
                    className="cursor-pointer font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground/85 transition-colors hover:text-gold"
                  >
                    {t.openDossier} →
                  </button>

                  <a
                    href={master.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
                  >
                    <span>{t.officialSource}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <MasterDossierModal locale={locale} />
    </div>
  );
}
