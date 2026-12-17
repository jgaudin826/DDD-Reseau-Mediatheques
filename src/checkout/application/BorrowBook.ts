import { ReservationToCheckout } from "../../contextmap/ReservationToCheckout.js";
import type { ReservationId } from "../../reservation/domain/reservation/ReservationId.js";
import type { ReservationRepository } from "../../reservation/domain/reservation/ReservationRepository.js";
import type { BookProfileRepository } from "../../reservation/domain/bookProfile/BookProfileRepository.js";
import type { MemberRepository as ReservationMemberRepository } from "../../reservation/domain/member/MemberRepository.js";
import { Member } from "../domain/member/Member.js";
import type { MemberRepository } from "../domain/member/MemberRepository.js";
import { Checkout } from "../domain/checkout/Checkout.js";
import type { CheckoutRepository } from "../domain/checkout/CheckoutRepository.js";
import { CheckoutId } from "../domain/checkout/CheckoutId.js";
import { Book } from "../domain/book/Book.js";
import { BookId } from "../domain/book/BookId.js";

export class BorrowBook {
  constructor(
    private readonly reservations: ReservationRepository,
    private readonly profiles: BookProfileRepository,
    private readonly reservationMembers: ReservationMemberRepository,
    private readonly members: MemberRepository,
    private readonly checkouts: CheckoutRepository,
  ) {}

  borrow(reservationId: ReservationId, borrowedAt = new Date()): CheckoutId {
    const reservation = this.reservations.findById(reservationId);
    if (reservation === undefined) {
      throw new Error("A book can only be borrowed with an existing reservation");
    }

    const profile = this.profiles.findById(reservation.bookProfileId);
    if (profile === undefined) {
      throw new Error("Unknown book profile");
    }
    const reservationMember = this.reservationMembers.findById(reservation.memberId);
    if (reservationMember === undefined) {
      throw new Error("The member does not have an active reservation");
    }

    const member = this.members.findById(reservation.memberId) ?? new Member(reservation.memberId);
    member.ensureCanBorrow();

    const id = CheckoutId.generate();
    const bookId = new BookId(reservation.bookBarcode);
    const book = new Book(bookId, profile.id);
    const checkout = new Checkout(id, reservation.memberId, book.id, borrowedAt);

    ReservationToCheckout.translate(reservation, profile, reservationMember, member);
    member.borrow(id);

    this.reservationMembers.save(reservationMember);
    this.profiles.save(profile);
    this.reservations.save(reservation);
    this.members.save(member);
    this.checkouts.save(checkout);
    return id;
  }
}
