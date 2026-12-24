import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/dictionaries";
import { EditorialJournalView, listJournalEssays } from "@/modules/editorial";

interface JournalPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: JournalPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.journalTitle,
    description: dict.meta.journalDescription,
  };
}

export default async function JournalPage({ params }: JournalPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const essays = await listJournalEssays(locale);

  return (
    <EditorialJournalView
      locale={locale}
      dict={dict.journal}
      essays={essays}
    />
  );
}
