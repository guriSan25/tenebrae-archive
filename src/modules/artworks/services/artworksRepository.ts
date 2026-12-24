import type { Prisma } from "@prisma/client";
import type { Locale } from "@/shared/i18n/config";
import { isDatabaseReachable, prisma } from "@/shared/services/prismaClient";
import {
  seedArtworks,
  type SeedArtworkRecord,
} from "../../../../prisma/seedData";
import type {
  ArtworkDto,
  ArtworkFacets,
  ArtworkQueryParams,
} from "../model/artworkTypes";

type RawArtwork = SeedArtworkRecord & { id?: string };

function mapToDto(record: RawArtwork, locale: Locale): ArtworkDto {
  return {
    id: record.id ?? record.slug,
    slug: record.slug,
    catalogueCode: record.catalogueCode,
    title: locale === "es" ? record.titleEs : record.titleEn,
    artist: record.artist,
    artistNationality: record.artistNationality,
    yearDisplay: record.yearDisplay,
    yearSort: record.yearSort,
    century: record.century,
    movement: record.movement,
    mood: record.mood,
    medium: locale === "es" ? record.mediumEs : record.mediumEn,
    dimensions: record.dimensions,
    museum: record.museum,
    originRegion: record.originRegion,
    dominantColorHex: record.dominantColorHex,
    dominantColorKey: record.dominantColorKey,
    orientation: record.orientation === "landscape" ? "landscape" : "portrait",
    imagePath: record.imagePath,
    sourceUrl: record.sourceUrl,
    license: record.license,
    summary: locale === "es" ? record.summaryEs : record.summaryEn,
    curatorialNote:
      locale === "es" ? record.curatorialNoteEs : record.curatorialNoteEn,
    featured: record.featured,
  };
}

function querySeedFallback(params: ArtworkQueryParams) {
  let rows = [...seedArtworks];

  if (params.q) {
    const term = params.q.toLowerCase();
    rows = rows.filter(
      (r) =>
        r.titleEs.toLowerCase().includes(term) ||
        r.titleEn.toLowerCase().includes(term) ||
        r.artist.toLowerCase().includes(term) ||
        r.catalogueCode.toLowerCase().includes(term) ||
        r.museum.toLowerCase().includes(term) ||
        r.originRegion.toLowerCase().includes(term),
    );
  }
  if (params.movement && params.movement !== "all") {
    rows = rows.filter((r) => r.movement === params.movement);
  }
  if (params.century && params.century !== "all") {
    rows = rows.filter((r) => r.century === params.century);
  }
  if (params.mood && params.mood !== "all") {
    rows = rows.filter((r) => r.mood === params.mood);
  }
  if (params.color && params.color !== "all") {
    rows = rows.filter((r) => r.dominantColorKey === params.color);
  }

  switch (params.sort) {
    case "oldest":
      rows.sort((a, b) => a.yearSort - b.yearSort);
      break;
    case "newest":
      rows.sort((a, b) => b.yearSort - a.yearSort);
      break;
    case "title":
      rows.sort((a, b) =>
        (params.locale === "es" ? a.titleEs : a.titleEn).localeCompare(
          params.locale === "es" ? b.titleEs : b.titleEn,
        ),
      );
      break;
    case "featured":
    default:
      rows.sort((a, b) => Number(b.featured) - Number(a.featured) || a.yearSort - b.yearSort);
      break;
  }

  const total = rows.length;
  const start = (params.page - 1) * params.limit;
  const pageItems = rows
    .slice(start, start + params.limit)
    .map((r) => mapToDto(r, params.locale));

  return { items: pageItems, total, source: "seed-fallback" as const };
}

