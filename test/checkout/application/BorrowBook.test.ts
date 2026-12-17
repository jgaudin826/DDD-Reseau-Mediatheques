import assert from "node:assert/strict";
import test from "node:test";
import { BookCheckedOut } from "../../../src/checkout/domain/checkout/BookCheckedOut.js";
import { ReservationId } from "../../../src/reservation/domain/reservation/ReservationId.js";
import { createLibraryFixture } from "../../support/LibraryFixture.js";

test("a book cannot be borrowed without an existing reservation", () => {
  const fixture = createLibraryFixture();

  assert.throws(
    () => fixture.borrowBook.borrow(ReservationId.generate()),
    /existing reservation/,
  );
  assert.equal(fixture.profile.availableCopyCount, 1);
});

test("borrowing fulfills the reservation and creates a checkout", () => {
  const fixture = createLibraryFixture();
  const reservationId = fixture.reserveBook.reserve(
    fixture.memberId,
    fixture.profile.id,
  );
  const borrowedAt = new Date("2026-12-17T09:00:00");

  const checkoutId = fixture.borrowBook.borrow(reservationId, borrowedAt);
  const checkout = fixture.checkouts.findById(checkoutId);
  const reservation = fixture.reservations.findById(reservationId);

  assert.ok(checkout);
  assert.ok(checkout.events().some((event) => event instanceof BookCheckedOut));
  assert.ok(reservation);
  assert.equal(reservation.isPending(), false);
  assert.equal(fixture.profile.hasReservedCopy(reservation.bookBarcode), false);
  assert.throws(() => fixture.borrowBook.borrow(reservationId), /pending reservation/);
});
