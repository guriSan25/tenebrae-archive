import { describe, expect, it } from "vitest";
import { listMasters } from "@/modules/masters";

describe("masters & lineage module — historical dossiers & copyright safety", () => {
  it("includes Zdzisław Beksiński and Suguru Tanaka with historical bios and strict copyright protection", () => {
    const mastersEs = listMasters("es", "contemporaryDark");
    const slugs = mastersEs.map((m) => m.slug);

    expect(slugs).toContain("zdzislaw-beksinski");
    expect(slugs).toContain("suguru-tanaka");

    for (const artist of mastersEs) {
      expect(artist.copyrightProtected).toBe(true);
      expect(artist.previewImagePath).toBeUndefined();
      expect(artist.officialSourceUrl).toMatch(/^https:\/\//);
      expect(artist.iconicWorks.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("links Public Domain CC0 masters directly to hosted archive artworks", () => {
    const allEn = listMasters("en", "all");
    const cc0Masters = allEn.filter((m) => !m.copyrightProtected);
    expect(cc0Masters.length).toBeGreaterThanOrEqual(4);
    for (const master of cc0Masters) {
      expect(master.archiveArtworkSlug).toBeTruthy();
      expect(master.previewImagePath).toMatch(/^\/images\/artworks\/.+\.jpg$/);
    }
  });
});
