import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/dictionaries";
import {
  ArtworkDetailView,
  getArtworkDetailBySlug,
  listAllArtworkSlugs,
} from "@/modules/artworks";

interface ArtworkPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const slugs = listAllArtworkSlugs();
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: ArtworkPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const detail = await getArtworkDetailBySlug(slug, locale);
  if (!detail) return {};
  return {
    title: `${detail.artwork.title} — ${detail.artwork.artist} | NOCTURNE`,
    description: detail.artwork.summary,
  };
}

export default async function ArtworkDetailPage({ params }: ArtworkPageProps) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const detail = await getArtworkDetailBySlug(slug, locale);
  if (!detail) notFound();

  const dict = getDictionary(locale);

  return (
    <ArtworkDetailView
      locale={locale}
      dict={dict.archive}
      artwork={detail.artwork}
      related={detail.related}
    />
  );
}
