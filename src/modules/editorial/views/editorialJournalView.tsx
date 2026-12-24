"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { MotionReveal } from "@/shared/components/motionReveal";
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
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
      <MotionReveal className="relative overflow-hidden pb-6 pt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[15vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.04] sm:text-[10vw] lg:text-[8rem] absolute -top-2 right-0"
        >
          {isEs ? "Bitácora" : "Journal"}
        </span>
        <h1 className="relative font-display text-4xl font-normal tracking-tight text-foreground sm:text-6xl">
          {dict.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </MotionReveal>

      {/* Borderless Flowing Asymmetric Essays Grid */}
      <div className="mt-14 grid gap-x-14 gap-y-20 pb-10 md:grid-cols-2">
        {essays.map((essay, idx) => (
          <MotionReveal
            key={essay.slug}
            delay={idx * 0.08}
            className={idx % 2 === 1 ? "md:translate-y-12" : ""}
          >
            <article className="group flex h-full flex-col transition-transform duration-500 ease-out hover:-translate-y-1.5">
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#050505] text-left"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 1.04 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={essay.coverImage}
                    alt={essay.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale-[35%] transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent"
                />
                <span className="absolute bottom-3 left-0 font-mono text-[10px] uppercase tracking-[0.24em] text-[#f3ede4]/80">
                  {essay.issueNumber}
                </span>
              </button>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold/90">
                    {essay.category}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-normal leading-snug text-foreground transition-colors duration-300 group-hover:text-gold">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="cursor-pointer text-left"
                    >
                      {essay.title}
                    </button>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {essay.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {essay.readingTime} {dict.minRead}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="cursor-pointer border-b border-gold/55 pb-0.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold"
                  >
                    {dict.readEssay} →
                  </button>
                </div>
              </div>
            </article>
          </MotionReveal>
        ))}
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
                    className="object-cover"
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
