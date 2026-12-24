import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/shared/i18n/config";
import { getDictionary } from "@/shared/i18n/dictionaries";
import {
  getLegalDocument,
  isLegalDocKey,
  legalDocKeys,
  LegalDocumentView,
} from "@/modules/legal";

interface LegalPageProps {
  params: Promise<{ locale: string; doc: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    legalDocKeys.map((doc) => ({ locale, doc })),
  );
}

export async function generateMetadata({
  params,
}: LegalPageProps): Promise<Metadata> {
  const { locale, doc } = await params;
  if (!isValidLocale(locale) || !isLegalDocKey(doc)) return {};
  const content = getLegalDocument(doc, locale);
  return {
    title: `${content.title} | NOCTURNE`,
    description: content.subtitle,
  };
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { locale, doc } = await params;
  if (!isValidLocale(locale) || !isLegalDocKey(doc)) notFound();

  const dict = getDictionary(locale);
  const content = getLegalDocument(doc, locale);

  return (
    <LegalDocumentView
      locale={locale}
      docKey={doc}
      content={content}
      dict={dict.legal}
    />
  );
}
