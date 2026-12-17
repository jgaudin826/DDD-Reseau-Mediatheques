import { BorrowBook } from "../../src/checkout/application/BorrowBook.js";
import { InMemoryCheckoutRepository } from "../../src/checkout/infrastructure/InMemoryCheckoutRepository.js";
import { InMemoryMemberRepository as InMemoryCheckoutMemberRepository } from "../../src/checkout/infrastructure/InMemoryMemberRepository.js";
import { BookProfile } from "../../src/reservation/domain/bookProfile/BookProfile.js";
import { BookProfileId } from "../../src/reservation/domain/bookProfile/BookProfileId.js";
import { InMemoryBookProfileRepository } from "../../src/reservation/infrastructure/InMemoryBookProfileRepository.js";
import { InMemoryMemberRepository as InMemoryReservationMemberRepository } from "../../src/reservation/infrastructure/InMemoryMemberRepository.js";
import { InMemoryReservationRepository } from "../../src/reservation/infrastructure/InMemoryReservationRepository.js";
import { ReserveBook } from "../../src/reservation/application/ReserveBook.js";
import { InMemoryMemberRepository as InMemorySignupMemberRepository } from "../../src/signup/infrastructure/InMemoryMemberRepository.js";
import { RegisterMember } from "../../src/signup/application/RegisterMember.js";
import { Barcode } from "../../src/shared/Barcode.js";
import { FullName } from "../../src/shared/FullName.js";

export function createLibraryFixture(copyCount = 1) {
  const signupMembers = new InMemorySignupMemberRepository();
  const reservationMembers = new InMemoryReservationMemberRepository();
  const bookProfiles = new InMemoryBookProfileRepository();
  const reservations = new InMemoryReservationRepository();
  const checkoutMembers = new InMemoryCheckoutMemberRepository();
  const checkouts = new InMemoryCheckoutRepository();

  const memberId = new RegisterMember(signupMembers).register(
    new FullName("Léa", "Martin"),
  );
  const profile = new BookProfile(
    BookProfileId.generate(),
    "Le Petit Prince",
    "Antoine de Saint-Exupéry",
    null,
    new Date("1943-04-06"),
  );
  for (let copy = 0; copy < copyCount; copy++) {
    profile.addCopy(Barcode.generate());
  }
  bookProfiles.save(profile);

  return {
    memberId,
    profile,
    signupMembers,
    reservationMembers,
    bookProfiles,
    reservations,
    checkoutMembers,
    checkouts,
    reserveBook: new ReserveBook(
      signupMembers,
      reservationMembers,
      bookProfiles,
      reservations,
    ),
    borrowBook: new BorrowBook(
      reservations,
      bookProfiles,
      reservationMembers,
      checkoutMembers,
      checkouts,
    ),
  };
}
