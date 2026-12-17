import { randomUUID } from "node:crypto";

export class ReservationId {
  constructor(public readonly value: string) {
    if (value.trim().length === 0) {
      throw new TypeError("ReservationId value cannot be empty");
    }
    Object.freeze(this);
  }

  static generate(): ReservationId {
    return new ReservationId(randomUUID());
  }

  equals(other: ReservationId): boolean {
    return this.value === other.value;
  }
}
