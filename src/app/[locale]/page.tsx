import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/dictionaries";
import { getFeaturedArtworks } from "@/modules/artworks";
import { listExhibitions } from "@/modules/exhibitions";
import { HomeGalleryView, listJournalEssays } from "@/modules/editorial";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const [featuredArtworks, exhibitions, essays] = await Promise.all([
    getFeaturedArtworks(locale),
    listExhibitions(locale),
    listJournalEssays(locale),
  ]);

  return (
    <HomeGalleryView
      locale={locale}
      dict={dict}
      featuredArtworks={featuredArtworks}
      exhibitions={exhibitions}
      essays={essays}
    />
  );
}
