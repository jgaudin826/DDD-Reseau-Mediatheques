import { SignupToReservation } from "../../contextmap/SignupToReservation.js";
import type { MemberRepository as SignupMemberRepository } from "../../signup/domain/member/MemberRepository.js";
import type { MemberId } from "../../shared/MemberId.js";
import type { BookProfileId } from "../domain/bookProfile/BookProfileId.js";
import type { BookProfileRepository } from "../domain/bookProfile/BookProfileRepository.js";
import { Member } from "../domain/member/Member.js";
import type { MemberRepository } from "../domain/member/MemberRepository.js";
import { Reservation } from "../domain/reservation/Reservation.js";
import type { ReservationId } from "../domain/reservation/ReservationId.js";
import type { ReservationRepository } from "../domain/reservation/ReservationRepository.js";
import { ReservationId as NewReservationId } from "../domain/reservation/ReservationId.js";

export class ReserveBook {
  constructor(
    private readonly registeredMembers: SignupMemberRepository,
    private readonly members: MemberRepository,
    private readonly profiles: BookProfileRepository,
    private readonly reservations: ReservationRepository,
  ) {}

  reserve(memberId: MemberId, bookProfileId: BookProfileId): ReservationId {
    const registeredMember = this.registeredMembers.findById(memberId);
    if (registeredMember === undefined) {
      throw new Error("A reservation requires a registered member");
    }
    SignupToReservation.translate(memberId, registeredMember);

    const profile = this.profiles.findById(bookProfileId);
    if (profile === undefined) {
      throw new Error("Unknown book profile");
    }

    const member = this.members.findById(memberId) ?? new Member(memberId);
    member.ensureCanReserve();
    const barcode = profile.reserveAvailableCopy();
    const reservation = new Reservation(
      NewReservationId.generate(),
      memberId,
      bookProfileId,
      barcode,
    );
    member.reserve(reservation.id);

    this.members.save(member);
    this.profiles.save(profile);
    this.reservations.save(reservation);
    return reservation.id;
  }
}
