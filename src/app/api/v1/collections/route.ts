import { NextRequest } from "next/server";
import { errorResponse, okResponse } from "@/shared/services/apiEnvelope";
import { checkRateLimit } from "@/shared/utils/rateLimit";
import { createBoardSchema } from "@/modules/collections/model/collectionSchema";
import {
  createBoardInDb,
  deleteBoardInDb,
  listBoardsBySession,
} from "@/modules/collections/services/collectionsRepository";

export async function GET(request: NextRequest) {
  const sessionToken = new URL(request.url).searchParams.get("sessionToken");
  if (!sessionToken || sessionToken.length < 6) {
    return errorResponse(
      "INVALID_SESSION",
      "Valid sessionToken required.",
      400,
    );
  }
  const result = await listBoardsBySession(sessionToken);
  return okResponse(result);
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local-client";
  const rate = checkRateLimit(`collections:${ip}`, 15, 60_000);
  if (!rate.allowed) {
    return errorResponse("RATE_LIMITED", "Rate limit exceeded.", 429);
  }

  const body = await request.json().catch(() => null);
  const parsed = createBoardSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(
      "VALIDATION_ERROR",
      "Invalid collection room payload.",
      400,
      parsed.error.flatten().fieldErrors,
    );
  }

  const result = await createBoardInDb(parsed.data);
  return okResponse(result, undefined, 201);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const sessionToken = searchParams.get("sessionToken");
  if (!id || !sessionToken) {
    return errorResponse(
      "INVALID_PARAMS",
      "id and sessionToken required.",
      400,
    );
  }

  const deleted = await deleteBoardInDb(id, sessionToken);
  return okResponse({ deleted });
}
