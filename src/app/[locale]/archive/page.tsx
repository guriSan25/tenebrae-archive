import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/dictionaries";
import {
  ArchiveCatalogView,
  artworkQuerySchema,
  getArtworkFacets,
  queryArtworks,
} from "@/modules/artworks";

interface ArchivePageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.archiveTitle,
    description: dict.meta.archiveDescription,
  };
}

export default async function ArchivePage({
  params,
  searchParams,
}: ArchivePageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const sp = await searchParams;
  const pick = (key: string) =>
    typeof sp[key] === "string" ? sp[key] : undefined;

  const parsed = artworkQuerySchema.safeParse({
    locale,
    page: pick("page") ?? "1",
    limit: "6",
    q: pick("q"),
    movement: pick("movement"),
    century: pick("century"),
    mood: pick("mood"),
    color: pick("color"),
    sort: pick("sort") ?? "featured",
  });

  const query = parsed.success
    ? parsed.data
    : { locale, page: 1, limit: 6, sort: "featured" as const };

  const dict = getDictionary(locale);
  const facets = getArtworkFacets();
  const result = await queryArtworks(query);
  const totalPages = Math.max(1, Math.ceil(result.total / query.limit));

  return (
    <ArchiveCatalogView
      locale={locale}
      dict={dict.archive}
      facets={facets}
      initialItems={result.items}
      initialMeta={{
        page: query.page,
        limit: query.limit,
        total: result.total,
        totalPages,
        hasNext: query.page < totalPages,
        hasPrev: query.page > 1,
      }}
      initialFilters={{
        q: query.q,
        movement: query.movement,
        century: query.century,
        mood: query.mood,
        color: query.color,
        sort: query.sort,
        page: query.page,
      }}
    />
  );
}
