import { z } from "zod";

export const createBoardSchema = z.object({
  sessionToken: z.string().trim().min(6).max(80),
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  description: z.string().trim().max(180).optional(),
  accentColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .default("#8F2222"),
});

export const toggleArtworkInBoardSchema = z.object({
  sessionToken: z.string().trim().min(6).max(80),
  collectionId: z.string().trim().min(1),
  artworkSlug: z.string().trim().min(1),
});
