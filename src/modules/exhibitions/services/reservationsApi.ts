import { apiRequest } from "@/shared/services/httpClient";
import type { IssuedTicketDto } from "../model/exhibitionTypes";
import type { ReservationInput } from "../model/reservationSchema";

export async function submitReservationApi(payload: ReservationInput) {
  return apiRequest<{ ticket: IssuedTicketDto }>("/api/v1/reservations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
