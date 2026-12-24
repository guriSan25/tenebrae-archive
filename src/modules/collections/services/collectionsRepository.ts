import { isDatabaseReachable, prisma } from "@/shared/services/prismaClient";
import type { CuratedBoardDto } from "../model/collectionTypes";

export async function listBoardsBySession(
  sessionToken: string,
): Promise<{ boards: CuratedBoardDto[]; source: "postgresql" | "ephemeral" }> {
  if (!(await isDatabaseReachable())) {
    return { boards: [], source: "ephemeral" };
  }
  try {
    const rows = await prisma.curatedCollection.findMany({
      where: { sessionToken },
      include: {
        items: {
          include: { artwork: { select: { slug: true } } },
          orderBy: { addedAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return {
      source: "postgresql",
      boards: rows.map((row) => ({
        id: row.id,
        name: row.name,
        description: row.description,
        accentColor: row.accentColor,
        artworkSlugs: row.items.map((it) => it.artwork.slug),
        createdAt: row.createdAt.toISOString(),
      })),
    };
  } catch {
    return { boards: [], source: "ephemeral" };
  }
}

export async function createBoardInDb(input: {
  sessionToken: string;
  name: string;
  description?: string;
  accentColor: string;
}): Promise<{ board: CuratedBoardDto; source: "postgresql" | "ephemeral" }> {
  if (await isDatabaseReachable()) {
    try {
      const created = await prisma.curatedCollection.create({
        data: {
          sessionToken: input.sessionToken,
          name: input.name,
          description: input.description || null,
          accentColor: input.accentColor,
        },
      });
      return {
        source: "postgresql",
        board: {
          id: created.id,
          name: created.name,
          description: created.description,
          accentColor: created.accentColor,
          artworkSlugs: [],
          createdAt: created.createdAt.toISOString(),
        },
      };
    } catch {
      // Fallback below
    }
  }
  return {
    source: "ephemeral",
    board: {
      id: `local_${Date.now().toString(36)}`,
      name: input.name,
      description: input.description ?? null,
      accentColor: input.accentColor,
      artworkSlugs: [],
      createdAt: new Date().toISOString(),
    },
  };
}

export async function deleteBoardInDb(
  id: string,
  sessionToken: string,
): Promise<boolean> {
  if (!(await isDatabaseReachable())) return true;
  try {
    const result = await prisma.curatedCollection.deleteMany({
      where: { id, sessionToken },
    });
    return result.count > 0;
  } catch {
    return true;
  }
}
