export interface CuratedBoardDto {
  id: string;
  name: string;
  description?: string | null;
  accentColor: string;
  artworkSlugs: string[];
  createdAt: string;
}
