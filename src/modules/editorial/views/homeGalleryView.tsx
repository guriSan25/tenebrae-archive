"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { ArtworkDto } from "@/modules/artworks/model/artworkTypes";
import { ArtworkCard } from "@/modules/artworks/components/artworkCard";
import type { ExhibitionDto } from "@/modules/exhibitions/model/exhibitionTypes";
import { MotionReveal } from "@/shared/components/motionReveal";
import type { EssayDto } from "../model/editorialTypes";
import { HeroGalleryShowcase } from "../components/heroGalleryShowcase";

interface HomeGalleryViewProps {
  locale: Locale;
  dict: Dictionary;
  featuredArtworks: ArtworkDto[];
  exhibitions: ExhibitionDto[];
  essays: EssayDto[];
}

const visionarySlices = [
  {
    slug: "zdzislaw-beksinski",
    name: "Zdzisław Beksiński",
    metaEs: "POLONIA · 1929–2005",
    metaEn: "POLAND · 1929–2005",
    roleEs: "Surrealismo Distópico",
    roleEn: "Dystopian Surrealism",
    image: "/images/artworks/nocturne-cathedral-ash.jpg",
  },
  {
    slug: "suguru-tanaka",
    name: "Suguru Tanaka",
    metaEs: "JAPÓN · CONTEMPORÁNEO",
    metaEn: "JAPAN · CONTEMPORARY",
    roleEs: "Neo-Gótico Atmosférico",
    roleEn: "Neo-Gothic Atmosphere",
    image: "/images/artworks/nocturne-mist-sentinel.jpg",
  },
  {
    slug: "giovanni-battista-piranesi",
    name: "G. B. Piranesi",
    metaEs: "ITALIA · 1720–1778",
    metaEn: "ITALY · 1720–1778",
    roleEs: "Arquitectura del Abismo",
    roleEn: "Architecture of the Abyss",
    image: "/images/artworks/piranesi-imaginary-prison.jpg",
  },
  {
    slug: "francisco-de-zurbaran",
    name: "Francisco de Zurbarán",
    metaEs: "ESPAÑA · 1598–1664",
    metaEn: "SPAIN · 1598–1664",
    roleEs: "Claroscuro & Silencio",
    roleEn: "Chiaroscuro & Silence",
    image: "/images/artworks/zurbaran-chiaroscuro.jpg",
  },
] as const;

