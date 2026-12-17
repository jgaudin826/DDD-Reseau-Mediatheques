import assert from "node:assert/strict";
import test from "node:test";
import { CheckoutId } from "../../../../src/checkout/domain/checkout/CheckoutId.js";
import { Member } from "../../../../src/checkout/domain/member/Member.js";
import { MemberId } from "../../../../src/shared/MemberId.js";

test("a member cannot have more than ten active checkouts", () => {
  const member = new Member(MemberId.generate());
  for (let checkout = 0; checkout < Member.MAX_ACTIVE_CHECKOUTS; checkout++) {
    member.borrow(CheckoutId.generate());
  }

  assert.throws(() => member.borrow(CheckoutId.generate()), /ten books/);
  assert.equal(member.events().length, Member.MAX_ACTIVE_CHECKOUTS);
});
