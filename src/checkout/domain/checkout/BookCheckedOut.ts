import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { Barcode } from "../../../shared/Barcode.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { CheckoutId } from "./CheckoutId.js";

export class BookCheckedOut implements DomainEvent {
  constructor(
    public readonly checkoutId: CheckoutId,
    public readonly memberId: MemberId,
    public readonly barcode: Barcode,
    public readonly dueAt: Date,
  ) {}
}
