import { NextResponse } from "next/server";

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiSuccessEnvelope<T, M = Record<string, unknown>> {
  success: true;
  data: T;
  meta?: M;
  timestamp: string;
}

export interface ApiErrorEnvelope {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[] | undefined>;
  };
  timestamp: string;
}

export function okResponse<T, M = Record<string, unknown>>(
  data: T,
  meta?: M,
  status = 200,
) {
  const payload: ApiSuccessEnvelope<T, M> = {
    success: true,
    data,
    ...(meta ? { meta } : {}),
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(payload, { status });
}

export function paginatedResponse<T>(
  items: T[],
  page: number,
  limit: number,
  total: number,
  extra?: Record<string, unknown>,
) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);

  const meta: PaginationMeta = {
    page: safePage,
    limit,
    total,
    totalPages,
    hasNext: safePage < totalPages,
    hasPrev: safePage > 1,
  };

  return okResponse({ items, ...(extra ?? {}) }, meta, 200);
}

export function errorResponse(
  code: string,
  message: string,
  status = 400,
  details?: Record<string, string[] | undefined>,
) {
  const payload: ApiErrorEnvelope = {
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
    },
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(payload, { status });
}
