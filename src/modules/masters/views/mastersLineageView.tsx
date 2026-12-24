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
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <MotionReveal className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {t.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {t.subtitle}
        </p>
      </MotionReveal>

      {/* Era Filter Pills */}
      <div
        role="tablist"
        aria-label={t.title}
        className="mt-8 flex flex-wrap items-center gap-2 border-b border-border pb-5"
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
              className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                active
                  ? "bg-crimson text-[#faf6ee] shadow-sm"
                  : "border border-border bg-surface text-muted hover:border-gold hover:text-foreground"
              }`}
            >
              {t.eras[key]}
            </button>
          );
        })}
      </div>

      {/* Lineage Cards Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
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
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-gold/60 hover:shadow-2xl"
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: master.accentHex }}
              className="absolute inset-x-0 top-0 h-1"
            />

            {/* Visual Header: CC0 Artwork Preview OR Typographic Memorial Plaque for Copyrighted Artists */}
            {master.previewImagePath ? (
              <div className="relative h-52 w-full overflow-hidden bg-[#0b0908]">
                <Image
                  src={master.previewImagePath}
                  alt={master.name}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent"
                />
                <div className="absolute left-4 top-4">
                  <EditorialBadge variant="patina">{t.cc0Tag}</EditorialBadge>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-parchment">
                  <span>{master.country}</span>
                  <span className="text-gold">{master.lifespan}</span>
                </div>
              </div>
            ) : (
              <div className="relative flex h-52 flex-col justify-between overflow-hidden bg-parchment-grain bg-[#120e0d] p-6 text-parchment">
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at 82% 24%, ${master.accentHex}44, transparent 58%)`,
                  }}
                  className="pointer-events-none absolute inset-0"
                />
                <div className="relative flex items-center justify-between gap-2">
                  <EditorialBadge variant="crimson">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>{t.protectedTag}</span>
                  </EditorialBadge>
                  <span className="font-mono text-[11px] text-gold">
                    {master.lifespan}
                  </span>
                </div>

                <div className="relative">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold/90">
                    {master.country}
                  </p>
                  <p className="mt-1.5 font-display text-2xl italic leading-snug text-parchment/95">
                    {master.epithet}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                  {master.movementLabel}
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold text-foreground">
                  {master.name}
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {master.biography}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-foreground/85">
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1">
                    <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" />
                    {master.iconicWorks.length} {t.worksCount}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => openMaster(master)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-gold transition-colors hover:text-crimson"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.openDossier}</span>
                </button>

                <a
                  href={master.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-foreground"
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
