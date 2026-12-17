import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { Barcode } from "../../../shared/Barcode.js";
import type { BookProfileId } from "./BookProfileId.js";

export class BookCopyReserved implements DomainEvent {
  constructor(
    public readonly bookProfileId: BookProfileId,
    public readonly barcode: Barcode,
  ) {}
}
