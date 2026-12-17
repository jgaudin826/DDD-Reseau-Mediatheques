import { AggregateRoot } from "../../../shared/AggregateRoot.js";
import type { Barcode } from "../../../shared/Barcode.js";
import type { MemberId } from "../../../shared/MemberId.js";
import { ReservationFulfilled } from "./ReservationFulfilled.js";
import { ReservationStatus } from "./ReservationStatus.js";
import type { BookProfileId } from "../bookProfile/BookProfileId.js";
import type { ReservationId } from "./ReservationId.js";
import { BookReserved } from "./BookReserved.js";
import { ReservationCancelled } from "./ReservationCancelled.js";

export class Reservation extends AggregateRoot {
  private status = ReservationStatus.PENDING;

  constructor(
    public readonly id: ReservationId,
    public readonly memberId: MemberId,
    public readonly bookProfileId: BookProfileId,
    public readonly bookBarcode: Barcode,
  ) {
    super();
    this.record(new BookReserved(id, memberId, bookProfileId, bookBarcode));
  }

  isPending(): boolean {
    return this.status === ReservationStatus.PENDING;
  }

  complete(): void {
    this.ensurePending();
    this.status = ReservationStatus.FULFILLED;
    this.record(new ReservationFulfilled(this.id));
  }

  cancel(): void {
    this.ensurePending();
    this.status = ReservationStatus.CANCELLED;
    this.record(new ReservationCancelled(this.id));
  }

  equals(other: Reservation): boolean {
    return this.id.equals(other.id);
  }

  private ensurePending(): void {
    if (!this.isPending()) {
      throw new Error("Only a pending reservation can change");
    }
  }
}
