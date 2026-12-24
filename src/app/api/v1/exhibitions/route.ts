import { NextRequest } from "next/server";
import { isValidLocale } from "@/shared/i18n/config";
import { okResponse } from "@/shared/services/apiEnvelope";
import { listExhibitions } from "@/modules/exhibitions/services/exhibitionsRepository";

export async function GET(request: NextRequest) {
  const rawLocale = new URL(request.url).searchParams.get("locale") ?? "es";
  const locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const items = await listExhibitions(locale);
  return okResponse({ items, total: items.length });
}
