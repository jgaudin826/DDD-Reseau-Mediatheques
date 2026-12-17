import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { CheckoutId } from "../checkout/CheckoutId.js";

export class MemberBookBorrowed implements DomainEvent {
  constructor(
    public readonly memberId: MemberId,
    public readonly checkoutId: CheckoutId,
  ) {}
}
