import type { BookProfile } from "../domain/bookProfile/BookProfile.js";
import type { BookProfileId } from "../domain/bookProfile/BookProfileId.js";
import type { BookProfileRepository } from "../domain/bookProfile/BookProfileRepository.js";

export class InMemoryBookProfileRepository implements BookProfileRepository {
  readonly #profiles = new Map<string, BookProfile>();

  findById(id: BookProfileId): BookProfile | undefined {
    return this.#profiles.get(id.value);
  }

  save(profile: BookProfile): void {
    this.#profiles.set(profile.id.value, profile);
  }
}
