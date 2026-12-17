import { randomUUID } from "node:crypto";

export class BookProfileId {
  constructor(public readonly value: string) {
    if (value.trim().length === 0) {
      throw new TypeError("BookProfileId value cannot be empty");
    }
    Object.freeze(this);
  }

  static generate(): BookProfileId {
    return new BookProfileId(randomUUID());
  }

  equals(other: BookProfileId): boolean {
    return this.value === other.value;
  }
}