export async function queryArtworks(params: ArtworkQueryParams): Promise<{
  items: ArtworkDto[];
  total: number;
  source: "postgresql" | "seed-fallback";
}> {
  if (!(await isDatabaseReachable())) {
    return querySeedFallback(params);
  }
  try {
    const where: Prisma.ArtworkWhereInput = {};

    if (params.q) {
      where.OR = [
        { titleEs: { contains: params.q, mode: "insensitive" } },
        { titleEn: { contains: params.q, mode: "insensitive" } },
        { artist: { contains: params.q, mode: "insensitive" } },
        { catalogueCode: { contains: params.q, mode: "insensitive" } },
        { museum: { contains: params.q, mode: "insensitive" } },
        { originRegion: { contains: params.q, mode: "insensitive" } },
      ];
    }
    if (params.movement && params.movement !== "all") {
      where.movement = params.movement;
    }
    if (params.century && params.century !== "all") {
      where.century = params.century;
    }
    if (params.mood && params.mood !== "all") {
      where.mood = params.mood;
    }
    if (params.color && params.color !== "all") {
      where.dominantColorKey = params.color;
    }

    const orderBy: Prisma.ArtworkOrderByWithRelationInput[] =
      params.sort === "oldest"
        ? [{ yearSort: "asc" }]
        : params.sort === "newest"
          ? [{ yearSort: "desc" }]
          : params.sort === "title"
            ? [params.locale === "es" ? { titleEs: "asc" } : { titleEn: "asc" }]
            : [{ featured: "desc" }, { yearSort: "asc" }];

    const [total, dbRows] = await Promise.all([
      prisma.artwork.count({ where }),
      prisma.artwork.findMany({
        where,
        orderBy,
        skip: (params.page - 1) * params.limit,
        take: params.limit,
      }),
    ]);

    if (total === 0 && !params.q && !params.movement && !params.century && !params.mood && !params.color) {
      return querySeedFallback(params);
    }

    return {
      items: dbRows.map((row) =>
        mapToDto(
          {
            ...row,
            orientation: row.orientation === "landscape" ? "landscape" : "portrait",
          },
          params.locale,
        ),
      ),
      total,
      source: "postgresql",
    };
  } catch {
    return querySeedFallback(params);
  }
}

export async function getArtworkDetailBySlug(
  slug: string,
  locale: Locale,
): Promise<{ artwork: ArtworkDto; related: ArtworkDto[] } | null> {
  if (await isDatabaseReachable()) {
    try {
      const dbArtwork = await prisma.artwork.findUnique({ where: { slug } });
      if (dbArtwork) {
        const relatedRows = await prisma.artwork.findMany({
          where: {
            slug: { not: slug },
            OR: [{ movement: dbArtwork.movement }, { mood: dbArtwork.mood }],
          },
          take: 3,
          orderBy: { featured: "desc" },
        });

        return {
          artwork: mapToDto(
            {
              ...dbArtwork,
              orientation:
                dbArtwork.orientation === "landscape" ? "landscape" : "portrait",
            },
            locale,
          ),
          related: relatedRows.map((row) =>
            mapToDto(
              {
                ...row,
                orientation:
                  row.orientation === "landscape" ? "landscape" : "portrait",
              },
              locale,
            ),
          ),
        };
      }
    } catch {
      // Fallback to curated seed if PostgreSQL is offline
    }
  }

  const found = seedArtworks.find((item) => item.slug === slug);
  if (!found) return null;

  const related = seedArtworks
    .filter(
      (item) =>
        item.slug !== slug &&
        (item.movement === found.movement || item.mood === found.mood),
    )
    .slice(0, 3)
    .map((item) => mapToDto(item, locale));

  return {
    artwork: mapToDto(found, locale),
    related,
  };
}

export async function getFeaturedArtworks(locale: Locale): Promise<ArtworkDto[]> {
  const result = await queryArtworks({
    locale,
    page: 1,
    limit: 6,
    sort: "featured",
  });
  return result.items;
}

export function getArtworkFacets(): ArtworkFacets {
  const movements = Array.from(new Set(seedArtworks.map((a) => a.movement)));
  const centuries = ["16th", "17th", "18th", "19th", "20th"];
  const moods = Array.from(new Set(seedArtworks.map((a) => a.mood)));
  const colorMap = new Map<string, string>();
  for (const item of seedArtworks) {
    if (!colorMap.has(item.dominantColorKey)) {
      colorMap.set(item.dominantColorKey, item.dominantColorHex);
    }
  }
  const colors = Array.from(colorMap.entries()).map(([key, hex]) => ({
    key,
    hex,
  }));

  return { movements, centuries, moods, colors };
}

export function listAllArtworkSlugs(): string[] {
  return seedArtworks.map((item) => item.slug);
}
