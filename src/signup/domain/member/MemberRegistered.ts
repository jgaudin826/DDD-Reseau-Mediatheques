import type { DomainEvent } from "../../../shared/DomainEvent.js";
import type { MemberId } from "../../../shared/MemberId.js";

export class MemberRegistered implements DomainEvent {
  constructor(public readonly memberId: MemberId) {}
}
