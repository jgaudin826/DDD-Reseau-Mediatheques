export class FullName {
  constructor(
    public readonly firstName: string,
    public readonly lastName: string,
  ) {
    if (firstName.trim().length === 0 || lastName.trim().length === 0) {
      throw new TypeError("A full name needs a first name and a last name");
    }
    Object.freeze(this);
  }
}
