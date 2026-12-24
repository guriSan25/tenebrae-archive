"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import { useMastersFilterStore } from "../store/useMastersFilterStore";

interface MasterDossierModalProps {
  locale: Locale;
}

type MonographTab = "story" | "works";

// Original TENEBRAE atmospheric studies used exclusively as veiled placeholders
// for copyright-protected masters (never reproducing protected third-party works).
const veiledAtmosphereBySlug: Record<string, string> = {
  "zdzislaw-beksinski": "/images/artworks/nocturne-cathedral-ash.jpg",
  "suguru-tanaka": "/images/artworks/nocturne-mist-sentinel.jpg",
};

export function MasterDossierModal({ locale }: MasterDossierModalProps) {
  const { selectedMaster, closeMaster } = useMastersFilterStore();
  const [tab, setTab] = useState<MonographTab>("story");

  useEffect(() => {
    setTab("story");
  }, [selectedMaster?.slug]);

  useEffect(() => {
    if (!selectedMaster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMaster();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMaster, closeMaster]);

  const isEs = locale === "es";
  const veiledFallback =
    (selectedMaster && veiledAtmosphereBySlug[selectedMaster.slug]) ||
    "/images/artworks/nocturne-monolith-veil.jpg";

  return (
    <AnimatePresence>
      {selectedMaster && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
          role="dialog"
          aria-modal="true"
          aria-label={selectedMaster.name}
          onClick={closeMaster}
          className="fixed inset-0 z-[75] flex bg-[#050505]/92 backdrop-blur-md"
        >
          {/* LEFT EXHIBITION WING (Desktop): Full-Bleed Masterwork OR Veiled Atmospheric Study */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onClick={closeMaster}
            className="relative hidden flex-1 cursor-pointer items-center justify-center overflow-hidden bg-[#050505] p-10 lg:flex xl:p-16"
          >
            {/* Ambient pigment echo */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(ellipse 62% 62% at 50% 50%, ${selectedMaster.accentHex}24, transparent 74%)`,
              }}
              className="pointer-events-none absolute inset-0"
            />

            {selectedMaster.previewImagePath ? (
              /* Verified CC0 Public Domain Masterwork — Sharp, Unframed, Monumental */
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative h-full w-full max-w-3xl cursor-default"
              >
                <Image
                  src={selectedMaster.previewImagePath}
                  alt={selectedMaster.name}
                  fill
                  unoptimized
                  sizes="55vw"
                  className="object-contain object-center drop-shadow-[0_36px_80px_rgba(0,0,0,0.92)]"
                />
                <p className="pointer-events-none absolute bottom-0 left-0 font-mono text-[9.5px] uppercase tracking-[0.26em] text-[#f3ede4]/45">
                  {isEs
                    ? "Obra de referencia · Dominio Público CC0"
                    : "Reference work · Public Domain CC0"}
                </p>
              </div>
            ) : (
              /* Copyright-Protected Master: Original TENEBRAE Veiled Study + Official Archive Invitation */
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex h-full w-full max-w-2xl cursor-default items-center justify-center overflow-hidden"
              >
                <Image
                  src={veiledFallback}
                  alt=""
                  fill
                  unoptimized
                  sizes="50vw"
                  className="scale-110 object-cover opacity-55 blur-[18px] brightness-75 saturate-75"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.28)_0%,rgba(5,5,5,0.88)_78%,#050505_100%)]"
                />

                <div className="relative z-10 max-w-md px-8 text-center">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.32em] text-gold/85">
                    {isEs ? "Lienzo velado" : "Veiled canvas"}
                  </p>
                  <p className="mt-4 font-display text-2xl italic leading-snug text-[#f3ede4]/90 sm:text-3xl">
                    {isEs
                      ? "Las obras originales de este maestro permanecen bajo derechos de autor vigentes."
                      : "This master's original paintings remain protected under active copyright."}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#b0a79b]">
                    {isEs
                      ? "Por respeto a su legado, exhibimos aquí un estudio atmosférico velado e invitamos a contemplar su obra auténtica en el archivo oficial."
                      : "Out of respect for their estate, we present a veiled atmospheric study and invite you to view their authentic works at the official archive."}
                  </p>
                  <a
                    href={selectedMaster.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-7 inline-flex items-center gap-2 border-b border-gold/70 pb-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#f3ede4] transition-colors hover:border-gold hover:text-gold"
                  >
                    <span>{selectedMaster.officialSourceLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            )}
          </motion.div>

          {/* RIGHT MONOGRAPH WING: Clean Uncluttered Reading Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full flex-col border-l border-border/70 bg-background shadow-[0_0_90px_rgba(0,0,0,0.9)] lg:w-[540px] xl:w-[600px]"
          >
            {/* Quiet Pinned Header */}
            <header className="flex items-center justify-between border-b border-border/60 px-7 py-5 sm:px-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                {selectedMaster.lifespan} · {selectedMaster.country}
              </span>
              <button
                type="button"
                onClick={closeMaster}
                aria-label={isEs ? "Cerrar monografía" : "Close monograph"}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* Uncluttered Scrollable Reading Body */}
            <div className="flex-1 overflow-y-auto px-7 py-8 sm:px-10 sm:py-10">
              {/* Mobile-only visual plate (desktop renders full-bleed on left wing!) */}
              <div className="relative mb-7 aspect-[16/9] w-full overflow-hidden bg-[#050505] lg:hidden">
                {selectedMaster.previewImagePath ? (
                  <Image
                    src={selectedMaster.previewImagePath}
                    alt={selectedMaster.name}
                    fill
                    unoptimized
                    sizes="100vw"
                    className="object-cover"
                  />
                ) : (
                  <>
                    <Image
                      src={veiledFallback}
                      alt=""
                      fill
                      unoptimized
                      sizes="100vw"
                      className="scale-110 object-cover opacity-55 blur-[14px] brightness-75"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-obsidian/45 px-5 text-center">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-gold">
                        {isEs
                          ? "Lienzo velado · Derechos vigentes"
                          : "Veiled canvas · Active copyright"}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Monumental Artist Name & Poetic Quote */}
              <h2 className="font-display text-4xl font-normal leading-[1.06] text-foreground sm:text-5xl">
                {selectedMaster.name}
              </h2>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                {selectedMaster.movementLabel}
              </p>
              <p className="mt-5 font-display text-xl italic leading-relaxed text-foreground/85">
                {selectedMaster.epithet}
              </p>

              {/* Minimal 2-Chapter Switcher */}
              <div
                role="tablist"
                className="mt-8 flex items-center gap-7 border-b border-border/70 pb-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "story"}
                  onClick={() => setTab("story")}
                  className={`relative cursor-pointer pb-1 font-mono text-[10.5px] uppercase tracking-[0.24em] transition-colors ${
                    tab === "story"
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isEs ? "Historia & Técnica" : "Story & Craft"}
                  {tab === "story" && (
                    <span className="absolute inset-x-0 -bottom-[13px] h-[1.5px] bg-gold" />
                  )}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "works"}
                  onClick={() => setTab("works")}
                  className={`relative cursor-pointer pb-1 font-mono text-[10.5px] uppercase tracking-[0.24em] transition-colors ${
                    tab === "works"
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isEs
                    ? `Obras (${selectedMaster.iconicWorks.length})`
                    : `Works (${selectedMaster.iconicWorks.length})`}
                  {tab === "works" && (
                    <span className="absolute inset-x-0 -bottom-[13px] h-[1.5px] bg-gold" />
                  )}
                </button>
              </div>

              {/* Chapter Content — Pure Editorial Flow */}
              {tab === "story" ? (
                <div className="mt-7 space-y-6 text-sm leading-[1.85] text-foreground/85 sm:text-[15px]">
                  <p>{selectedMaster.biography}</p>

                  <div className="space-y-5 border-t border-border/60 pt-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                        {isEs ? "Técnica y paleta" : "Technique & palette"}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {selectedMaster.techniqueAndPalette}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                        {isEs ? "Eco en la pintura oscura" : "Legacy in dark art"}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {selectedMaster.legacyConnection}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 divide-y divide-border/60">
                  {selectedMaster.iconicWorks.map((work, index) => (
                    <div key={work.title} className="py-6 first:pt-2">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl font-normal text-foreground">
                          <span className="mr-2.5 font-mono text-[10px] text-gold/80">
                            0{index + 1}
                          </span>
                          {work.title}
                        </h3>
                        <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-muted">
                          {work.year}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {work.history}
                      </p>
                      <p className="mt-2.5 font-display text-sm italic text-gold/90">
                        {work.visualSignature}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Whisper-Quiet Legal Provenance Note */}
              <p className="mt-9 border-t border-border/50 pt-5 text-[11px] leading-relaxed text-muted/80">
                {selectedMaster.legalNote}
              </p>
            </div>

            {/* Quiet Pinned Action Footer */}
            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 bg-background/95 px-7 py-5 sm:px-10">
              <a
                href={selectedMaster.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:text-gold"
              >
                <span className="border-b border-gold/60 pb-0.5">
                  {selectedMaster.officialSourceLabel}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {selectedMaster.archiveArtworkSlug && (
                <Link
                  href={`/${locale}/archive/${selectedMaster.archiveArtworkSlug}`}
                  onClick={closeMaster}
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-gold transition-colors hover:text-foreground"
                >
                  <span>
                    {isEs ? "Ver obra en colección" : "View in collection"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </footer>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
