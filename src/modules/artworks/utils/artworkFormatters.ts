import type { ArtworkQueryParams } from "../model/artworkTypes";

export function buildArtworksQueryString(
  params: Partial<ArtworkQueryParams>,
): string {
  const sp = new URLSearchParams();
  if (params.locale) sp.set("locale", params.locale);
  if (params.page && params.page > 1) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  if (params.q?.trim()) sp.set("q", params.q.trim());
  if (params.movement && params.movement !== "all") {
    sp.set("movement", params.movement);
  }
  if (params.century && params.century !== "all") {
    sp.set("century", params.century);
  }
  if (params.mood && params.mood !== "all") {
    sp.set("mood", params.mood);
  }
  if (params.color && params.color !== "all") {
    sp.set("color", params.color);
  }
  if (params.sort && params.sort !== "featured") {
    sp.set("sort", params.sort);
  }
  return sp.toString();
}

export function formatCenturyLabel(century: string, locale: "es" | "en"): string {
  const mapEs: Record<string, string> = {
    "16th": "Siglo XVI",
    "17th": "Siglo XVII",
    "18th": "Siglo XVIII",
    "19th": "Siglo XIX",
    "20th": "Siglo XX",
    "21st": "Siglo XXI (Estudios)",
  };
  const mapEn: Record<string, string> = {
    "16th": "16th Century",
    "17th": "17th Century",
    "18th": "18th Century",
    "19th": "19th Century",
    "20th": "20th Century",
    "21st": "21st Century (Studies)",
  };
  return locale === "es"
    ? (mapEs[century] ?? century)
    : (mapEn[century] ?? century);
}
