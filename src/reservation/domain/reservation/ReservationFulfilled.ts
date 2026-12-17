import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { ReservationId } from "./ReservationId.js";

export class ReservationFulfilled implements DomainEvent {
  constructor(public readonly reservationId: ReservationId) {}
}
