import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n/config";
import { listMasters, MastersLineageView } from "@/modules/masters";

interface MastersPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: MastersPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title:
      locale === "es"
        ? "Maestros & Linaje | NOCTURNE"
        : "Masters & Lineage | NOCTURNE",
    description:
      locale === "es"
        ? "Historias, técnicas y obras emblemáticas comentadas de Zdzisław Beksiński, Suguru Tanaka, Piranesi, Zurbarán, Rossetti y Moreau."
        : "Historical dossiers and commented masterworks of Zdzisław Beksiński, Suguru Tanaka, Piranesi, Zurbarán, Rossetti, and Moreau.",
  };
}

export default async function MastersPage({ params }: MastersPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const masters = listMasters(locale, "all");
  return <MastersLineageView locale={locale} masters={masters} />;
}
