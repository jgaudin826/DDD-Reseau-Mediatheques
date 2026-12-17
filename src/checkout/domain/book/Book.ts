import { AggregateRoot } from "../../../shared/AggregateRoot.js";
import type { Barcode } from "../../../shared/Barcode.js";

export class Book extends AggregateRoot {
  constructor(public readonly barcode: Barcode) {
    super();
  }
}