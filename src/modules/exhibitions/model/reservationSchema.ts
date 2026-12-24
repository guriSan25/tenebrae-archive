import { z } from "zod";

export const reservationSchema = z.object({
  exhibitionSlug: z.string().trim().min(2).max(80),
  visitorName: z.string().trim().min(2).max(90),
  visitorEmail: z.string().trim().email().max(120),
  visitDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  timeSlot: z.enum(["11:00", "14:00", "17:00", "19:30"]),
  guests: z.coerce.number().int().min(1).max(4),
  acceptPrivacy: z.literal(true),
  locale: z.enum(["es", "en"]).default("es"),
  website: z.string().max(0).optional(), // Honeypot anti-spam field
});

export type ReservationInput = z.infer<typeof reservationSchema>;
