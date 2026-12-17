import { AggregateRoot } from "../../../shared/AggregateRoot.js";
import type { MemberId } from "../../../shared/MemberId.js";
import type { CheckoutId } from "../checkout/CheckoutId.js";
import { MemberBookBorrowed } from "./MemberBookBorrowed.js";
import { MemberBookReturned } from "./MemberBookReturned.js";

export class Member extends AggregateRoot {
  private readonly activeCheckouts = new Set<string>();
  static readonly MAX_ACTIVE_CHECKOUTS = 10;

  constructor(public readonly id: MemberId) {
    super();
  }

  ensureCanBorrow(): void {
    if (this.activeCheckouts.size >= Member.MAX_ACTIVE_CHECKOUTS) {
      throw new Error("A member cannot borrow more than ten books at a time");
    }
  }

  borrow(checkoutId: CheckoutId): void {
    this.ensureCanBorrow();
    if (this.activeCheckouts.has(checkoutId.value)) {
      throw new Error("This checkout is already active for the member");
    }
    this.activeCheckouts.add(checkoutId.value);
    this.record(new MemberBookBorrowed(this.id, checkoutId));
  }

  returnBook(checkoutId: CheckoutId): void {
    if (!this.activeCheckouts.delete(checkoutId.value)) {
      throw new Error("This checkout is not active for the member");
    }
    this.record(new MemberBookReturned(this.id, checkoutId));
  }

  equals(other: Member): boolean {
    return this.id.equals(other.id);
  }
}
