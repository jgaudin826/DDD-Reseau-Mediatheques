import assert from "node:assert/strict";
import test from "node:test";
import { BookProfile } from "../../../../src/reservation/domain/bookProfile/BookProfile.js";
import { BookProfileId } from "../../../../src/reservation/domain/bookProfile/BookProfileId.js";
import { Barcode } from "../../../../src/shared/Barcode.js";

test("a book profile cannot contain more than eight copies", () => {
  const profile = new BookProfile(
    BookProfileId.generate(),
    "Le Petit Prince",
    "Antoine de Saint-Exupéry",
    null,
    new Date("1943-04-06"),
  );
  for (let copy = 0; copy < 8; copy++) {
    profile.addCopy(Barcode.generate());
  }

  assert.equal(profile.availableCopyCount, 8);
  assert.throws(() => profile.addCopy(Barcode.generate()), /eight copies/);
  assert.equal(profile.availableCopyCount, 8);
});

test("reserving a book removes the copy from available stock", () => {
  const profile = new BookProfile(
    BookProfileId.generate(),
    "Le Petit Prince",
    "Antoine de Saint-Exupéry",
    null,
    new Date("1943-04-06"),
  );
  profile.addCopy(Barcode.generate());

  const barcode = profile.reserveAvailableCopy();

  assert.equal(profile.availableCopyCount, 0);
  assert.equal(profile.hasReservedCopy(barcode), true);
  assert.throws(() => profile.reserveAvailableCopy(), /No copy/);
});
