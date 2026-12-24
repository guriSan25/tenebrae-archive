import type { ApiErrorEnvelope, ApiSuccessEnvelope } from "./apiEnvelope";

export class HttpClientError extends Error {
  status: number;
  code: string;
  details?: Record<string, string[] | undefined>;

  constructor(
    message: string,
    status: number,
    code = "HTTP_ERROR",
    details?: Record<string, string[] | undefined>,
  ) {
    super(message);
    this.name = "HttpClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function apiRequest<T, M = Record<string, unknown>>(
  url: string,
  init?: RequestInit,
): Promise<ApiSuccessEnvelope<T, M>> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const json = (await response.json().catch(() => null)) as
    | ApiSuccessEnvelope<T, M>
    | ApiErrorEnvelope
    | null;

  if (!response.ok || !json || !json.success) {
    const errPayload = json && !json.success ? json.error : null;
    throw new HttpClientError(
      errPayload?.message ?? `Request failed (${response.status})`,
      response.status,
      errPayload?.code ?? "REQUEST_FAILED",
      errPayload?.details,
    );
  }

  return json;
}
