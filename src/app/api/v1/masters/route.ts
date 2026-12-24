import { NextRequest } from "next/server";
import { isValidLocale } from "@/shared/i18n/config";
import { okResponse } from "@/shared/services/apiEnvelope";
import { listMasters, type LineageEra } from "@/modules/masters";

const validEras: LineageEra[] = [
  "all",
  "baroque",
  "gothic",
  "symbolism",
  "contemporaryDark",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawLocale = searchParams.get("locale") ?? "es";
  const rawEra = (searchParams.get("era") ?? "all") as LineageEra;

  const locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const era = validEras.includes(rawEra) ? rawEra : "all";
  const items = listMasters(locale, era);

  return okResponse({ items, total: items.length, era });
}
