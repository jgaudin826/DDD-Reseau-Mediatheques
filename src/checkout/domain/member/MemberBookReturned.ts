import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { CheckoutId } from "../checkout/CheckoutId.js";

export class MemberBookReturned implements DomainEvent {
  constructor(
    public readonly memberId: MemberId,
    public readonly checkoutId: CheckoutId,
  ) {}
}
