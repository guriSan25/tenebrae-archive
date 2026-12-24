export const legalDocKeys = [
  "privacy",
  "terms",
  "cookies",
  "attribution",
] as const;

export type LegalDocKey = (typeof legalDocKeys)[number];

export function isLegalDocKey(value: string): value is LegalDocKey {
  return (legalDocKeys as readonly string[]).includes(value);
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentContent {
  title: string;
  subtitle: string;
  sections: LegalSection[];
}

export interface ConsentPreferences {
  necessary: true;
  editorialPreferences: boolean;
  decided: boolean;
  updatedAt: string | null;
}
