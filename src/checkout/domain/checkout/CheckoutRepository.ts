import type { Checkout } from "./Checkout.js";
import type { CheckoutId } from "./CheckoutId.js";

export interface CheckoutRepository {
  findById(id: CheckoutId): Checkout | undefined;
  save(checkout: Checkout): void;
}
