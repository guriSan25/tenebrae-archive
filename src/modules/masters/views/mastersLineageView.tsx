"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, ExternalLink, Lock, Sparkles } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import { EditorialBadge } from "@/shared/components/editorialBadge";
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
    title: "Maestros & Linaje de la Penumbra",
    subtitle:
      "Historias, técnicas y obras emblemáticas comentadas que trazan la evolución del claroscuro y el grabado gótico hasta el surrealismo oscuro de Zdzisław Beksiński y Suguru Tanaka.",
    eras: {
      all: "Todo el linaje",
      contemporaryDark: "Surrealismo Oscuro (XX–XXI)",
      baroque: "Claroscuro Barroco",
      gothic: "Gótico & Ruina",
      symbolism: "Simbolismo",
    } as Record<LineageEra, string>,
    openDossier: "Leer historia y obras comentadas",
    worksCount: "obras comentadas",
    protectedTag: "Ficha crítica · Enlace oficial",
    cc0Tag: "Obra CC0 en archivo",
  },
  en: {
    title: "Masters & Lineage of Shadow",
    subtitle:
      "Biographies, painterly techniques, and commented masterworks tracing the thread from baroque chiaroscuro and gothic etching to the dark surrealism of Zdzisław Beksiński and Suguru Tanaka.",
    eras: {
      all: "Full lineage",
      contemporaryDark: "Dark Surrealism (20th–21st)",
      baroque: "Baroque Chiaroscuro",
      gothic: "Gothic & Ruin",
      symbolism: "Symbolism",
    } as Record<LineageEra, string>,
    openDossier: "Read history & commented works",
    worksCount: "commented works",
    protectedTag: "Critical dossier · Official link",
    cc0Tag: "CC0 work in archive",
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
      <MotionReveal className="relative overflow-hidden border-b border-border pb-12 pt-4">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[16vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.045] sm:text-[11vw] lg:text-[8.5rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Maestros" : "Masters"}
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold">
          TENEBRAE · {locale === "es" ? "GENEALOGÍA DE LA SOMBRA" : "LINEAGE OF SHADOW"}
        </p>
        <h1 className="relative mt-4 font-display text-4xl font-light tracking-tight text-foreground sm:text-6xl">
          {t.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {t.subtitle}
        </p>
      </MotionReveal>

      {/* Architectural Era Filter Tabs */}
      <div
        role="tablist"
        aria-label={t.title}
        className="flex flex-wrap items-center gap-6 border-b border-border py-5"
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
              className={`relative cursor-pointer pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                active
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {t.eras[key]}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1.5px] bg-crimson"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Lineage Architectural Grid */}
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {visibleMasters.map((master, idx) => (
          <motion.article
            key={master.slug}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: Math.min(idx * 0.06, 0.24),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex flex-col overflow-hidden border border-border bg-surface/35 transition-colors duration-500 hover:border-gold/55"
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: master.accentHex }}
              className="absolute inset-x-0 top-0 h-[2px]"
            />

            {/* Visual Header: CC0 Artwork Preview OR Typographic Memorial Plaque for Copyrighted Artists */}
            {master.previewImagePath ? (
              <div className="relative h-60 w-full overflow-hidden bg-[#050505]">
                <Image
                  src={master.previewImagePath}
                  alt={master.name}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale-[45%] transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent"
                />
                <div className="absolute left-4 top-4">
                  <EditorialBadge variant="patina">{t.cc0Tag}</EditorialBadge>
                </div>
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3ede4]/85">
                  <span>{master.country}</span>
                  <span className="text-gold">{master.lifespan}</span>
                </div>
              </div>
            ) : (
              <div className="relative flex h-60 flex-col justify-between overflow-hidden bg-[#090808] p-6 text-[#f3ede4]">
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at 82% 24%, ${master.accentHex}38, transparent 58%)`,
                  }}
                  className="pointer-events-none absolute inset-0"
                />
                <div className="relative flex items-center justify-between gap-2">
                  <EditorialBadge variant="crimson">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>{t.protectedTag}</span>
                  </EditorialBadge>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-gold">
                    {master.lifespan}
                  </span>
                </div>

                <div className="relative">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold/90">
                    {master.country}
                  </p>
                  <p className="mt-2 font-display text-2xl italic leading-snug text-[#f3ede4]/95">
                    {master.epithet}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                  {master.movementLabel}
                </p>
                <h2 className="mt-2 font-display text-3xl font-light text-foreground">
                  {master.name}
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {master.biography}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/80">
                  <span className="inline-flex items-center gap-1.5 border border-border px-3 py-1">
                    <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" />
                    {master.iconicWorks.length} {t.worksCount}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => openMaster(master)}
                  className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold transition-colors hover:text-crimson"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.openDossier}</span>
                </button>

                <a
                  href={master.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
                >
                  <span>{locale === "es" ? "Fuente oficial" : "Official source"}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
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
