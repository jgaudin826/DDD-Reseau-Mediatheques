import type { BookProfile } from "./BookProfile.js";
import type { BookProfileId } from "./BookProfileId.js";

export interface BookProfileRepository {
  findById(id: BookProfileId): BookProfile | undefined;
  save(profile: BookProfile): void;
}
