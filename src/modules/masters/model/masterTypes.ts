export type LineageEra =
  | "all"
  | "baroque"
  | "gothic"
  | "symbolism"
  | "contemporaryDark";

export interface IconicWorkCommentary {
  title: string;
  year: string;
  history: string;
  visualSignature: string;
}

export interface MasterArtistDto {
  slug: string;
  name: string;
  lifespan: string;
  country: string;
  era: Exclude<LineageEra, "all">;
  movementLabel: string;
  epithet: string;
  biography: string;
  techniqueAndPalette: string;
  legacyConnection: string;
  iconicWorks: IconicWorkCommentary[];
  copyrightProtected: boolean;
  legalNote: string;
  officialSourceLabel: string;
  officialSourceUrl: string;
  /** Only set for CC0 Public Domain historical masters whose paintings are in our archive */
  archiveArtworkSlug?: string;
  previewImagePath?: string;
  accentHex: string;
}
