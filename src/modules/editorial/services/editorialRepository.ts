import type { Locale } from "@/shared/i18n/config";
import { isDatabaseReachable, prisma } from "@/shared/services/prismaClient";
import { seedEssays, type SeedEssayRecord } from "../../../../prisma/seedData";
import type { EssayDto } from "../model/editorialTypes";

type RawEssay = SeedEssayRecord & { id?: string };

function mapEssay(row: RawEssay, locale: Locale): EssayDto {
  return {
    id: row.id ?? row.slug,
    slug: row.slug,
    issueNumber: row.issueNumber,
    title: locale === "es" ? row.titleEs : row.titleEn,
    excerpt: locale === "es" ? row.excerptEs : row.excerptEn,
    body: locale === "es" ? row.bodyEs : row.bodyEn,
    category: locale === "es" ? row.categoryEs : row.categoryEn,
    readingTime: row.readingTime,
    publishedDate: row.publishedDate,
    coverImage: row.coverImage,
  };
}

export async function listJournalEssays(locale: Locale): Promise<EssayDto[]> {
  if (await isDatabaseReachable()) {
    try {
      const rows = await prisma.journalEssay.findMany({
        orderBy: { issueNumber: "asc" },
      });
      if (rows.length > 0) {
        return rows.map((row) => mapEssay(row, locale));
      }
    } catch {
      // Fallback to curated seed if PostgreSQL is offline
    }
  }
  return seedEssays.map((row) => mapEssay(row, locale));
}
