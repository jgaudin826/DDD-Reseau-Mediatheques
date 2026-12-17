import { AggregateRoot } from "../../../shared/AggregateRoot.js";
import type { Barcode } from "../../../shared/Barcode.js";
import { BookCopyAdded } from "./BookCopyAdded.js";
import { BookCopyBorrowed } from "./BookCopyBorrowed.js";
import { BookCopyReserved } from "./BookCopyReserved.js";
import { BookCopyReturned } from "./BookCopyReturned.js";
import type { BookProfileId } from "./BookProfileId.js";
import type { Isbn } from "./Isbn.js";

export class BookProfile extends AggregateRoot {
  private readonly availableBooks: Barcode[] = [];
  private readonly reservedBooks: Barcode[] = [];
  private readonly borrowedBooks: Barcode[] = [];

  constructor(
    public readonly id: BookProfileId,
    public readonly title: string,
    public readonly author: string,
    public readonly isbn: Isbn | null,
    public readonly publishedIn: Date,
  ) {
    super();
    if (title.trim().length === 0 || author.trim().length === 0) {
      throw new TypeError("A book profile needs a title and an author");
    }
    if (Number.isNaN(publishedIn.getTime())) {
      throw new TypeError("The publication date is invalid");
    }
  }

  addCopy(barcode: Barcode): void {
    if (this.allCopies().some((copy) => copy.equals(barcode))) {
      throw new Error("A barcode can identify only one copy");
    }
    if (this.allCopies().length >= 8) {
      throw new Error("A book profile cannot have more than eight copies");
    }
    this.availableBooks.push(barcode);
    this.record(new BookCopyAdded(this.id, barcode));
  }

  reserveAvailableCopy(): Barcode {
    const barcode = this.availableBooks.shift();
    if (barcode === undefined) {
      throw new Error("No copy of this book is available for reservation");
    }
    this.reservedBooks.push(barcode);
    this.record(new BookCopyReserved(this.id, barcode));
    return barcode;
  }

  hasReservedCopy(barcode: Barcode): boolean {
    return this.reservedBooks.some((copy) => copy.equals(barcode));
  }

  checkoutReservedCopy(barcode: Barcode): void {
    const index = this.reservedBooks.findIndex((copy) => copy.equals(barcode));
    if (index === -1) {
      throw new Error("The reserved copy is no longer available");
    }
    this.reservedBooks.splice(index, 1);
    this.borrowedBooks.push(barcode);
    this.record(new BookCopyBorrowed(this.id, barcode));
  }

  cancelReservation(barcode: Barcode): void {
    const index = this.reservedBooks.findIndex((copy) => copy.equals(barcode));
    if (index === -1) {
      throw new Error("This copy is not reserved");
    }
    this.reservedBooks.splice(index, 1);
    this.availableBooks.push(barcode);
  }

  returnBook(barcode: Barcode): void {
    const index = this.borrowedBooks.findIndex((copy) => copy.equals(barcode));
    if (index === -1) {
      throw new Error("This copy is not currently borrowed");
    }
    this.borrowedBooks.splice(index, 1);
    this.availableBooks.push(barcode);
    this.record(new BookCopyReturned(this.id, barcode));
  }

  get availableCopyCount(): number {
    return this.availableBooks.length;
  }

  equals(other: BookProfile): boolean {
    return this.id.equals(other.id);
  }

  private allCopies(): Barcode[] {
    return [...this.availableBooks, ...this.reservedBooks, ...this.borrowedBooks];
  }
}

