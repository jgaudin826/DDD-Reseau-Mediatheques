import assert from "node:assert/strict";
import test from "node:test";
import { BookCheckedOut } from "../../../../src/checkout/domain/checkout/BookCheckedOut.js";
import { BookReturned } from "../../../../src/checkout/domain/checkout/BookReturned.js";
import { Checkout } from "../../../../src/checkout/domain/checkout/Checkout.js";
import { CheckoutId } from "../../../../src/checkout/domain/checkout/CheckoutId.js";
import { Barcode } from "../../../../src/shared/Barcode.js";
import { MemberId } from "../../../../src/shared/MemberId.js";

test("a checkout is due three weeks after it is created", () => {
  const borrowedAt = new Date("2026-12-17T09:00:00");
  const barcode = Barcode.generate();
  const checkout = new Checkout(
    CheckoutId.generate(),
    MemberId.generate(),
    barcode,
    borrowedAt,
  );
  const expectedDueDate = new Date(borrowedAt);
  expectedDueDate.setDate(expectedDueDate.getDate() + 21);

  assert.equal(checkout.dueAt.getTime(), expectedDueDate.getTime());
  const event = checkout.events().find((candidate) => candidate instanceof BookCheckedOut);
  assert.ok(event);
  assert.equal(checkout.barcode, barcode);
  assert.equal(event.barcode, barcode);
});

test("a checkout cannot be returned twice", () => {
  const checkout = new Checkout(
    CheckoutId.generate(),
    MemberId.generate(),
    Barcode.generate(),
    new Date("2026-12-17T09:00:00"),
  );

  checkout.returnBook();

  assert.ok(checkout.events().some((event) => event instanceof BookReturned));
  assert.throws(() => checkout.returnBook(), /cannot be returned again/);
});
