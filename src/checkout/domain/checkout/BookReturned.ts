import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { CheckoutId } from "./CheckoutId.js";

export class BookReturned implements DomainEvent {
  constructor(public readonly checkoutId: CheckoutId) {}
}
