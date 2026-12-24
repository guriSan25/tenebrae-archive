import { NextRequest } from "next/server";
import {
  errorResponse,
  paginatedResponse,
} from "@/shared/services/apiEnvelope";
import { artworkQuerySchema } from "@/modules/artworks/model/artworkSchema";
import { queryArtworks } from "@/modules/artworks/services/artworksRepository";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const parsed = artworkQuerySchema.safeParse({
    locale: searchParams.get("locale") ?? "es",
    page: searchParams.get("page") ?? "1",
    limit: searchParams.get("limit") ?? "6",
    q: searchParams.get("q") ?? undefined,
    movement: searchParams.get("movement") ?? undefined,
    century: searchParams.get("century") ?? undefined,
    mood: searchParams.get("mood") ?? undefined,
    color: searchParams.get("color") ?? undefined,
    sort: searchParams.get("sort") ?? "featured",
  });

  if (!parsed.success) {
    return errorResponse(
      "INVALID_QUERY_PARAMS",
      "Invalid archive query parameters.",
      400,
      parsed.error.flatten().fieldErrors,
    );
  }

  const result = await queryArtworks(parsed.data);
  return paginatedResponse(
    result.items,
    parsed.data.page,
    parsed.data.limit,
    result.total,
    { source: result.source },
  );
}
