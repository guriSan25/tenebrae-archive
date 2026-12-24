import { NextRequest } from "next/server";
import { isValidLocale } from "@/shared/i18n/config";
import { errorResponse, okResponse } from "@/shared/services/apiEnvelope";
import { getArtworkDetailBySlug } from "@/modules/artworks/services/artworksRepository";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const rawLocale = new URL(request.url).searchParams.get("locale") ?? "es";
  const locale = isValidLocale(rawLocale) ? rawLocale : "es";

  const detail = await getArtworkDetailBySlug(slug, locale);
  if (!detail) {
    return errorResponse("ARTWORK_NOT_FOUND", "Artwork not found.", 404);
  }

  return okResponse(detail);
}
