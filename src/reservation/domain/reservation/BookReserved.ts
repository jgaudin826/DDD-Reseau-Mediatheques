import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { Barcode } from "../../../shared/Barcode.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { BookProfileId } from "../bookProfile/BookProfileId.js";
import type { ReservationId } from "./ReservationId.js";

export class BookReserved implements DomainEvent {
  constructor(
    public readonly reservationId: ReservationId,
    public readonly memberId: MemberId,
    public readonly bookProfileId: BookProfileId,
    public readonly barcode: Barcode,
  ) {}
}
