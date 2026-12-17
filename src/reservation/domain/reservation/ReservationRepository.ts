import type { Reservation } from "./Reservation.js";
import type { ReservationId } from "./ReservationId.js";

export interface ReservationRepository {
  findById(id: ReservationId): Reservation | undefined;
  save(reservation: Reservation): void;
}
