import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/dictionaries";
import { ExhibitionsView, listExhibitions } from "@/modules/exhibitions";

interface ExhibitionsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ExhibitionsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.exhibitionsTitle,
    description: dict.meta.exhibitionsDescription,
  };
}

export default async function ExhibitionsPage({
  params,
}: ExhibitionsPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const exhibitions = await listExhibitions(locale);

  return (
    <ExhibitionsView
      locale={locale}
      dict={dict.exhibitions}
      initialExhibitions={exhibitions}
    />
  );
}
