import type { Locale } from "@/shared/i18n/config";

export type ArtworkSort = "featured" | "oldest" | "newest" | "title";

export interface ArtworkDto {
  id: string;
  slug: string;
  catalogueCode: string;
  title: string;
  artist: string;
  artistNationality: string;
  yearDisplay: string;
  yearSort: number;
  century: string;
  movement: string;
  mood: string;
  medium: string;
  dimensions: string;
  museum: string;
  originRegion: string;
  dominantColorHex: string;
  dominantColorKey: string;
  orientation: "portrait" | "landscape";
  imagePath: string;
  sourceUrl: string;
  license: string;
  summary: string;
  curatorialNote: string;
  featured: boolean;
}

export interface ArtworkQueryParams {
  locale: Locale;
  page: number;
  limit: number;
  q?: string;
  movement?: string;
  century?: string;
  mood?: string;
  color?: string;
  sort: ArtworkSort;
}

export interface ArtworkFacets {
  movements: string[];
  centuries: string[];
  moods: string[];
  colors: Array<{ key: string; hex: string }>;
}
