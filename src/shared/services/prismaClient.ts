import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  dbCheckCache?: { ok: boolean; expiresAt: number };
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function isDatabaseReachable(): Promise<boolean> {
  if (!process.env.DATABASE_URL) return false;
  if (process.env.VITEST === "true" && !process.env.TEST_DATABASE_URL) {
    return false;
  }

  const now = Date.now();
  if (globalForPrisma.dbCheckCache && now < globalForPrisma.dbCheckCache.expiresAt) {
    return globalForPrisma.dbCheckCache.ok;
  }

  try {
    await Promise.race([
      prisma.$queryRaw`SELECT 1`,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("DB_PROBE_TIMEOUT")), 2500),
      ),
    ]);
    globalForPrisma.dbCheckCache = { ok: true, expiresAt: now + 30_000 };
    return true;
  } catch {
    globalForPrisma.dbCheckCache = { ok: false, expiresAt: now + 15_000 };
    return false;
  }
}
