import { BookId } from "../checkout/domain/book/BookId.js";
import type { Member as CheckoutMember } from "../checkout/domain/member/Member.js";
import type { BookProfile } from "../reservation/domain/bookProfile/BookProfile.js";
import type { Member as ReservationMember } from "../reservation/domain/member/Member.js";
import type { Reservation } from "../reservation/domain/reservation/Reservation.js";

export class ReservationToCheckout {
  private constructor() {}

  static translate(
    reservation: Reservation,
    profile: BookProfile,
    member: ReservationMember,
    checkoutMember: CheckoutMember,
  ): BookId {
    if (!reservation.isPending()) {
      throw new Error("Only a pending reservation can be checked out");
    }
    if (!reservation.bookProfileId.equals(profile.id)) {
      throw new Error("The reservation belongs to another book profile");
    }
    if (!reservation.memberId.equals(member.id)) {
      throw new Error("The reservation belongs to another member");
    }
    if (!member.hasReservation(reservation.id)) {
      throw new Error("The member does not have this active reservation");
    }
    if (!profile.hasReservedCopy(reservation.bookBarcode)) {
      throw new Error("The reserved copy is no longer available");
    }

    checkoutMember.ensureCanBorrow();
    profile.checkoutReservedCopy(reservation.bookBarcode);
    member.completeReservation(reservation.id);
    reservation.complete();

    return new BookId(reservation.bookBarcode);
  }
}