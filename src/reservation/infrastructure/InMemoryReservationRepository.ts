import type { Reservation } from "../domain/reservation/Reservation.js";
import type { ReservationId } from "../domain/reservation/ReservationId.js";
import type { ReservationRepository } from "../domain/reservation/ReservationRepository.js";

export class InMemoryReservationRepository implements ReservationRepository {
  readonly #reservations = new Map<string, Reservation>();

  findById(id: ReservationId): Reservation | undefined {
    return this.#reservations.get(id.value);
  }

  save(reservation: Reservation): void {
    this.#reservations.set(reservation.id.value, reservation);
  }
}
