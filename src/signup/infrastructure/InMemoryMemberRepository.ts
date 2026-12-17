import type { MemberId } from "../../shared/MemberId.js";
import type { Member } from "../domain/member/Member.js";
import type { MemberRepository } from "../domain/member/MemberRepository.js";

export class InMemoryMemberRepository implements MemberRepository {
  readonly #members = new Map<string, Member>();

  findById(id: MemberId): Member | undefined {
    return this.#members.get(id.value);
  }

  save(member: Member): void {
    this.#members.set(member.id.value, member);
  }
}
