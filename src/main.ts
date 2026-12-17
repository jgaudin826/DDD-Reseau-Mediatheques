import { BorrowBook } from "./checkout/application/BorrowBook.js";
import { InMemoryCheckoutRepository } from "./checkout/infrastructure/InMemoryCheckoutRepository.js";
import { InMemoryMemberRepository as InMemoryCheckoutMemberRepository } from "./checkout/infrastructure/InMemoryMemberRepository.js";
import { ReservationId } from "./reservation/domain/reservation/ReservationId.js";
import { BookProfile } from "./reservation/domain/bookProfile/BookProfile.js";
import { BookProfileId } from "./reservation/domain/bookProfile/BookProfileId.js";
import { InMemoryBookProfileRepository } from "./reservation/infrastructure/InMemoryBookProfileRepository.js";
import { InMemoryMemberRepository as InMemoryReservationMemberRepository } from "./reservation/infrastructure/InMemoryMemberRepository.js";
import { InMemoryReservationRepository } from "./reservation/infrastructure/InMemoryReservationRepository.js";
import { ReserveBook } from "./reservation/application/ReserveBook.js";
import { InMemoryMemberRepository as InMemorySignupMemberRepository } from "./signup/infrastructure/InMemoryMemberRepository.js";
import { RegisterMember } from "./signup/application/RegisterMember.js";
import { Barcode } from "./shared/Barcode.js";
import type { AggregateRoot } from "./shared/AggregateRoot.js";
import { FullName } from "./shared/FullName.js";
import { MemberId } from "./shared/MemberId.js";

const signupMembers = new InMemorySignupMemberRepository();
const reservationMembers = new InMemoryReservationMemberRepository();
const bookProfiles = new InMemoryBookProfileRepository();
const reservations = new InMemoryReservationRepository();
const checkoutMembers = new InMemoryCheckoutMemberRepository();
const checkouts = new InMemoryCheckoutRepository();

const registerMember = new RegisterMember(signupMembers);
const reserveBook = new ReserveBook(
  signupMembers,
  reservationMembers,
  bookProfiles,
  reservations,
);
const borrowBook = new BorrowBook(
  reservations,
  bookProfiles,
  reservationMembers,
  checkoutMembers,
  checkouts,
);

const memberId = registerMember.register(new FullName("Léa", "Martin"));
const profileId = BookProfileId.generate();
const profile = new BookProfile(
  profileId,
  "Le Petit Prince",
  "Antoine de Saint-Exupéry",
  null,
  new Date("1943-04-06"),
);
profile.addCopy(Barcode.generate());
bookProfiles.save(profile);

showEvents("Inscription", signupMembers.findById(memberId));
showEvents("Catalogue", profile);

title("Réservation : un inscrit réserve un exemplaire");
const reservationId = reserveBook.reserve(memberId, profileId);
const reservation = reservations.findById(reservationId);
if (reservation === undefined) {
  throw new Error("The reservation was not saved");
}
showEvents("Réservation", reservation);
showEvents("Stock", profile);
showEvents("Membre (réservations)", reservationMembers.findById(memberId));

title("Règle : un visiteur non inscrit ne peut pas réserver");
expectRejection("Réserver sans inscription", () =>
  reserveBook.reserve(MemberId.generate(), profileId),
);

title("Règle : un livre ne peut être emprunté sans réservation");
expectRejection("Emprunter sans réservation", () =>
  borrowBook.borrow(ReservationId.generate()),
);

title("Emprunt : la réservation devient un emprunt de trois semaines");
const checkoutId = borrowBook.borrow(reservationId, new Date("2026-12-17T09:00:00"));
const checkout = checkouts.findById(checkoutId);
if (checkout === undefined) {
  throw new Error("The checkout was not saved");
}
showEvents("Emprunt", checkout);
showEvents("Stock", profile);
showEvents("Membre (emprunts)", checkoutMembers.findById(memberId));

title("Règle : un exemplaire déjà emprunté ne peut pas être réservé une seconde fois");
expectRejection("Réserver un exemplaire indisponible", () =>
  reserveBook.reserve(memberId, profileId),
);

function showEvents(actor: string, aggregate: AggregateRoot | undefined): void {
  if (aggregate === undefined) {
    return;
  }
  const events = aggregate.pullEvents();
  if (events.length > 0) {
    console.log(`${actor}: ${events.map((event) => event.constructor.name).join(", ")}`);
  }
}

function title(text: string): void {
  console.log(`\n== ${text}`);
}

function expectRejection(action: string, operation: () => unknown): void {
  try {
    operation();
  } catch (error) {
    if (!(error instanceof Error)) {
      throw error;
    }
    console.log(`${action}: refusé — ${error.message}`);
    return;
  }
  throw new Error(`${action} should have been rejected`);
}