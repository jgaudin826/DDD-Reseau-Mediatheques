import assert from "node:assert/strict";
import test from "node:test";
import { Reservation } from "../../../src/reservation/domain/reservation/Reservation.js";
import { MemberId } from "../../../src/shared/MemberId.js";
import { createLibraryFixture } from "../../support/LibraryFixture.js";

test("a registered member can reserve an available copy", () => {
  const fixture = createLibraryFixture();

  const reservationId = fixture.reserveBook.reserve(
    fixture.memberId,
    fixture.profile.id,
  );
  const reservation = fixture.reservations.findById(reservationId);

  assert.ok(reservation instanceof Reservation);
  assert.equal(reservation.isPending(), true);
  assert.equal(fixture.profile.availableCopyCount, 0);
  assert.equal(fixture.profile.hasReservedCopy(reservation.bookBarcode), true);
});

test("an unregistered visitor cannot reserve and stock remains unchanged", () => {
  const fixture = createLibraryFixture();

  assert.throws(
    () => fixture.reserveBook.reserve(MemberId.generate(), fixture.profile.id),
    /registered member/,
  );
  assert.equal(fixture.profile.availableCopyCount, 1);
});

test("a member cannot reserve a copy when no stock is available", () => {
  const fixture = createLibraryFixture();
  const firstReservation = fixture.reserveBook.reserve(
    fixture.memberId,
    fixture.profile.id,
  );

  assert.throws(
    () => fixture.reserveBook.reserve(fixture.memberId, fixture.profile.id),
    /No copy/,
  );
  assert.equal(fixture.profile.availableCopyCount, 0);
  assert.ok(fixture.reservations.findById(firstReservation));
});
