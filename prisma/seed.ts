import { PrismaClient } from "@prisma/client";
import { seedArtworks, seedEssays, seedExhibitions } from "./seedData";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding NOCTURNE PostgreSQL archive...");

  for (const artwork of seedArtworks) {
    await prisma.artwork.upsert({
      where: { slug: artwork.slug },
      update: artwork,
      create: artwork,
    });
  }

  for (const exhibition of seedExhibitions) {
    await prisma.exhibition.upsert({
      where: { slug: exhibition.slug },
      update: exhibition,
      create: exhibition,
    });
  }

  for (const essay of seedEssays) {
    await prisma.journalEssay.upsert({
      where: { slug: essay.slug },
      update: essay,
      create: essay,
    });
  }

  console.log(
    `Seeded ${seedArtworks.length} artworks, ${seedExhibitions.length} exhibitions, and ${seedEssays.length} essays.`,
  );
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
