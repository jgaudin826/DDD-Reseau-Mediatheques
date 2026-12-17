import { AggregateRoot } from "../../../shared/AggregateRoot.js";
import type { FullName } from "../../../shared/FullName.js";
import type { MemberId } from "../../../shared/MemberId.js";
import { MemberRegistered } from "./MemberRegistered.js";

export class Member extends AggregateRoot {
  constructor(
    public readonly id: MemberId,
    public readonly name: FullName,
  ) {
    super();
    this.record(new MemberRegistered(id));
  }

  equals(other: Member): boolean {
    return this.id.equals(other.id);
  }
}
