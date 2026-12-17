import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { ReservationId } from "../reservation/ReservationId.js";

export class ReservationReleased implements DomainEvent {
  constructor(
    public readonly memberId: MemberId,
    public readonly reservationId: ReservationId,
  ) {}
}
