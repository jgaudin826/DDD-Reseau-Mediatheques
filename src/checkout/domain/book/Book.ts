import type { BookProfileId } from "../../../reservation/domain/bookProfile/BookProfileId.js";
import type { BookId } from "./BookId.js";

export class Book {
  constructor(
    public readonly id: BookId,
    public readonly bookProfileId: BookProfileId,
  ) {
    Object.freeze(this);
  }

  equals(other: Book): boolean {
    return this.id.equals(other.id);
  }
}
