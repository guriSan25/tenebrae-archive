"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { MotionReveal } from "@/shared/components/motionReveal";
import { PenumbraCanvas } from "@/shared/components/penumbraCanvas";
import type { EssayDto } from "../model/editorialTypes";
import { formatEssayDate } from "../utils/formatEssayDate";

interface EditorialJournalViewProps {
  locale: Locale;
  dict: Dictionary["journal"];
  essays: EssayDto[];
}

export function EditorialJournalView({
  locale,
  dict,
  essays,
}: EditorialJournalViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  const selected = selectedIndex !== null ? essays[selectedIndex] : null;
  const leadEssay = essays[0];
  const secondaryEssays = essays.slice(1);
  const isEs = locale === "es";

  useEffect(() => {
    setReadProgress(0);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight" && selectedIndex < essays.length - 1) {
        setSelectedIndex(selectedIndex + 1);
      }
      if (e.key === "ArrowLeft" && selectedIndex > 0) {
        setSelectedIndex(selectedIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, essays.length]);

  const handleEssayScroll = () => {
    const el = scrollBodyRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) {
      setReadProgress(1);
      return;
    }
    setReadProgress(Math.min(1, Math.max(0, el.scrollTop / max)));
  };

  const hasPrev = selectedIndex !== null && selectedIndex > 0;
  const hasNext = selectedIndex !== null && selectedIndex < essays.length - 1;

  return (
    <div className="bg-background">
      {/* ATMOSPHERIC DARK PENUMBRA HERO FOR JOURNAL */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <PenumbraCanvas intensity="subtle" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <MotionReveal className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-gothic text-[15vw] leading-[0.85] tracking-[0.1em] text-foreground/[0.045] sm:text-[11vw] lg:text-[9rem] absolute -top-6 right-0"
            >
              {isEs ? "Bitácora" : "Journal"}
            </span>

            <h1 className="relative font-display text-5xl font-normal leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {isEs ? (
                <>
                  Bitácora de <span className="italic text-gold">penumbra</span>
                </>
              ) : (
                <>
                  Journal of <span className="italic text-gold">shadow</span>
                </>
              )}
            </h1>
            <p className="relative mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {dict.subtitle}
            </p>
          </MotionReveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-12">
        {/* FEATURED LEAD MONOGRAPH (NO. 01) — CINEMATIC FULL-WIDTH SPLIT */}
        {leadEssay && (
          <MotionReveal className="mb-20">
            <article
              onClick={() => setSelectedIndex(0)}
              className="group relative grid cursor-pointer items-center gap-10 overflow-hidden bg-surface/40 lg:grid-cols-12 lg:gap-0"
            >
              {/* Atmospheric Left Canvas */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505] lg:col-span-7 lg:aspect-auto lg:h-[500px]">
                <Image
                  src={leadEssay.coverImage}
                  alt={leadEssay.title}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top grayscale-[28%] transition-all duration-1000 ease-out group-hover:scale-[1.045] group-hover:grayscale-0"
                />
                {/* Soft edge dissolve on all sides so canvas blends organically */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(5,5,5,0.82)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-surface/95 via-surface/40 to-transparent lg:block"
                />
              </div>

              {/* Right Poetic Showcase */}
              <div className="relative flex flex-col justify-between p-6 pt-0 sm:p-10 lg:col-span-5 lg:p-12">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                    <span>
                      {leadEssay.issueNumber} · {leadEssay.category}
                    </span>
                    <span className="text-muted">
                      {leadEssay.readingTime} {dict.minRead}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-normal leading-[1.1] text-foreground transition-colors duration-300 group-hover:text-gold sm:text-4xl lg:text-[2.65rem]">
                    {leadEssay.title}
                  </h2>

                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                    {leadEssay.excerpt}
                  </p>
                </div>

                <div className="mt-9 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted/85">
                    {formatEssayDate(leadEssay.publishedDate, locale)}
                  </span>
                  <span className="inline-flex items-center gap-2 border-b border-gold/65 pb-1 font-mono text-[10.5px] uppercase tracking-[0.24em] text-foreground transition-colors group-hover:border-gold group-hover:text-gold">
                    <span>{dict.readEssay}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </article>
          </MotionReveal>
        )}

        {/* SECONDARY ESSAYS — HORIZONTAL SWIPE POSTERS ON MOBILE, 3-COL ON DESKTOP */}
        <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-9 md:overflow-visible md:px-0 md:pb-0">
          {secondaryEssays.map((essay, sIdx) => {
            const essayIdx = sIdx + 1;
            return (
              <motion.article
                key={essay.slug}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 24, filter: "blur(4px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.72,
                  delay: sIdx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedIndex(essayIdx)}
                className={`group relative w-[76vw] shrink-0 snap-center cursor-pointer overflow-hidden bg-[#050505] transition-transform duration-500 ease-out hover:-translate-y-2 md:w-auto ${
                  sIdx === 1 ? "md:translate-y-10" : ""
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={essay.coverImage}
                    alt={essay.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="scale-[1.06] object-cover object-top grayscale-[42%] brightness-[0.78] contrast-110 transition-all duration-1000 ease-out group-hover:scale-[1.12] group-hover:grayscale-0 group-hover:brightness-95"
                  />

                  {/* Deep Vignette + Bottom Gradient So Typography Glows Cleanly */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_25%,rgba(5,5,5,0.84)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/58 to-transparent"
                  />

                  {/* Top Issue Number & Reading Time */}
                  <div className="absolute inset-x-6 top-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.26em]">
                    <span className="text-gold">{essay.issueNumber}</span>
                    <span className="text-[#f3ede4]/65">
                      {essay.readingTime} {dict.minRead}
                    </span>
                  </div>

                  {/* Bottom Overlaid Editorial Title & Action */}
                  <div className="absolute inset-x-6 bottom-6">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-gold/90">
                      {essay.category}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-normal leading-[1.14] text-[#f3ede4] transition-colors duration-300 group-hover:text-gold sm:text-[1.7rem]">
                      {essay.title}
                    </h2>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#f3ede4]/72">
                      {essay.excerpt}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#f3ede4]/85 transition-colors group-hover:text-gold">
                      <span>{dict.readEssay}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Bespoke Full-Screen Split Editorial Monograph Reader */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[75] flex bg-[#050505]/92 backdrop-blur-md"
          >
            {/* Left Full-Bleed Atmospheric Painting Wing (Desktop) */}
            <motion.div
              key={`plate-${selected.slug}`}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedIndex(null)}
              className="relative hidden flex-1 cursor-pointer items-center justify-center overflow-hidden bg-[#050505] p-12 lg:flex xl:p-16"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative h-full w-full max-w-3xl cursor-default"
              >
                <Image
                  src={selected.coverImage}
                  alt={selected.title}
                  fill
                  unoptimized
                  sizes="52vw"
                  className="object-contain object-center drop-shadow-[0_36px_80px_rgba(0,0,0,0.92)]"
                />
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.26em] text-[#f3ede4]/45">
                  <span>
                    {dict.issueLabel} {selected.issueNumber} ·{" "}
                    {selected.category}
                  </span>
                  <span>{formatEssayDate(selected.publishedDate, locale)}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Literary Reading Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full flex-col border-l border-border/70 bg-background shadow-[0_0_90px_rgba(0,0,0,0.9)] lg:w-[580px] xl:w-[640px]"
            >
              {/* Reading Progress Golden Thread */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-border/40"
              >
                <div
                  style={{ width: `${Math.round(readProgress * 100)}%` }}
                  className="h-full bg-gradient-to-r from-crimson via-gold to-gold/60 transition-[width] duration-150"
                />
              </div>

              {/* Quiet Header */}
              <header className="flex items-center justify-between border-b border-border/60 px-7 py-5 sm:px-11">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                  {selected.issueNumber} · {selected.readingTime}{" "}
                  {dict.minRead}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={dict.closeEssay}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </header>

              {/* Editorial Monograph Body */}
              <div
                ref={scrollBodyRef}
                onScroll={handleEssayScroll}
                className="flex-1 overflow-y-auto px-7 py-9 sm:px-11 sm:py-12"
              >
                {/* Mobile Cover Plate */}
                <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden bg-[#050505] lg:hidden">
                  <Image
                    src={selected.coverImage}
                    alt={selected.title}
                    fill
                    unoptimized
                    sizes="100vw"
                    className="object-cover object-top"
                  />
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                  {selected.category} ·{" "}
                  {formatEssayDate(selected.publishedDate, locale)}
                </p>

                <h2 className="mt-3 font-display text-4xl font-normal leading-[1.08] text-foreground sm:text-[2.8rem]">
                  {selected.title}
                </h2>

                {/* Poetic Epigraph */}
                <p className="mt-5 border-l border-gold/45 pl-5 font-display text-lg italic leading-relaxed text-muted sm:text-xl">
                  {selected.excerpt}
                </p>

                {/* Fine-Art Magazine Prose with Classic Golden Drop Cap */}
                <div className="mt-9 space-y-6 text-[15px] leading-[1.95] text-foreground/88 sm:text-base">
                  {selected.body.split("\n\n").map((para, pIndex) => (
                    <p
                      key={para}
                      className={
                        pIndex === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.82] first-letter:text-gold"
                          : ""
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Quiet End-of-Essay Ornament */}
                <div className="mt-12 flex items-center justify-center gap-4 text-gold/55">
                  <span className="h-[1px] w-12 bg-border" />
                  <span className="font-gothic text-xs tracking-[0.3em]">
                    TENEBRAE
                  </span>
                  <span className="h-[1px] w-12 bg-border" />
                </div>
              </div>

              {/* Seamless Previous / Next Essay Navigation */}
              <footer className="flex items-center justify-between border-t border-border/60 bg-background/95 px-7 py-5 sm:px-11">
                <button
                  type="button"
                  disabled={!hasPrev}
                  onClick={() =>
                    hasPrev &&
                    selectedIndex !== null &&
                    setSelectedIndex(selectedIndex - 1)
                  }
                  className="inline-flex cursor-pointer items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-25"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEs ? "Ensayo anterior" : "Previous essay"}</span>
                </button>

                <button
                  type="button"
                  disabled={!hasNext}
                  onClick={() =>
                    hasNext &&
                    selectedIndex !== null &&
                    setSelectedIndex(selectedIndex + 1)
                  }
                  className="inline-flex cursor-pointer items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-25"
                >
                  <span>{isEs ? "Siguiente ensayo" : "Next essay"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </footer>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
