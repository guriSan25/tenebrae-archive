import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { SaveArtworkButton } from "@/modules/collections";
import { EditorialBadge } from "@/shared/components/editorialBadge";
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
    <article className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <Link
          href={`/${locale}/archive`}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
          <span>{dict.backToArchive}</span>
        </Link>

        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          {dict.catalogueNumber}: {artwork.catalogueCode}
        </span>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <ArtworkMagnifier
            src={artwork.imagePath}
            alt={`${artwork.title} — ${artwork.artist}`}
            hint={dict.magnifierHint}
          />
        </div>

        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <EditorialBadge variant="crimson">
              {dict.movements[artwork.movement] ?? artwork.movement}
            </EditorialBadge>
            <EditorialBadge variant="gold">
              {dict.moods[artwork.mood] ?? artwork.mood}
            </EditorialBadge>
            <EditorialBadge variant="patina">{artwork.license}</EditorialBadge>
          </div>

          <h1 className="mt-5 font-display text-4xl font-light leading-[1.06] tracking-tight text-foreground sm:text-5xl">
            {artwork.title}
          </h1>
          <p className="mt-2 font-display text-xl italic text-gold">
            {artwork.artist} · {artwork.yearDisplay}
          </p>

          <p className="mt-6 text-base leading-relaxed text-foreground/90">
            {artwork.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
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
              className="inline-flex h-11 items-center gap-2 border border-border bg-transparent px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <span>{dict.sourceLink}</span>
              <ExternalLink className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </a>
          </div>

          {/* Curatorial Reading */}
          <section className="mt-9 border-l border-crimson pl-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
              {dict.curatorialNote}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {artwork.curatorialNote}
            </p>
          </section>

          {/* Museum Technical Placard */}
          <dl className="mt-9 grid grid-cols-2 gap-5 border border-border bg-surface/35 p-6 text-xs sm:text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {dict.mediumLabel}
              </dt>
              <dd className="mt-1.5 font-medium text-foreground">
                {artwork.medium}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {dict.dimensionsLabel}
              </dt>
              <dd className="mt-1.5 font-mono text-xs text-foreground">
                {artwork.dimensions}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {dict.originLabel}
              </dt>
              <dd className="mt-1.5 font-medium text-foreground">
                {artwork.originRegion}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {dict.museumLabel}
              </dt>
              <dd className="mt-1.5 font-medium text-foreground">
                {artwork.museum}
              </dd>
            </div>
            <div className="col-span-2 flex items-center gap-2 border-t border-border pt-4 font-mono text-[11px] text-patina">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {dict.licenseLabel}: {artwork.license}
              </span>
            </div>
          </dl>
        </div>
      </div>

      {/* Related Artworks */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-border pt-14">
          <h2 className="font-display text-3xl font-light text-foreground">
            {dict.relatedWorks}
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
