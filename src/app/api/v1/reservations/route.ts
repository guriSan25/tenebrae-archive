import { NextRequest } from "next/server";
import { errorResponse, okResponse } from "@/shared/services/apiEnvelope";
import { checkRateLimit } from "@/shared/utils/rateLimit";
import { reservationSchema } from "@/modules/exhibitions/model/reservationSchema";
import { createExhibitionReservation } from "@/modules/exhibitions/services/exhibitionsRepository";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local-client";
  const rate = checkRateLimit(`reserve:${ip}`, 8, 60_000);
  if (!rate.allowed) {
    return errorResponse(
      "RATE_LIMITED",
      `Too many requests. Please wait ${rate.retryAfterSeconds}s.`,
      429,
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return errorResponse(
      "VALIDATION_ERROR",
      "Please review the required reservation fields.",
      400,
      parsed.error.flatten().fieldErrors,
    );
  }

  try {
    const ticket = await createExhibitionReservation(parsed.data);
    if (!ticket) {
      return errorResponse(
        "EXHIBITION_NOT_FOUND",
        "Exhibition not found.",
        404,
      );
    }
    return okResponse({ ticket }, undefined, 201);
  } catch (error) {
    if (error instanceof Error && error.message === "INSUFFICIENT_SEATS") {
      return errorResponse(
        "INSUFFICIENT_SEATS",
        "Not enough passes remaining for this exhibition.",
        409,
      );
    }
    return errorResponse(
      "INTERNAL_ERROR",
      "Unable to issue pass right now.",
      500,
    );
  }
}
