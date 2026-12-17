import { randomUUID } from "node:crypto";

export class CheckoutId {
  constructor(public readonly value: string) {
    if (value.trim().length === 0) {
      throw new TypeError("CheckoutId value cannot be empty");
    }
    Object.freeze(this);
  }

  static generate(): CheckoutId {
    return new CheckoutId(randomUUID());
  }

  equals(other: CheckoutId): boolean {
    return this.value === other.value;
  }
}
