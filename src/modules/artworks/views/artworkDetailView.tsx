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
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <Link
          href={`/${locale}/archive`}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-muted transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
          <span>{dict.backToArchive}</span>
        </Link>

        <span className="font-mono text-xs text-gold">
          {dict.catalogueNumber}: {artwork.catalogueCode}
        </span>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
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

          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            {artwork.title}
          </h1>
          <p className="mt-2 font-display text-xl italic text-gold">
            {artwork.artist} · {artwork.yearDisplay}
          </p>

          <p className="mt-5 text-base leading-relaxed text-foreground/90">
            {artwork.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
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
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-xs font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <span>{dict.sourceLink}</span>
              <ExternalLink className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </a>
          </div>

          {/* Curatorial Reading */}
          <section className="mt-8 border-l-2 border-crimson pl-5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {dict.curatorialNote}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {artwork.curatorialNote}
            </p>
          </section>

          {/* Museum Technical Placard */}
          <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface p-5 text-xs sm:text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {dict.mediumLabel}
              </dt>
              <dd className="mt-1 font-medium text-foreground">
                {artwork.medium}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {dict.dimensionsLabel}
              </dt>
              <dd className="mt-1 font-mono text-xs text-foreground">
                {artwork.dimensions}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {dict.originLabel}
              </dt>
              <dd className="mt-1 font-medium text-foreground">
                {artwork.originRegion}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {dict.museumLabel}
              </dt>
              <dd className="mt-1 font-medium text-foreground">
                {artwork.museum}
              </dd>
            </div>
            <div className="col-span-2 flex items-center gap-2 border-t border-border pt-3 font-mono text-[11px] text-patina">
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
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="font-display text-3xl font-semibold text-foreground">
            {dict.relatedWorks}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
