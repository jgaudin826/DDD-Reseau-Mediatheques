import type { Member as RegisteredMember } from "../signup/domain/member/Member.js";
import type { MemberId } from "../shared/MemberId.js";

export class SignupToReservation {
  private constructor() {}

  static translate(memberId: MemberId, member: RegisteredMember): MemberId {
    if (!member.id.equals(memberId)) {
      throw new Error("A reservation requires a registered member");
    }
    return memberId;
  }
}