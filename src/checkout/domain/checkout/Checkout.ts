import { AggregateRoot } from "../../../shared/AggregateRoot.js";
import type { Barcode } from "../../../shared/Barcode.js";
import type { MemberId } from "../../../shared/MemberId.js";
import { BookCheckedOut } from "./BookCheckedOut.js";
import { BookReturned } from "./BookReturned.js";
import type { CheckoutId } from "./CheckoutId.js";
import { CheckoutStatus } from "./CheckoutStatus.js";

const LOAN_DURATION_IN_DAYS = 21;

export class Checkout extends AggregateRoot {
  private status = CheckoutStatus.ACTIVE;
  readonly dueAt: Date;

  constructor(
    public readonly id: CheckoutId,
    public readonly memberId: MemberId,
    public readonly barcode: Barcode,
    borrowedAt: Date,
  ) {
    super();
    if (Number.isNaN(borrowedAt.getTime())) {
      throw new TypeError("The checkout date is invalid");
    }
    this.dueAt = new Date(borrowedAt);
    this.dueAt.setDate(this.dueAt.getDate() + LOAN_DURATION_IN_DAYS);
    this.record(new BookCheckedOut(id, memberId, barcode, new Date(this.dueAt)));
  }

  returnBook(): void {
    if (this.status !== CheckoutStatus.ACTIVE) {
      throw new Error("A returned book cannot be returned again");
    }
    this.status = CheckoutStatus.RETURNED;
    this.record(new BookReturned(this.id));
  }

  equals(other: Checkout): boolean {
    return this.id.equals(other.id);
  }
}
