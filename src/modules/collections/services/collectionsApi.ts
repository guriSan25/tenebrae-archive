import { apiRequest } from "@/shared/services/httpClient";
import type { CuratedBoardDto } from "../model/collectionTypes";

export async function createCollectionBoardApi(payload: {
  sessionToken: string;
  name: string;
  description?: string;
  accentColor: string;
}) {
  return apiRequest<{ board: CuratedBoardDto; source: string }>(
    "/api/v1/collections",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export async function deleteCollectionBoardApi(
  id: string,
  sessionToken: string,
) {
  return apiRequest<{ deleted: boolean }>(
    `/api/v1/collections?id=${encodeURIComponent(id)}&sessionToken=${encodeURIComponent(sessionToken)}`,
    {
      method: "DELETE",
    },
  );
}
