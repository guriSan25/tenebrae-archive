import { describe, expect, it } from "vitest";
import { artworkQuerySchema, queryArtworks } from "@/modules/artworks";
import {
  buildArtworksQueryString,
  formatCenturyLabel,
} from "@/modules/artworks/utils/artworkFormatters";

describe("artworks module — query schema, pagination & filtering", () => {
  it("parses defaults and coerces numeric pagination params", () => {
    const parsed = artworkQuerySchema.parse({ page: "2", limit: "6" });
    expect(parsed.page).toBe(2);
    expect(parsed.limit).toBe(6);
    expect(parsed.locale).toBe("es");
    expect(parsed.sort).toBe("featured");
  });

  it("paginates and filters the curated gothic catalogue accurately", async () => {
    const page1 = await queryArtworks({
      locale: "es",
      page: 1,
      limit: 6,
      sort: "featured",
    });
    expect(page1.items.length).toBe(6);
    expect(page1.total).toBeGreaterThanOrEqual(18);

    const chiaroscuroOnly = await queryArtworks({
      locale: "en",
      page: 1,
      limit: 12,
      movement: "chiaroscuro",
      sort: "oldest",
    });
    expect(chiaroscuroOnly.items.length).toBeGreaterThanOrEqual(3);
    expect(
      chiaroscuroOnly.items.every((item) => item.movement === "chiaroscuro"),
    ).toBe(true);
  });

  it("builds clean shareable query strings and localized century labels", () => {
    const qs = buildArtworksQueryString({
      page: 2,
      movement: "gothic",
      q: "Rossetti",
      sort: "oldest",
    });
    expect(qs).toContain("page=2");
    expect(qs).toContain("movement=gothic");
    expect(qs).toContain("q=Rossetti");
    expect(formatCenturyLabel("17th", "es")).toBe("Siglo XVII");
    expect(formatCenturyLabel("17th", "en")).toBe("17th Century");
  });
});
