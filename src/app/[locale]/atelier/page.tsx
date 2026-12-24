import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/dictionaries";
import { queryArtworks } from "@/modules/artworks";
import { MyAtelierView } from "@/modules/collections";

interface AtelierPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AtelierPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.atelierTitle,
    description: dict.meta.atelierDescription,
  };
}

export default async function AtelierPage({ params }: AtelierPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const catalog = await queryArtworks({
    locale,
    page: 1,
    limit: 24,
    sort: "featured",
  });

  return (
    <MyAtelierView
      locale={locale}
      dict={dict}
      allArtworks={catalog.items}
    />
  );
}
