"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
    roleEs: "Prisiones Imaginarias",
    roleEn: "Imaginary Prisons",
    image: "/images/artworks/piranesi-imaginary-prison.jpg",
  },
  {
    slug: "francisco-de-zurbaran",
    name: "Francisco de Zurbarán",
    metaEs: "ESPAÑA · 1598–1664",
    metaEn: "SPAIN · 1598–1664",
    roleEs: "Claroscuro & Tenebrismo",
    roleEn: "Chiaroscuro & Tenebrism",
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

  return (
    <div className="bg-background">
      {/* ACT I: FULL-VIEWPORT MONUMENTAL GOTHIC HERO */}
      <HeroGalleryShowcase locale={locale} dict={dict.home} />

      {/* ACT II: EDITORIAL SANCTUARY MANIFESTO + CHIAROSCURO SCULPTURE CLOSE-UP */}
      <section
        id="sanctuary"
        className="relative overflow-hidden border-b border-border py-28 sm:py-36"
      >
        {/* Dramatic floating close-up sculpture fading seamlessly into darkness */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-55 lg:w-[68%] lg:opacity-90"
        >
          <Image
            src="/images/sculptures/statue-closeup.png"
            alt=""
            fill
            unoptimized
            sizes="70vw"
            className="statue-mask-radial object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <MotionReveal className="max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
              {isEs ? "01 · El Santuario" : "01 · The Sanctuary"}
            </p>
            <p className="mt-6 font-display text-3xl font-normal leading-[1.24] tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
              {isEs
                ? "Nocturne es un santuario para quienes encuentran belleza en la penumbra, en el detalle escultórico y en la profundidad emocional de la pintura gótica y el claroscuro."
                : "Nocturne is a sanctuary for those who embrace the beauty of darkness, the elegance of shadow, and the timeless emotional depth of gothic and chiaroscuro painting."}
            </p>
            <div className="mt-8 flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>XXVI {isEs ? "Obras" : "Works"}</span>
              <span className="h-3 w-[1px] bg-border" />
              <span>CC0 &amp; {isEs ? "Estudios" : "Studies"}</span>
              <span className="h-3 w-[1px] bg-border" />
              <span>1577 – 2026</span>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ACT III: OUR LEGACY — GIANT BLACKLETTER + TRANSPARENT PNG VEILED MUSE */}
      <section className="relative overflow-hidden border-b border-border py-28 sm:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
        >
          <span className="font-gothic text-[clamp(4.4rem,16vw,14rem)] leading-none text-foreground/[0.08] dark:text-white/[0.085]">
            {isEs ? "Nuestro Legado" : "Our Legacy"}
          </span>
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <MotionReveal className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
              {isEs ? "02 · Curaduría sin ruido" : "02 · Unhurried Curation"}
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl">
              {isEs
                ? "Cada lienzo respira en su propia sombra."
                : "Every canvas breathes inside its own shadow."}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              {isEs
                ? "Desde el tenebrismo de Zurbarán y las prisiones imposibles de Piranesi hasta los ecos contemporáneos del surrealismo oscuro: explora por movimiento, siglo, atmósfera o pigmento dominante."
                : "From Zurbarán's tenebrism and Piranesi's impossible vaults to contemporary echoes of dark surrealism—filter freely by movement, century, atmosphere, or pigment."}
            </p>
            <Link
              href={`/${locale}/archive`}
              className="group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:text-gold"
            >
              <span>{dict.home.viewFullArchive}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MotionReveal>

          <MotionReveal
            delay={0.12}
            className="flex justify-center lg:col-span-7"
          >
            <div className="relative h-[460px] w-full max-w-[400px] sm:h-[560px]">
              <Image
                src="/images/sculptures/muse-legacy.png"
                alt="Nocturne Veiled Muse Holding Lunar Sphere"
                fill
                unoptimized
                sizes="(max-width: 768px) 90vw, 400px"
                className="statue-mask-vertical object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
              />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ACT IV: BROKEN-GRID ASYMMETRIC GALLERY WALL (NO BOXED SAAS CARDS) */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
              {isEs ? "03 · Salas Destacadas" : "03 · Featured Rooms"}
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              {dict.home.featuredHeading}
            </h2>
          </div>
          <Link
            href={`/${locale}/archive`}
            className="inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-gold transition-colors hover:text-crimson"
          >
            <span>{dict.home.viewFullArchive}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Deliberate Editorial Rhythm: subtle vertical stagger creates museum gallery flow */}
        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {featuredArtworks.map((work, idx) => (
            <div
              key={work.slug}
              className={idx % 3 === 1 ? "lg:translate-y-12" : ""}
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

      {/* ACT V: MEET THE VISIONARIES (4 VERTICAL SLICES + GIANT GOTHIC BACKDROP — FROM VIDEO!) */}
      <section className="relative overflow-hidden border-y border-border bg-surface/40 py-28 sm:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 select-none items-center justify-center"
        >
          <span className="font-gothic text-[clamp(4.5rem,17vw,15rem)] leading-none text-foreground/[0.09] dark:text-white/[0.11]">
            {isEs ? "Maestros" : "Visionaries"}
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
                {isEs ? "04 · Linaje de la Sombra" : "04 · Meet the Visionaries"}
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium text-foreground sm:text-5xl">
                {isEs
                  ? "Los artistas detrás de la penumbra"
                  : "The Masters Behind the Shadow"}
              </h2>
            </div>
            <Link
              href={`/${locale}/masters`}
              className="inline-flex w-fit items-center gap-2 border-b border-gold pb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-gold hover:text-crimson"
            >
              <span>{isEs ? "Ver fichas históricas" : "Explore dossiers"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visionarySlices.map((artist, idx) => (
              <motion.div
                key={artist.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={idx % 2 === 1 ? "lg:mt-10" : ""}
              >
                <Link
                  href={`/${locale}/masters`}
                  className="group relative block overflow-hidden border border-border/80 bg-obsidian"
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

                    {/* Top index stamp */}
                    <span className="absolute left-3.5 top-3.5 font-mono text-[10px] tracking-[0.22em] text-gold">
                      0{idx + 1}
                    </span>

                    {/* Bottom Name Overlay */}
                    <div className="absolute inset-x-4 bottom-4">
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-parchment/70">
                        {isEs ? artist.metaEs : artist.metaEn}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-medium text-parchment transition-colors group-hover:text-gold">
                        {artist.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] text-gold/90">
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
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                  {isEs ? "05 · Boletería" : "05 · Box Office"}
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-foreground">
                  {dict.home.exhibitionsHeading}
                </h2>
              </div>
              <Link
                href={`/${locale}/exhibitions`}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold hover:text-crimson"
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
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {exh.code} · {exh.dateRange}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-medium text-foreground transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-gold">
                      {exh.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">
                      {exh.galleryHall}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-crimson">
                    {exh.availableSeats} {dict.exhibitions.seatsLeft} →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Journal Editorial Ledger */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                  {isEs ? "06 · Lecturas" : "06 · Journal"}
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-foreground">
                  {dict.home.journalHeading}
                </h2>
              </div>
              <Link
                href={`/${locale}/journal`}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold hover:text-crimson"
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
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    <span>
                      {essay.issueNumber} · {essay.category}
                    </span>
                    <span className="text-muted">
                      {essay.readingTime} {dict.journal.minRead}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium leading-snug text-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold">
                    {essay.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
