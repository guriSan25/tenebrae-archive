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
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
      <MotionReveal className="relative flex flex-col justify-between gap-6 overflow-hidden border-b border-border pb-12 pt-4 md:flex-row md:items-end">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[20vw] leading-[0.8] text-foreground/[0.04] sm:text-[13vw] lg:text-[10rem] absolute -top-4 right-0"
        >
          Atelier
        </span>
        <div className="relative max-w-2xl">
          <EditorialBadge variant="gold">{dict.atelier.syncStatus}</EditorialBadge>
          <h1 className="mt-4 font-display text-4xl font-light tracking-tight text-foreground sm:text-6xl">
            {dict.atelier.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {dict.atelier.subtitle}
          </p>
        </div>
        <Link href={`/${locale}/archive`} className="relative">
          <EditorialButton variant="outline">{dict.atelier.exploreNow}</EditorialButton>
        </Link>
      </MotionReveal>

      <div className="mt-10">
        <CreateBoardForm
          locale={locale}
          dict={dict.atelier}
          creating={creating}
          onCreate={createBoard}
        />
      </div>

      {/* Curatorial Rooms */}
      <section className="mt-12">
        {boards.length === 0 ? (
          <div className="border border-dashed border-border bg-surface/35 p-12 text-center">
            <FolderHeart
              className="mx-auto h-7 w-7 text-gold/80"
              aria-hidden="true"
            />
            <h2 className="mt-3 font-display text-2xl font-light text-foreground">
              {dict.atelier.emptyBoardsTitle}
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
              {dict.atelier.emptyBoardsDesc}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board) => (
              <div
                key={board.id}
                className="relative overflow-hidden border border-border bg-surface/35 p-6"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: board.accentColor }}
                  className="absolute inset-x-0 top-0 h-[2px]"
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-light text-foreground">
                      {board.name}
                    </h3>
                    {board.description && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {board.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteBoard(board.id, locale)}
                    aria-label={dict.atelier.deleteBoard}
                    className="p-1.5 text-muted transition-colors hover:bg-crimson-soft hover:text-crimson"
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
      <section className="mt-16">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-display text-2xl font-light text-foreground sm:text-3xl">
            {dict.atelier.savedWorksHeading}
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            {savedArtworks.length} {dict.nav.savedCount}
          </span>
        </div>

        {savedArtworks.length === 0 ? (
          <div className="mt-8 border border-border bg-surface/35 p-12 text-center">
            <Bookmark
              className="mx-auto h-7 w-7 text-muted"
              aria-hidden="true"
            />
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              {dict.atelier.emptyWorksDesc}
            </p>
            <div className="mt-6">
              <Link href={`/${locale}/archive`}>
                <EditorialButton>{dict.atelier.exploreNow}</EditorialButton>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {savedArtworks.map((work) => (
              <article key={work.slug} className="group flex flex-col">
                <Link
                  href={`/${locale}/archive/${work.slug}`}
                  className="relative block aspect-[4/5] overflow-hidden border border-border/80 bg-[#050505]"
                >
                  <Image
                    src={work.imagePath}
                    alt={work.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      {work.catalogueCode} · {work.yearDisplay}
                    </p>
                    <Link
                      href={`/${locale}/archive/${work.slug}`}
                      className="mt-1 block font-display text-2xl font-light text-foreground hover:text-gold"
                    >
                      {work.title}
                    </Link>
                    <p className="text-xs italic text-muted">{work.artist}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSavedArtwork(work.slug)}
                    className="border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-crimson hover:text-crimson"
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
