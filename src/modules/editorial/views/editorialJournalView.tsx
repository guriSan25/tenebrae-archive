"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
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
  const [selected, setSelected] = useState<EssayDto | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
      <MotionReveal className="relative overflow-hidden pb-6 pt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[15vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.04] sm:text-[10vw] lg:text-[8rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Bitácora" : "Journal"}
        </span>
        <h1 className="relative font-display text-4xl font-normal tracking-tight text-foreground sm:text-6xl">
          {dict.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </MotionReveal>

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
                onClick={() => setSelected(essay)}
                className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#050505] text-left"
              >
                <Image
                  src={essay.coverImage}
                  alt={essay.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent"
                />
              </button>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    {essay.issueNumber} · {essay.category}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-normal leading-snug text-foreground transition-colors group-hover:text-gold">
                    <button
                      type="button"
                      onClick={() => setSelected(essay)}
                      className="cursor-pointer text-left"
                    >
                      {essay.title}
                    </button>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {essay.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {essay.readingTime} {dict.minRead}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(essay)}
                    className="cursor-pointer font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:text-gold"
                  >
                    {dict.readEssay} →
                  </button>
                </div>
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>

      {/* Full Essay Reader Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050505]/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-gold/40 bg-surface p-8 shadow-2xl sm:p-11"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={dict.closeEssay}
              className="absolute right-5 top-5 border border-border p-1.5 text-muted transition-colors hover:border-gold hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold">
              {selected.issueNumber} · {selected.category} ·{" "}
              {formatEssayDate(selected.publishedDate, locale)}
            </p>
            <h2 className="mt-4 font-display text-3xl font-normal leading-tight text-foreground sm:text-4xl">
              {selected.title}
            </h2>

            <div className="mt-6 space-y-5 border-t border-border pt-6 text-sm leading-loose text-foreground/90 sm:text-base">
              {selected.body.split("\n\n").map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
