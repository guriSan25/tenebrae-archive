import { describe, expect, it } from "vitest";
import { dictionaries } from "@/shared/i18n/dictionaries";
import { getLegalDocument, legalDocKeys } from "@/modules/legal";

describe("i18n & legal compliance", () => {
  it("keeps top-level dictionary sections synchronized across es and en", () => {
    expect(Object.keys(dictionaries.es).sort()).toEqual(
      Object.keys(dictionaries.en).sort(),
    );
  });

  it("provides all four legal/CC0 documents in both Spanish and English", () => {
    for (const key of legalDocKeys) {
      const esDoc = getLegalDocument(key, "es");
      const enDoc = getLegalDocument(key, "en");
      expect(esDoc.sections.length).toBeGreaterThanOrEqual(2);
      expect(enDoc.sections.length).toBeGreaterThanOrEqual(2);
    }
  });
});
