import type { PaginationMeta } from "@/shared/services/apiEnvelope";
import { apiRequest } from "@/shared/services/httpClient";
import type {
  ArtworkDto,
  ArtworkQueryParams,
} from "../model/artworkTypes";
import { buildArtworksQueryString } from "../utils/artworkFormatters";

interface ArtworksListPayload {
  items: ArtworkDto[];
  source: "postgresql" | "seed-fallback";
}

export async function fetchArtworksPage(params: ArtworkQueryParams): Promise<{
  items: ArtworkDto[];
  meta: PaginationMeta;
  source: "postgresql" | "seed-fallback";
}> {
  const qs = buildArtworksQueryString(params);
  const envelope = await apiRequest<ArtworksListPayload, PaginationMeta>(
    `/api/v1/artworks?${qs}`,
    { cache: "no-store" },
  );

  return {
    items: envelope.data.items,
    source: envelope.data.source,
    meta: envelope.meta ?? {
      page: params.page,
      limit: params.limit,
      total: envelope.data.items.length,
      totalPages: 1,
      hasNext: false,
      hasPrev: false,
    },
  };
}
