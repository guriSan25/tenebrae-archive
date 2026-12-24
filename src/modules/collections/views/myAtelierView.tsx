"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, FolderHeart, Trash2 } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { ArtworkDto } from "@/modules/artworks/model/artworkTypes";
import { EditorialBadge } from "@/shared/components/editorialBadge";
import { EditorialButton } from "@/shared/components/editorialButton";
import { MotionReveal } from "@/shared/components/motionReveal";
import { CreateBoardForm } from "../components/createBoardForm";
import { useCuratorSession } from "../hooks/useCuratorSession";

interface MyAtelierViewProps {
  locale: Locale;
  dict: Dictionary;
  allArtworks: ArtworkDto[];
}

export function MyAtelierView({
  locale,
  dict,
  allArtworks,
}: MyAtelierViewProps) {
  const {
    savedSlugs,
    boards,
    creating,
    createBoard,
    deleteBoard,
    toggleSavedArtwork,
  } = useCuratorSession();

  const savedArtworks = savedSlugs
    .map((slug) => allArtworks.find((item) => item.slug === slug))
    .filter((item): item is ArtworkDto => Boolean(item));

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <MotionReveal className="flex flex-col justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <EditorialBadge variant="gold">{dict.atelier.syncStatus}</EditorialBadge>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {dict.atelier.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {dict.atelier.subtitle}
          </p>
        </div>
        <Link href={`/${locale}/archive`}>
          <EditorialButton variant="outline">{dict.atelier.exploreNow}</EditorialButton>
        </Link>
      </MotionReveal>

      <div className="mt-8">
        <CreateBoardForm
          locale={locale}
          dict={dict.atelier}
          creating={creating}
          onCreate={createBoard}
        />
      </div>

      {/* Curatorial Rooms */}
      <section className="mt-10">
        {boards.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface/50 p-10 text-center">
            <FolderHeart
              className="mx-auto h-7 w-7 text-gold/80"
              aria-hidden="true"
            />
            <h2 className="mt-3 font-display text-2xl font-semibold text-foreground">
              {dict.atelier.emptyBoardsTitle}
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
              {dict.atelier.emptyBoardsDesc}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board) => (
              <div
                key={board.id}
                className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: board.accentColor }}
                  className="absolute inset-x-0 top-0 h-1"
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {board.name}
                    </h3>
                    {board.description && (
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {board.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteBoard(board.id, locale)}
                    aria-label={dict.atelier.deleteBoard}
                    className="rounded-lg p-1.5 text-muted transition-colors hover:bg-crimson-soft hover:text-crimson"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved Artworks */}
      <section className="mt-14">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
            {dict.atelier.savedWorksHeading}
          </h2>
          <span className="font-mono text-xs text-gold">
            {savedArtworks.length} {dict.nav.savedCount}
          </span>
        </div>

        {savedArtworks.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-surface/60 p-10 text-center">
            <Bookmark
              className="mx-auto h-7 w-7 text-muted"
              aria-hidden="true"
            />
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              {dict.atelier.emptyWorksDesc}
            </p>
            <div className="mt-5">
              <Link href={`/${locale}/archive`}>
                <EditorialButton>{dict.atelier.exploreNow}</EditorialButton>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedArtworks.map((work) => (
              <article
                key={work.slug}
                className="group overflow-hidden rounded-2xl border border-border bg-surface p-4"
              >
                <Link
                  href={`/${locale}/archive/${work.slug}`}
                  className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-surface-elevated"
                >
                  <Image
                    src={work.imagePath}
                    alt={work.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] text-gold">
                      {work.catalogueCode} · {work.yearDisplay}
                    </p>
                    <Link
                      href={`/${locale}/archive/${work.slug}`}
                      className="mt-1 block font-display text-xl font-semibold text-foreground hover:text-gold"
                    >
                      {work.title}
                    </Link>
                    <p className="text-xs text-muted">{work.artist}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSavedArtwork(work.slug)}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-crimson hover:text-crimson"
                  >
                    {dict.atelier.removeWork}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
