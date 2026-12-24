"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Clock, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialBadge } from "@/shared/components/editorialBadge";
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
      <MotionReveal className="relative overflow-hidden border-b border-border pb-12 pt-4">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[16vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.045] sm:text-[11vw] lg:text-[8.5rem] absolute -top-2 right-0"
        >
          {locale === "es" ? "Bitácora" : "Journal"}
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold">
          TENEBRAE · {locale === "es" ? "ENSAYOS & MONOGRAFÍAS" : "ESSAYS & MONOGRAPHS"}
        </p>
        <h1 className="relative mt-4 font-display text-4xl font-light tracking-tight text-foreground sm:text-6xl">
          {dict.title}
        </h1>
        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </MotionReveal>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {essays.map((essay, idx) => (
          <MotionReveal key={essay.slug} delay={idx * 0.08}>
            <article className="group flex h-full flex-col overflow-hidden border border-border bg-surface/35 transition-colors duration-500 hover:border-gold/55">
              <div className="relative h-64 w-full overflow-hidden bg-[#050505]">
                <Image
                  src={essay.coverImage}
                  alt={essay.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div className="absolute left-4 top-4">
                  <EditorialBadge variant="gold">
                    {essay.issueNumber}
                  </EditorialBadge>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    <span>{essay.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gold" aria-hidden="true" />
                      {essay.readingTime} {dict.minRead}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-light leading-snug text-foreground transition-colors group-hover:text-gold">
                    {essay.title}
                  </h2>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                    {essay.excerpt}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {formatEssayDate(essay.publishedDate, locale)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(essay)}
                    className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold transition-colors hover:text-crimson"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.readEssay}</span>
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
            <h2 className="mt-4 font-display text-3xl font-light leading-tight text-foreground sm:text-4xl">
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
