import { z } from "zod";

export const artworkQuerySchema = z.object({
  locale: z.enum(["es", "en"]).default("es"),
  page: z.coerce.number().int().min(1).max(100).default(1),
  limit: z.coerce.number().int().min(1).max(24).default(6),
  q: z.string().trim().max(80).optional(),
  movement: z.string().trim().max(40).optional(),
  century: z.string().trim().max(20).optional(),
  mood: z.string().trim().max(30).optional(),
  color: z.string().trim().max(30).optional(),
  sort: z.enum(["featured", "oldest", "newest", "title"]).default("featured"),
});

export type ValidatedArtworkQuery = z.infer<typeof artworkQuerySchema>;
