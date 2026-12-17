import type { MemberId } from "../../../shared/MemberId.js";
import type { Member } from "./Member.js";

export interface MemberRepository {
  findById(id: MemberId): Member | undefined;
  save(member: Member): void;
}