export function HomeGalleryView({
  locale,
  dict,
  featuredArtworks,
  exhibitions,
  essays,
}: HomeGalleryViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const isEs = locale === "es";

  const legacyRef = useRef<HTMLElement>(null);
  const { scrollYProgress: legacyProgress } = useScroll({
    target: legacyRef,
    offset: ["start end", "end start"],
  });
  const museY = useTransform(legacyProgress, [0, 1], [36, -36]);

  return (
    <div className="bg-background">
      {/* ACT I: FULL-VIEWPORT MONUMENTAL GOTHIC HERO */}
      <HeroGalleryShowcase locale={locale} dict={dict.home} />

      {/* ACT II: MANIFESTO + CHIAROSCURO SCULPTURE CLOSE-UP */}
      <section
        id="sanctuary"
        className="relative overflow-hidden border-b border-border py-28 sm:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-55 lg:w-[66%] lg:opacity-90"
        >
          <Image
            src="/images/sculptures/statue-closeup.png"
            alt=""
            fill
            unoptimized
            sizes="70vw"
            className="statue-mask-radial object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/72 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <MotionReveal className="max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-gold">
              {isEs ? "I · El Manifiesto" : "I · The Manifesto"}
            </p>
            <p className="mt-6 font-display text-3xl font-normal leading-[1.24] tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
              {isEs ? (
                <>
                  Tenebrae es un santuario para quienes encuentran belleza en la{" "}
                  <span className="italic text-gold">penumbra</span>, en la
                  arquitectura del silencio y en la profundidad emocional del
                  arte gótico.
                </>
              ) : (
                <>
                  Tenebrae is a sanctuary for those who find beauty in{" "}
                  <span className="italic text-gold">stillness</span>, in the
                  weight of marble shadow, and in the emotional gravity of
                  gothic painting.
                </>
              )}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
              <span>XXVI {isEs ? "Obras" : "Works"}</span>
              <span className="h-3 w-[1px] bg-border" />
              <span>{isEs ? "Cinco Siglos" : "Five Centuries"}</span>
              <span className="h-3 w-[1px] bg-border" />
              <span>1577 — 2026</span>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ACT III: OUR LEGACY — SCULPTED CINZEL DECORATIVE + FLOATING TRANSPARENT MUSE */}
      <section
        ref={legacyRef}
        className="relative overflow-hidden border-b border-border py-28 sm:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
        >
          <span className="font-gothic text-[clamp(3.6rem,13vw,11.5rem)] leading-none tracking-[0.12em] text-foreground/[0.065] dark:text-[#f3ede4]/[0.075]">
            {isEs ? "LEGADO" : "LEGACY"}
          </span>
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <MotionReveal className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-gold">
              {isEs ? "II · Contemplación" : "II · Contemplation"}
            </p>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.1] text-foreground sm:text-5xl">
              {isEs ? (
                <>
                  Cada lienzo respira en su propia{" "}
                  <span className="italic text-gold">sombra.</span>
                </>
              ) : (
                <>
                  Every canvas breathes inside its own{" "}
                  <span className="italic text-gold">shadow.</span>
                </>
              )}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              {isEs
                ? "Desde el tenebrismo de Zurbarán y las bóvedas imposibles de Piranesi hasta los paisajes oníricos del surrealismo oscuro: recorre la colección por corriente, siglo, atmósfera o pigmento."
                : "From Zurbarán's tenebrism and Piranesi's impossible vaults to the dreamscapes of dark surrealism—wander the collection by movement, century, atmosphere, or pigment."}
            </p>
            <Link
              href={`/${locale}/archive`}
              className="group mt-8 inline-flex items-center gap-2.5 border-b border-gold pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-foreground transition-colors hover:text-gold"
            >
              <span>{dict.home.viewFullArchive}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MotionReveal>

          <div className="flex justify-center lg:col-span-7">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: museY }}
              className="relative h-[460px] w-full max-w-[400px] sm:h-[560px]"
            >
              <Image
                src="/images/sculptures/muse-legacy.png"
                alt="TENEBRAE Musa Velada con Orbe Lunar"
                fill
                unoptimized
                sizes="(max-width: 768px) 90vw, 400px"
                className="statue-mask-vertical object-contain drop-shadow-[0_28px_64px_rgba(0,0,0,0.88)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ACT IV: BROKEN-GRID ASYMMETRIC GALLERY WALL */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-4 border-b border-border pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-gold">
              {isEs ? "III · Salas Destacadas" : "III · Featured Rooms"}
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              {dict.home.featuredHeading}
            </h2>
          </div>
          <Link
            href={`/${locale}/archive`}
            className="group inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-gold transition-colors hover:text-crimson"
          >
            <span>{dict.home.viewFullArchive}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </MotionReveal>

        <div className="mt-16 grid gap-x-9 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {featuredArtworks.map((work, idx) => (
            <div
              key={work.slug}
              className={idx % 3 === 1 ? "lg:translate-y-14" : ""}
            >
              <ArtworkCard
                artwork={work}
                locale={locale}
                dict={dict.archive}
                index={idx}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ACT V: THE MASTERS BEHIND THE SHADOW */}
      <section className="relative overflow-hidden border-y border-border bg-surface/40 py-28 sm:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 select-none items-center justify-center"
        >
          <span className="font-gothic text-[clamp(3.6rem,13vw,11.5rem)] leading-none tracking-[0.12em] text-foreground/[0.065] dark:text-[#f3ede4]/[0.075]">
            {isEs ? "MAESTROS" : "MASTERS"}
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <MotionReveal className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-gold">
                {isEs ? "IV · Genealogía Pictórica" : "IV · Pictorial Lineage"}
              </p>
              <h2 className="mt-2 font-display text-4xl font-normal text-foreground sm:text-5xl">
                {isEs ? (
                  <>
                    Voces que habitaron la{" "}
                    <span className="italic text-gold">oscuridad</span>
                  </>
                ) : (
                  <>
                    Voices Who Inhabited the{" "}
                    <span className="italic text-gold">Dark</span>
                  </>
                )}
              </h2>
            </div>
            <Link
              href={`/${locale}/masters`}
              className="group inline-flex w-fit items-center gap-2 border-b border-gold pb-1 font-mono text-[11px] uppercase tracking-[0.24em] text-gold hover:text-crimson"
            >
              <span>
                {isEs ? "Explorar monografías" : "Explore monographs"}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </MotionReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visionarySlices.map((artist, idx) => (
              <motion.div
                key={artist.slug}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 28, filter: "blur(4px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={idx % 2 === 1 ? "lg:mt-12" : ""}
              >
                <Link
                  href={`/${locale}/masters`}
                  className="group relative block overflow-hidden border border-border/80 bg-obsidian transition-colors duration-500 hover:border-gold/65"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={artist.image}
                      alt={artist.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover grayscale contrast-125 brightness-75 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-95"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />

                    <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.24em] text-gold">
                      0{idx + 1}
                    </span>

                    <div className="absolute inset-x-4 bottom-5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-parchment/75">
                        {isEs ? artist.metaEs : artist.metaEn}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-normal text-parchment transition-colors duration-300 group-hover:text-gold">
                        {artist.name}
                      </h3>
                      <p className="mt-1 font-display text-xs italic text-gold/90">
                        {isEs ? artist.roleEs : artist.roleEn}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT VI: HAIRLINE CURATORIAL INDEX — EXHIBITIONS & JOURNAL */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Exhibitions Editorial Ledger */}
          <MotionReveal className="lg:col-span-7">
            <div className="flex items-end justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                  {isEs ? "V · Programa de Salas" : "V · Exhibition Program"}
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-normal text-foreground">
                  {dict.home.exhibitionsHeading}
                </h2>
              </div>
              <Link
                href={`/${locale}/exhibitions`}
                className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold hover:text-crimson"
              >
                {dict.home.viewAllExhibitions} ↗
              </Link>
            </div>

            <div className="divide-y divide-border">
              {exhibitions.map((exh) => (
                <Link
                  key={exh.slug}
                  href={`/${locale}/exhibitions`}
                  className="group flex flex-col justify-between gap-2 py-6 transition-colors sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                      {exh.code} · {exh.dateRange}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl font-normal text-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-gold">
                      {exh.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">
                      {exh.galleryHall}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-crimson">
                    {exh.availableSeats} {dict.exhibitions.seatsLeft} →
                  </span>
                </Link>
              ))}
            </div>
          </MotionReveal>

          {/* Journal Editorial Ledger */}
          <MotionReveal delay={0.1} className="lg:col-span-5">
            <div className="flex items-end justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                  {isEs ? "VI · Ensayos" : "VI · Essays"}
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-normal text-foreground">
                  {dict.home.journalHeading}
                </h2>
              </div>
              <Link
                href={`/${locale}/journal`}
                className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold hover:text-crimson"
              >
                {dict.home.readJournal} ↗
              </Link>
            </div>

            <div className="divide-y divide-border">
              {essays.map((essay) => (
                <Link
                  key={essay.slug}
                  href={`/${locale}/journal`}
                  className="group block py-6"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    <span>
                      {essay.issueNumber} · {essay.category}
                    </span>
                    <span className="text-muted">
                      {essay.readingTime} {dict.journal.minRead}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-normal leading-snug text-foreground transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-gold">
                    {essay.title}
                  </h3>
                </Link>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
