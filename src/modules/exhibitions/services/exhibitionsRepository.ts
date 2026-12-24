import type { Locale } from "@/shared/i18n/config";
import { isDatabaseReachable, prisma } from "@/shared/services/prismaClient";
import {
  seedExhibitions,
  type SeedExhibitionRecord,
} from "../../../../prisma/seedData";
import type { ExhibitionDto, IssuedTicketDto } from "../model/exhibitionTypes";
import type { ReservationInput } from "../model/reservationSchema";
import { generateTicketCode } from "../utils/generateTicketCode";

type RawExhibition = SeedExhibitionRecord & { id?: string };

function mapExhibition(row: RawExhibition, locale: Locale): ExhibitionDto {
  return {
    id: row.id ?? row.slug,
    slug: row.slug,
    code: row.code,
    title: locale === "es" ? row.titleEs : row.titleEn,
    subtitle: locale === "es" ? row.subtitleEs : row.subtitleEn,
    curator: locale === "es" ? row.curatorEs : row.curatorEn,
    galleryHall: locale === "es" ? row.galleryHallEs : row.galleryHallEn,
    dateRange: locale === "es" ? row.dateRangeEs : row.dateRangeEn,
    description: locale === "es" ? row.descriptionEs : row.descriptionEn,
    coverImagePath: row.coverImagePath,
    totalSeats: row.totalSeats,
    reservedSeats: row.reservedSeats,
    availableSeats: Math.max(0, row.totalSeats - row.reservedSeats),
    status: row.status,
  };
}

export async function listExhibitions(
  locale: Locale,
): Promise<ExhibitionDto[]> {
  if (await isDatabaseReachable()) {
    try {
      const rows = await prisma.exhibition.findMany({
        orderBy: { code: "asc" },
      });
      if (rows.length > 0) {
        return rows.map((row) => mapExhibition(row, locale));
      }
    } catch {
      // Fallback to curated seed if PostgreSQL is offline
    }
  }
  return seedExhibitions.map((row) => mapExhibition(row, locale));
}

export async function createExhibitionReservation(
  input: ReservationInput,
): Promise<IssuedTicketDto | null> {
  if (await isDatabaseReachable()) {
    try {
      const dbExhibition = await prisma.exhibition.findUnique({
        where: { slug: input.exhibitionSlug },
      });

      if (dbExhibition) {
        const remaining = dbExhibition.totalSeats - dbExhibition.reservedSeats;
        if (remaining < input.guests) {
          throw new Error("INSUFFICIENT_SEATS");
        }

        const ticketCode = generateTicketCode(dbExhibition.code);
        const created = await prisma.$transaction(async (tx) => {
          await tx.exhibition.update({
            where: { id: dbExhibition.id },
            data: { reservedSeats: { increment: input.guests } },
          });

          return tx.reservation.create({
            data: {
              ticketCode,
              exhibitionId: dbExhibition.id,
              visitorName: input.visitorName,
              visitorEmail: input.visitorEmail,
              visitDate: input.visitDate,
              timeSlot: input.timeSlot,
              guests: input.guests,
              locale: input.locale,
            },
          });
        });

        return {
          ticketCode: created.ticketCode,
          exhibitionTitle:
            input.locale === "es" ? dbExhibition.titleEs : dbExhibition.titleEn,
          galleryHall:
            input.locale === "es"
              ? dbExhibition.galleryHallEs
              : dbExhibition.galleryHallEn,
          visitorName: created.visitorName,
          visitorEmail: created.visitorEmail,
          visitDate: created.visitDate,
          timeSlot: created.timeSlot,
          guests: created.guests,
          issuedAt: created.createdAt.toISOString(),
          storageSource: "postgresql",
        };
      }
    } catch (error) {
      if (error instanceof Error && error.message === "INSUFFICIENT_SEATS") {
        throw error;
      }
    }
  }

  const fallback = seedExhibitions.find((e) => e.slug === input.exhibitionSlug);
  if (!fallback) return null;

  return {
    ticketCode: generateTicketCode(fallback.code),
    exhibitionTitle:
      input.locale === "es" ? fallback.titleEs : fallback.titleEn,
    galleryHall:
      input.locale === "es" ? fallback.galleryHallEs : fallback.galleryHallEn,
    visitorName: input.visitorName,
    visitorEmail: input.visitorEmail,
    visitDate: input.visitDate,
    timeSlot: input.timeSlot,
    guests: input.guests,
    issuedAt: new Date().toISOString(),
    storageSource: "demonstrative-fallback",
  };
}
