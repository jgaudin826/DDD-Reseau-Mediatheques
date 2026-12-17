import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { BookId } from "../book/BookId.js";
import type { CheckoutId } from "./CheckoutId.js";

export class BookCheckedOut implements DomainEvent {
  constructor(
    public readonly checkoutId: CheckoutId,
    public readonly memberId: MemberId,
    public readonly bookId: BookId,
    public readonly dueAt: Date,
  ) {}
}
