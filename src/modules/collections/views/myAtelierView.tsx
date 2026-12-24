"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Plus, Trash2, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { ArtworkDto } from "@/modules/artworks/model/artworkTypes";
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
  const prefersReducedMotion = useReducedMotion();
  const {
    savedSlugs,
    boards,
    creating,
    createBoard,
    deleteBoard,
    toggleSavedArtwork,
    assignArtworkToBoard,
  } = useCuratorSession();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBoardId, setSelectedBoardId] = useState<string | "all">("all");
  const [pickerBoardId, setPickerBoardId] = useState<string | null>(null);

  const isEs = locale === "es";

  // Close picker on Escape
  useEffect(() => {
    if (!pickerBoardId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerBoardId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pickerBoardId]);

  // Reset filter if active board was deleted
  useEffect(() => {
    if (
      selectedBoardId !== "all" &&
      !boards.some((b) => b.id === selectedBoardId)
    ) {
      setSelectedBoardId("all");
    }
  }, [boards, selectedBoardId]);

  const savedArtworks = savedSlugs
    .map((slug) => allArtworks.find((item) => item.slug === slug))
    .filter((item): item is ArtworkDto => Boolean(item));

  const activeBoard =
    selectedBoardId === "all"
      ? null
      : (boards.find((b) => b.id === selectedBoardId) ?? null);

  const pickerBoard = pickerBoardId
    ? (boards.find((b) => b.id === pickerBoardId) ?? null)
    : null;

  const displayedArtworks: ArtworkDto[] = activeBoard
    ? activeBoard.artworkSlugs
        .map((slug) => allArtworks.find((item) => item.slug === slug))
        .filter((item): item is ArtworkDto => Boolean(item))
    : savedArtworks;

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
      {/* Clean Borderless Header */}
      <MotionReveal className="relative flex flex-col justify-between gap-6 overflow-hidden pb-6 pt-2 md:flex-row md:items-end">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-gothic text-[15vw] leading-[0.85] tracking-[0.08em] text-foreground/[0.04] sm:text-[10vw] lg:text-[8rem] absolute -top-2 right-0"
        >
          Atelier
        </span>
        <div className="relative max-w-2xl">
          <h1 className="font-display text-4xl font-normal tracking-tight text-foreground sm:text-6xl">
            {dict.atelier.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {dict.atelier.subtitle}
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => setShowCreateForm((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 border border-gold/55 px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            {showCreateForm ? (
              <X className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            ) : (
              <Plus className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            )}
            <span>
              {showCreateForm
                ? isEs
                  ? "Cerrar"
                  : "Close"
                : dict.atelier.createBoard}
            </span>
          </button>

          <Link
            href={`/${locale}/archive`}
            className="group inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-gold"
          >
            <span>{dict.atelier.exploreNow}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </MotionReveal>

      {/* Expandable Clean Room Creator */}
      <AnimatePresence>
        {(showCreateForm || boards.length === 0) && (
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, height: 0, marginTop: 0 }
            }
            animate={{ opacity: 1, height: "auto", marginTop: 28 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <CreateBoardForm
              locale={locale}
              dict={dict.atelier}
              creating={creating}
              onCreate={createBoard}
              onCreated={() => setShowCreateForm(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRIVATE CURATORIAL ROOMS — Visual Mosaic Plates (Zero Empty Text Boxes!) */}
      {boards.length > 0 && (
        <section className="mt-14">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-normal text-foreground sm:text-3xl">
              {isEs ? "Tus salas privadas" : "Your private rooms"}
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
              {boards.length}{" "}
              {boards.length === 1
                ? isEs
                  ? "sala"
                  : "room"
                : isEs
                  ? "salas"
                  : "rooms"}
            </span>
          </div>

          <div className="mt-8 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board) => {
              const roomWorks = board.artworkSlugs
                .map((slug) => allArtworks.find((a) => a.slug === slug))
                .filter((a): a is ArtworkDto => Boolean(a));
              const isSelected = selectedBoardId === board.id;

              return (
                <article
                  key={board.id}
                  className="group flex flex-col transition-transform duration-500 ease-out hover:-translate-y-1"
                >
                  {/* Visual Mosaic Cover (Click to Enter Room) */}
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedBoardId(isSelected ? "all" : board.id)
                    }
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#0a0908] text-left"
                  >
                    {roomWorks.length > 0 ? (
                      <div
                        className={`grid h-full w-full gap-[2px] ${
                          roomWorks.length === 1
                            ? "grid-cols-1"
                            : roomWorks.length === 2
                              ? "grid-cols-2"
                              : "grid-cols-3"
                        }`}
                      >
                        {roomWorks.slice(0, 3).map((work) => (
                          <div
                            key={work.slug}
                            className="relative h-full w-full overflow-hidden"
                          >
                            <Image
                              src={work.imagePath}
                              alt={work.title}
                              fill
                              unoptimized
                              sizes="260px"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="relative flex h-full w-full items-center justify-center">
                        <div
                          aria-hidden="true"
                          style={{
                            background: `radial-gradient(circle at 50% 45%, ${board.accentColor}38, transparent 70%)`,
                          }}
                          className="pointer-events-none absolute inset-0"
                        />
                        <span className="relative font-display text-lg italic text-muted/80">
                          {isEs
                            ? "Sala lista para curar obras"
                            : "Room ready for artworks"}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: board.accentColor }}
                      className={`absolute inset-x-0 top-0 transition-all duration-300 ${
                        isSelected ? "h-[3px]" : "h-[1.5px] opacity-75"
                      }`}
                    />
                  </button>

                  {/* Room Metadata & Direct Curation Controls */}
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedBoardId(isSelected ? "all" : board.id)
                        }
                        className={`cursor-pointer text-left font-display text-2xl font-normal transition-colors ${
                          isSelected
                            ? "text-gold"
                            : "text-foreground group-hover:text-gold"
                        }`}
                      >
                        {board.name}
                      </button>
                      {board.description && (
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {board.description}
                        </p>
                      )}
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/85">
                        {roomWorks.length}{" "}
                        {roomWorks.length === 1
                          ? isEs
                            ? "obra"
                            : "work"
                          : isEs
                            ? "obras"
                            : "works"}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setPickerBoardId(board.id)}
                        className="inline-flex cursor-pointer items-center gap-1 border border-border/80 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-foreground/90 transition-colors hover:border-gold hover:text-gold"
                      >
                        <Plus className="h-3 w-3 text-gold" aria-hidden="true" />
                        <span>{isEs ? "Obras" : "Add"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteBoard(board.id, locale)}
                        aria-label={dict.atelier.deleteBoard}
                        className="cursor-pointer p-1.5 text-muted/75 transition-colors hover:text-crimson"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ACTIVE GALLERY WALL: Saved Works OR Inside Selected Private Room */}
      <section className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedBoardId("all")}
              className={`relative cursor-pointer px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.22em] transition-colors ${
                selectedBoardId === "all"
                  ? "text-gold"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {selectedBoardId === "all" && (
                <motion.span
                  layoutId="atelier-active-room"
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  className="absolute inset-0 bg-surface-elevated"
                />
              )}
              <span className="relative z-10">
                {isEs ? "Todas mis guardadas" : "All saved"} (
                {savedArtworks.length})
              </span>
            </button>

            {boards.map((board) => {
              const active = selectedBoardId === board.id;
              return (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => setSelectedBoardId(board.id)}
                  className={`relative cursor-pointer px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.22em] transition-colors ${
                    active ? "text-gold" : "text-muted hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="atelier-active-room"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-surface-elevated"
                    />
                  )}
                  <span className="relative z-10">
                    {board.name} ({board.artworkSlugs.length})
                  </span>
                </button>
              );
            })}
          </div>

          {activeBoard && (
            <button
              type="button"
              onClick={() => setPickerBoardId(activeBoard.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 border-b border-gold/60 pb-0.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-gold transition-colors hover:text-foreground"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isEs
                  ? `Agregar obras a ${activeBoard.name}`
                  : `Curate works in ${activeBoard.name}`}
              </span>
            </button>
          )}
        </div>

        {displayedArtworks.length === 0 ? (
          <div className="mt-8 bg-surface/40 px-8 py-16 text-center">
            <p className="font-display text-2xl italic text-foreground/85">
              {activeBoard
                ? isEs
                  ? `«${activeBoard.name}» aún espera su primera pintura.`
                  : `“${activeBoard.name}” still awaits its first canvas.`
                : isEs
                  ? "Tu gabinete aún está en silencio."
                  : "Your cabinet is still quiet."}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              {activeBoard
                ? isEs
                  ? "Selecciona pinturas directamente desde la colección para dar vida a esta sala."
                  : "Select canvases directly from the collection to bring this room to life."
                : dict.atelier.emptyWorksDesc}
            </p>
            <div className="mt-7">
              {activeBoard ? (
                <button
                  type="button"
                  onClick={() => setPickerBoardId(activeBoard.id)}
                  className="inline-flex cursor-pointer items-center gap-2 border border-gold/60 px-6 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  <Plus className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>
                    {isEs ? "Elegir obras ahora" : "Choose artworks now"}
                  </span>
                </button>
              ) : (
                <Link
                  href={`/${locale}/archive`}
                  className="inline-flex items-center gap-2 border-b border-gold pb-1 font-mono text-[10.5px] uppercase tracking-[0.24em] text-foreground transition-colors hover:text-gold"
                >
                  <span>{dict.atelier.exploreNow}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:mt-10 sm:gap-x-9 sm:gap-y-14 lg:grid-cols-3">
            {displayedArtworks.map((work) => (
              <article
                key={work.slug}
                className="group flex flex-col transition-transform duration-500 ease-out hover:-translate-y-1.5"
              >
                <Link
                  href={`/${locale}/archive/${work.slug}`}
                  className="relative block aspect-[3/4] overflow-hidden bg-[#050505]"
                >
                  <Image
                    src={work.imagePath}
                    alt={work.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent"
                  />
                </Link>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/${locale}/archive/${work.slug}`}
                      className="block font-display text-2xl font-normal text-foreground transition-colors group-hover:text-gold"
                    >
                      {work.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      {work.artist} · {work.yearDisplay}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      activeBoard
                        ? assignArtworkToBoard(activeBoard.id, work.slug)
                        : toggleSavedArtwork(work.slug)
                    }
                    className="shrink-0 cursor-pointer font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-crimson"
                  >
                    {dict.atelier.removeWork}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* SLIDE-OVER CURATORIAL ARTWORK PICKER FOR ANY PRIVATE ROOM */}
      <AnimatePresence>
        {pickerBoard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={pickerBoard.name}
            onClick={() => setPickerBoardId(null)}
            className="fixed inset-0 z-[75] flex justify-end bg-[#050505]/85 backdrop-blur-md"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col border-l border-border/70 bg-background shadow-2xl"
            >
              <header className="flex items-center justify-between border-b border-border/60 px-7 py-5 sm:px-9">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-gold">
                    {isEs ? "Curando sala" : "Curating room"}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-normal text-foreground">
                    {pickerBoard.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPickerBoardId(null)}
                  aria-label="Close"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-7 py-6 sm:px-9">
                <p className="text-xs text-muted">
                  {isEs
                    ? "Toca cualquier pintura para incluirla o retirarla de esta sala privada."
                    : "Click any canvas to add or remove it from this private room."}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
                  {allArtworks.map((work) => {
                    const inRoom = pickerBoard.artworkSlugs.includes(work.slug);
                    return (
                      <button
                        key={work.slug}
                        type="button"
                        onClick={() => {
                          assignArtworkToBoard(pickerBoard.id, work.slug);
                          if (!inRoom && !savedSlugs.includes(work.slug)) {
                            toggleSavedArtwork(work.slug);
                          }
                        }}
                        className="group/pick relative cursor-pointer text-left focus:outline-none"
                      >
                        <div
                          className={`relative aspect-[3/4] w-full overflow-hidden bg-[#050505] transition-all ${
                            inRoom ? "ring-2 ring-gold" : "opacity-80 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={work.imagePath}
                            alt={work.title}
                            fill
                            unoptimized
                            sizes="180px"
                            className="object-cover transition-transform duration-500 group-hover/pick:scale-105"
                          />
                          {inRoom && (
                            <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center bg-gold text-obsidian">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <p className="mt-2 line-clamp-1 font-display text-base text-foreground">
                          {work.title}
                        </p>
                        <p className="line-clamp-1 text-[11px] text-muted">
                          {work.artist}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <footer className="flex items-center justify-between border-t border-border/60 px-7 py-4 sm:px-9">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {pickerBoard.artworkSlugs.length}{" "}
                  {isEs ? "obras seleccionadas" : "selected works"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBoardId(pickerBoard.id);
                    setPickerBoardId(null);
                  }}
                  className="cursor-pointer border-b border-gold pb-0.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-gold transition-colors hover:text-foreground"
                >
                  {isEs ? "Ver sala terminada →" : "View curated room →"}
                </button>
              </footer>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
