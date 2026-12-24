import { okResponse } from "@/shared/services/apiEnvelope";
import { isDatabaseReachable } from "@/shared/services/prismaClient";

export async function GET() {
  const databaseConnected = await isDatabaseReachable();
  return okResponse({
    status: "ok",
    service: "tenebrae-gallery-api",
    version: "1.0.0",
    database: databaseConnected
      ? "postgresql:connected"
      : "fallback:curated-seed",
  });
}
