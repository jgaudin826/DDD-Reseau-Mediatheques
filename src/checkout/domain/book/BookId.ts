import type { Barcode } from "../../../shared/Barcode.js";

export class BookId {
  constructor(public readonly barcode: Barcode) {}

  equals(other: BookId): boolean {
    return this.barcode.equals(other.barcode);
  }
}
