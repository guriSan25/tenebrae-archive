"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, ShieldCheck, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import { EditorialAlert } from "@/shared/components/editorialAlert";
import { EditorialBadge } from "@/shared/components/editorialBadge";
import { useMastersFilterStore } from "../store/useMastersFilterStore";

interface MasterDossierModalProps {
  locale: Locale;
}

export function MasterDossierModal({ locale }: MasterDossierModalProps) {
  const { selectedMaster, closeMaster } = useMastersFilterStore();
  if (!selectedMaster) return null;

  const isEs = locale === "es";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selectedMaster.name}
      onClick={closeMaster}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gold/40 bg-surface p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={closeMaster}
          aria-label={isEs ? "Cerrar ficha" : "Close dossier"}
          className="absolute right-5 top-5 rounded-full border border-border p-1.5 text-muted transition-colors hover:border-gold hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <EditorialBadge variant="gold">{selectedMaster.lifespan}</EditorialBadge>
          <EditorialBadge variant="outline">{selectedMaster.country}</EditorialBadge>
          <EditorialBadge
            variant={selectedMaster.copyrightProtected ? "crimson" : "patina"}
          >
            {selectedMaster.copyrightProtected
              ? isEs
                ? "Referencia Histórica · Copyright Vigente"
                : "Historical Profile · Active Copyright"
              : "CC0 Public Domain"}
          </EditorialBadge>
        </div>

        <h2 className="mt-4 font-display text-3xl font-semibold text-foreground sm:text-4xl">
          {selectedMaster.name}
        </h2>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-gold">
          {selectedMaster.movementLabel}
        </p>
        <p className="mt-3 border-l-2 border-crimson pl-4 font-display text-lg italic text-foreground/90">
          {selectedMaster.epithet}
        </p>

        {selectedMaster.previewImagePath && (
          <div className="relative mt-6 h-64 w-full overflow-hidden rounded-xl border border-border bg-[#0b0908]">
            <Image
              src={selectedMaster.previewImagePath}
              alt={selectedMaster.name}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-foreground/90">
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              {isEs ? "Biografía & Contexto Histórico" : "Biography & Historical Context"}
            </h3>
            <p className="mt-2 text-muted">{selectedMaster.biography}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                {isEs ? "Técnica & Paleta" : "Technique & Palette"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {selectedMaster.techniqueAndPalette}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                {isEs ? "Linaje en el Arte Oscuro" : "Lineage in Dark Art"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {selectedMaster.legacyConnection}
              </p>
            </div>
          </div>

          {/* Commented Iconic Works */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              {isEs ? "Obras Emblemáticas Comentadas" : "Commented Iconic Works"}
            </h3>
            <div className="mt-3 space-y-3">
              {selectedMaster.iconicWorks.map((work) => (
                <div
                  key={work.title}
                  className="rounded-xl border border-border bg-background/60 p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-foreground">
                      {work.title}
                    </h4>
                    <span className="font-mono text-[11px] text-gold">
                      {work.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {work.history}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-foreground/80">
                    <span className="text-crimson">✦</span> {work.visualSignature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <EditorialAlert variant={selectedMaster.copyrightProtected ? "warning" : "success"}>
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{selectedMaster.legalNote}</span>
            </div>
          </EditorialAlert>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <a
              href={selectedMaster.officialSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-crimson px-5 font-mono text-xs font-semibold text-[#faf6ee] transition-colors hover:bg-crimson-hover"
            >
              <span>{selectedMaster.officialSourceLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {selectedMaster.archiveArtworkSlug && (
              <Link
                href={`/${locale}/archive/${selectedMaster.archiveArtworkSlug}`}
                onClick={closeMaster}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-gold/50 bg-gold-soft px-4 font-mono text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-obsidian"
              >
                <span>
                  {isEs ? "Inspeccionar obra en el Archivo" : "Inspect artwork in Archive"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
