import type { Checkout } from "../domain/checkout/Checkout.js";
import type { CheckoutId } from "../domain/checkout/CheckoutId.js";
import type { CheckoutRepository } from "../domain/checkout/CheckoutRepository.js";

export class InMemoryCheckoutRepository implements CheckoutRepository {
  readonly #checkouts = new Map<string, Checkout>();

  findById(id: CheckoutId): Checkout | undefined {
    return this.#checkouts.get(id.value);
  }

  save(checkout: Checkout): void {
    this.#checkouts.set(checkout.id.value, checkout);
  }
}
