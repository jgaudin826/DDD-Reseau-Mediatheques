import { AggregateRoot } from "../../../shared/AggregateRoot.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { ReservationId } from "../reservation/ReservationId.js";
import { ReservationCounted } from "./ReservationCounted.js";
import { ReservationReleased } from "./ReservationReleased.js";

export class Member extends AggregateRoot {
  private readonly activeReservations = new Set<string>();
  static readonly MAX_RESERVATIONS = 5;

  constructor(public readonly id: MemberId) {
    super();
  }

  ensureCanReserve(): void {
    if (this.activeReservations.size >= Member.MAX_RESERVATIONS) {
      throw new Error("A member cannot have more than five active reservations");
    }
  }

  reserve(reservationId: ReservationId): void {
    this.ensureCanReserve();
    if (this.activeReservations.has(reservationId.value)) {
      throw new Error("This reservation is already active");
    }
    this.activeReservations.add(reservationId.value);
    this.record(new ReservationCounted(this.id, reservationId));
  }

  hasReservation(reservationId: ReservationId): boolean {
    return this.activeReservations.has(reservationId.value);
  }

  completeReservation(reservationId: ReservationId): void {
    this.releaseReservation(reservationId);
  }

  cancelReservation(reservationId: ReservationId): void {
    this.releaseReservation(reservationId);
  }

  equals(other: Member): boolean {
    return this.id.equals(other.id);
  }

  private releaseReservation(reservationId: ReservationId): void {
    if (!this.activeReservations.delete(reservationId.value)) {
      throw new Error("This reservation is not active for the member");
    }
    this.record(new ReservationReleased(this.id, reservationId));
  }
}
