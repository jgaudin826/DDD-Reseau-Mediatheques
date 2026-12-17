import assert from "node:assert/strict";
import test from "node:test";
import { MemberRegistered } from "../../../src/signup/domain/member/MemberRegistered.js";
import { InMemoryMemberRepository } from "../../../src/signup/infrastructure/InMemoryMemberRepository.js";
import { RegisterMember } from "../../../src/signup/application/RegisterMember.js";
import { FullName } from "../../../src/shared/FullName.js";

test("registering a member saves the member and records the event", () => {
  const members = new InMemoryMemberRepository();
  const registerMember = new RegisterMember(members);

  const id = registerMember.register(new FullName("Léa", "Martin"));
  const member = members.findById(id);

  assert.ok(member);
  assert.equal(member.id, id);
  assert.ok(member.events().some((event) => event instanceof MemberRegistered));
});
