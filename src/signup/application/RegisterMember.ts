import { Member } from "../domain/member/Member.js";
import type { MemberRepository } from "../domain/member/MemberRepository.js";
import type { FullName } from "../../shared/FullName.js";
import { MemberId } from "../../shared/MemberId.js";

export class RegisterMember {
  constructor(private readonly members: MemberRepository) {}

  register(name: FullName): MemberId {
    const member = new Member(MemberId.generate(), name);
    this.members.save(member);
    return member.id;
  }
}
