"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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

const labels = {
  es: {
    title: "Maestros de la Penumbra",
    subtitle:
      "Biografías, técnicas y obras comentadas desde el claroscuro barroco y el grabado gótico hasta el surrealismo oscuro de Zdzisław Beksiński y Suguru Tanaka.",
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
      "Biographies, painterly methods, and commented works tracing the lineage from baroque chiaroscuro and gothic etching to Zdzisław Beksiński and Suguru Tanaka.",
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
      <MotionReveal className="relative overflow-hidden border-b border-border pb-10 pt-2">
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

      {/* Quiet Era Filter Line */}
      <div
        role="tablist"
        aria-label={t.title}
        className="flex flex-wrap items-center gap-7 border-b border-border py-5"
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
              className={`relative cursor-pointer pb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                active
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {t.eras[key]}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gold"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Sober Uncluttered Museum Plates */}
      <div className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
        {visibleMasters.map((master, idx) => (
          <motion.article
            key={master.slug}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 22, filter: "blur(3px)" }
            }
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              delay: Math.min(idx * 0.07, 0.28),
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group flex flex-col"
          >
            {/* Visual Plate: Pure Artwork OR Quiet Monolithic Quote */}
            <button
              type="button"
              onClick={() => openMaster(master)}
              className="relative block w-full cursor-pointer text-left"
            >
              {master.previewImagePath ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border/80 bg-[#050505] transition-colors duration-500 group-hover:border-gold/55">
                  <Image
                    src={master.previewImagePath}
                    alt={master.name}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale-[45%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden border border-border/80 bg-[#0a0908] p-7 text-[#f3ede4] transition-colors duration-500 group-hover:border-gold/55 sm:p-9">
                  <div
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle at 85% 15%, ${master.accentHex}24, transparent 60%)`,
                    }}
                    className="pointer-events-none absolute inset-0"
                  />
                  <p className="relative font-display text-2xl italic leading-snug text-[#f3ede4]/92 sm:text-[1.7rem]">
                    {master.epithet}
                  </p>
                </div>
              )}
            </button>

            {/* Clean Typography Directly Below — Zero Badge Noise */}
            <div className="mt-5 flex flex-1 flex-col justify-between">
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

                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold/90">
                  {master.country} · {master.movementLabel}
                </p>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                  {master.biography}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                <button
                  type="button"
                  onClick={() => openMaster(master)}
                  className="cursor-pointer font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:text-gold"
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
        ))}
      </div>

      <MasterDossierModal locale={locale} />
    </div>
  );
}
