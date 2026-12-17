import assert from "node:assert/strict";
import test from "node:test";
import { BookId } from "../../../../src/checkout/domain/book/BookId.js";
import { BookReturned } from "../../../../src/checkout/domain/checkout/BookReturned.js";
import { Checkout } from "../../../../src/checkout/domain/checkout/Checkout.js";
import { CheckoutId } from "../../../../src/checkout/domain/checkout/CheckoutId.js";
import { Barcode } from "../../../../src/shared/Barcode.js";
import { MemberId } from "../../../../src/shared/MemberId.js";

test("a checkout is due three weeks after it is created", () => {
  const borrowedAt = new Date("2026-12-17T09:00:00");
  const checkout = new Checkout(
    CheckoutId.generate(),
    MemberId.generate(),
    new BookId(Barcode.generate()),
    borrowedAt,
  );
  const expectedDueDate = new Date(borrowedAt);
  expectedDueDate.setDate(expectedDueDate.getDate() + 21);

  assert.equal(checkout.dueAt.getTime(), expectedDueDate.getTime());
});

test("a checkout cannot be returned twice", () => {
  const checkout = new Checkout(
    CheckoutId.generate(),
    MemberId.generate(),
    new BookId(Barcode.generate()),
    new Date("2026-12-17T09:00:00"),
  );

  checkout.returnBook();

  assert.ok(checkout.events().some((event) => event instanceof BookReturned));
  assert.throws(() => checkout.returnBook(), /cannot be returned again/);
});
