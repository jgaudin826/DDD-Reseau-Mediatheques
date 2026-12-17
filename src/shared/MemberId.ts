import { randomUUID } from "node:crypto";

export class MemberId {
  constructor(public readonly value: string) {
    if (value == null || value.trim().length === 0) {
      throw new TypeError("MemberId value cannot be empty");
    }
    Object.freeze(this);
  }

  static generate(): MemberId {
    return new MemberId(randomUUID());
  }

  equals(other: MemberId): boolean {
    return this.value === other.value;
  }
}