import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Ticket } from "lucide-react";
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

const movementTiles = [
  { key: "darkSurrealism", years: "Ecos · Neo-Gótico", color: "#A82E31" },
  { key: "chiaroscuro", years: "1570 – 1665", color: "#6E2323" },
  { key: "gothic", years: "1760 – 1885", color: "#5C4D3E" },
  { key: "symbolism", years: "1870 – 1910", color: "#B08B4F" },
  { key: "romanticism", years: "1785 – 1875", color: "#3A5244" },
  { key: "nocturne", years: "1835 – 1895", color: "#273C4D" },
] as const;

export function HomeGalleryView({
  locale,
  dict,
  featuredArtworks,
  exhibitions,
  essays,
}: HomeGalleryViewProps) {
  return (
    <div>
      {/* 1. Chiaroscuro Editorial Hero */}
      <HeroGalleryShowcase
        locale={locale}
        dict={dict.home}
        heroWorks={featuredArtworks}
      />

      {/* 2. Featured Artworks Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {dict.home.featuredHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {dict.home.featuredSubheading}
            </p>
          </div>
          <Link
            href={`/${locale}/archive`}
            className="inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold text-gold transition-colors hover:text-crimson"
          >
            <span>{dict.home.viewFullArchive}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredArtworks.map((work, idx) => (
            <ArtworkCard
              key={work.slug}
              artwork={work}
              locale={locale}
              dict={dict.archive}
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* 3. Movements of Shadow Directory */}
      <section className="border-y border-border bg-surface/50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {dict.home.movementsHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {dict.home.movementsSubheading}
            </p>
          </MotionReveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {movementTiles.map((mov, idx) => (
              <MotionReveal key={mov.key} delay={idx * 0.05}>
                <Link
                  href={`/${locale}/archive?movement=${mov.key}`}
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lg"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: mov.color }}
                    className="absolute inset-y-0 left-0 w-1.5"
                  />
                  <div className="pl-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      {mov.years}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-foreground transition-colors group-hover:text-gold">
                      {dict.archive.movements[mov.key]}
                    </h3>
                  </div>
                  <Compass
                    className="h-5 w-5 text-muted transition-transform duration-300 group-hover:rotate-45 group-hover:text-gold"
                    aria-hidden="true"
                  />
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Exhibitions & Journal Split */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Exhibitions Preview */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-b border-border pb-4">
              <div>
                <h2 className="font-display text-3xl font-semibold text-foreground">
                  {dict.home.exhibitionsHeading}
                </h2>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  {dict.home.exhibitionsSubheading}
                </p>
              </div>
              <Link
                href={`/${locale}/exhibitions`}
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-gold hover:text-crimson"
              >
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.home.viewAllExhibitions}</span>
              </Link>
            </div>

            <div className="mt-6 divide-y divide-border">
              {exhibitions.map((exh) => (
                <Link
                  key={exh.slug}
                  href={`/${locale}/exhibitions`}
                  className="group flex flex-col justify-between gap-2 py-5 first:pt-2 sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-gold">
                      {exh.code} · {exh.dateRange}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-foreground transition-colors group-hover:text-gold">
                      {exh.title}
                    </h3>
                    <p className="text-xs text-muted">{exh.galleryHall}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-semibold text-crimson">
                    {exh.availableSeats} {dict.exhibitions.seatsLeft} →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Curatorial Journal Preview */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between border-b border-border pb-4">
              <div>
                <h2 className="font-display text-3xl font-semibold text-foreground">
                  {dict.home.journalHeading}
                </h2>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  {dict.home.journalSubheading}
                </p>
              </div>
              <Link
                href={`/${locale}/journal`}
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-gold hover:text-crimson"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.home.readJournal}</span>
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {essays.map((essay) => (
                <Link
                  key={essay.slug}
                  href={`/${locale}/journal`}
                  className="group block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-gold/60"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-gold">
                    <span>
                      {essay.issueNumber} · {essay.category}
                    </span>
                    <span>
                      {essay.readingTime} {dict.journal.minRead}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground group-hover:text-gold">
                    {essay.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {essay.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
