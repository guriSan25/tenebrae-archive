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
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <MotionReveal className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {dict.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {dict.subtitle}
        </p>
      </MotionReveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {essays.map((essay, idx) => (
          <MotionReveal key={essay.slug} delay={idx * 0.08}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-gold/55 hover:shadow-xl">
              <div className="relative h-56 w-full overflow-hidden bg-[#0b0908]">
                <Image
                  src={essay.coverImage}
                  alt={essay.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute left-4 top-4">
                  <EditorialBadge variant="gold">
                    {essay.issueNumber}
                  </EditorialBadge>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
                    <span>{essay.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gold" aria-hidden="true" />
                      {essay.readingTime} {dict.minRead}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground group-hover:text-gold">
                    {essay.title}
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                    {essay.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="font-mono text-[10px] text-muted">
                    {formatEssayDate(essay.publishedDate, locale)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(essay)}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-gold hover:text-crimson"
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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gold/40 bg-surface p-7 shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={dict.closeEssay}
              className="absolute right-5 top-5 rounded-full border border-border p-1.5 text-muted hover:border-gold hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
              {selected.issueNumber} · {selected.category} ·{" "}
              {formatEssayDate(selected.publishedDate, locale)}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              {selected.title}
            </h2>

            <div className="mt-6 space-y-4 border-t border-border pt-6 text-sm leading-loose text-foreground/90 sm:text-base">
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
