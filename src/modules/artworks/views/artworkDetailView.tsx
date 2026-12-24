import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { SaveArtworkButton } from "@/modules/collections";
import type { ArtworkDto } from "../model/artworkTypes";
import { ArtworkCard } from "../components/artworkCard";
import { ArtworkMagnifier } from "../components/artworkMagnifier";

interface ArtworkDetailViewProps {
  locale: Locale;
  dict: Dictionary["archive"];
  artwork: ArtworkDto;
  related: ArtworkDto[];
}

export function ArtworkDetailView({
  locale,
  dict,
  artwork,
  related,
}: ArtworkDetailViewProps) {
  return (
    <article className="bg-background">
      {/* Full-Bleed Borderless Split Viewing Chamber */}
      <div className="grid lg:grid-cols-12">
        {/* Left Side: Unframed Full-Bleed Canvas Extending Naturally Across the Left Wing */}
        <div className="lg:sticky lg:top-16 lg:col-span-7 lg:h-[calc(100vh-4rem)]">
          <ArtworkMagnifier
            src={artwork.imagePath}
            alt={`${artwork.title} — ${artwork.artist}`}
            hint={dict.magnifierHint}
            accentHex={artwork.dominantColorHex}
          />
        </div>

        {/* Right Side: Quiet Editorial Curatorial Reading */}
        <div className="flex flex-col justify-between px-6 py-10 sm:px-10 lg:col-span-5 lg:px-12 lg:py-14 xl:px-16">
          <div>
            {/* Subtle Navigation Bar */}
            <div className="flex items-center justify-between gap-4">
              <Link
                href={`/${locale}/archive`}
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>{dict.backToArchive}</span>
              </Link>

              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted/80">
                {artwork.catalogueCode}
              </span>
            </div>

            {/* Poetic Artistic Title Block — Zero Pill Badges */}
            <header className="mt-10">
              <p className="font-display text-lg italic text-gold sm:text-xl">
                {artwork.artist}
                <span className="mx-2 text-muted/60">·</span>
                <span className="text-muted">{artwork.yearDisplay}</span>
              </p>

              <h1 className="mt-3 font-display text-4xl font-normal leading-[1.04] tracking-tight text-foreground sm:text-5xl xl:text-[3.4rem]">
                {artwork.title}
              </h1>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                {dict.movements[artwork.movement] ?? artwork.movement}
                <span className="mx-2.5 text-gold/60">·</span>
                {dict.moods[artwork.mood] ?? artwork.mood}
              </p>
            </header>

            {/* Opening Impression */}
            <p className="mt-8 text-base leading-relaxed text-foreground/90 sm:text-[17px]">
              {artwork.summary}
            </p>

            {/* Seamless Literary Curatorial Reflection */}
            <blockquote className="mt-7 border-l border-gold/45 pl-5 font-display text-lg italic leading-relaxed text-muted">
              {artwork.curatorialNote}
            </blockquote>

            {/* Cohesive Architectural Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <SaveArtworkButton
                slug={artwork.slug}
                artworkTitle={artwork.title}
                locale={locale}
                saveLabel={dict.saveToAtelier}
                savedLabel={dict.savedInAtelier}
              />
              <a
                href={artwork.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 border border-border/80 px-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted transition-colors hover:border-gold hover:text-foreground"
              >
                <span>{dict.sourceLink}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Unboxed Hairline Museum Colophon */}
          <dl className="mt-12 divide-y divide-border/60 border-t border-border/60 text-xs">
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {dict.mediumLabel}
              </dt>
              <dd className="text-right text-foreground/90">
                {artwork.medium}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {dict.dimensionsLabel}
              </dt>
              <dd className="text-right font-mono text-[11px] text-foreground/85">
                {artwork.dimensions}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {dict.originLabel}
              </dt>
              <dd className="text-right text-foreground/90">
                {artwork.originRegion}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {dict.museumLabel}
              </dt>
              <dd className="text-right text-foreground/90">
                {artwork.museum}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {dict.licenseLabel}
              </dt>
              <dd className="text-right font-mono text-[10px] uppercase tracking-[0.16em] text-patina">
                {artwork.license}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related Works in Dialogue */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-border/70 px-5 py-14 sm:px-10 sm:py-20 lg:px-12">
          <h2 className="font-display text-3xl font-normal text-foreground sm:text-4xl">
            {dict.relatedWorks}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:mt-10 sm:gap-x-9 sm:gap-y-14 lg:grid-cols-3">
            {related.map((item, idx) => (
              <ArtworkCard
                key={item.slug}
                artwork={item}
                locale={locale}
                dict={dict}
                index={idx}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
